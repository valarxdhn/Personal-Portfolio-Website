import { createFlock } from "./flock";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { landmark } from "./landmarks";
import {
  Color, Group, Scene, PerspectiveCamera, WebGLRenderer, DirectionalLight, HemisphereLight, FogExp2,
  Vector3, Mesh, Box3, Frustum, Matrix4, DodecahedronGeometry, MeshLambertMaterial, PCFShadowMap
} from "three";
import { island, randomSource } from "./island";
import { clouds, mineralTexture } from "./atmosphere";
import { createStill } from "./still";

export async function createWorld(container, signal, stillOnly=false, atlas=null) {
  // Yield between independent generators so navigation and typing stay usable.
  async function yieldTask(){
    if(globalThis.scheduler?.yield)await globalThis.scheduler.yield();
    else await new Promise(resolve=>setTimeout(resolve,0));
    if(signal.aborted){
      if(gl)gl.getExtension("WEBGL_lose_context")?.loseContext();
      throw signal.reason;
    }
  }
  const canvas=document.createElement("canvas");
  const gl=!stillOnly && canvas.getContext("webgl2",{alpha:true, antialias:true, powerPreference:"low-power"});
  const compact=!gl || container.clientWidth<800 || navigator.hardwareConcurrency<=4;
  const scene=new Scene();
  scene.fog=new FogExp2(0xc6e0f3,.016);
  const camera=new PerspectiveCamera(36,1,.2,160);
  const sun=new DirectionalLight(0xffe4b6,3.4);
  sun.position.set(-5,7,3);
  const ambient=new HemisphereLight(0xe1f2ff,0xb6bfd5,1.44);
  scene.add(sun,ambient);
  await yieldTask();
  const terrain=island(227,compact,false,true,!gl,null,!!gl);
  await yieldTask();
  const breeze={value:0};
  if(gl){
    terrain.material.map=mineralTexture();
    // Bend only the canopy and upper branches. Ground and trunk stay anchored.
    terrain.material.onBeforeCompile=shader=>{
      shader.uniforms.breeze=breeze;
      shader.vertexShader="uniform float breeze;\n"+shader.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
         transformed.x += smoothstep(.58,2.36,position.y)*breeze;
         transformed.z += smoothstep(.72,2.12,position.y)*breeze*.38;`
      );
    };
  }
  const fly=gl?createFlock(camera):null;
  scene.add(camera);
  const trim=new MeshLambertMaterial({vertexColors:true});
  const night={value:0};
  trim.onBeforeCompile=shader=>{
    shader.uniforms.night=night;
    shader.vertexShader="attribute float lamp; varying float windowLight;\n"+shader.vertexShader.replace(
      "#include <begin_vertex>","#include <begin_vertex>\n windowLight=lamp;");
    shader.fragmentShader="uniform float night; varying float windowLight;\n"+shader.fragmentShader.replace(
      "#include <emissivemap_fragment>",
      "#include <emissivemap_fragment>\n totalEmissiveRadiance+=night*windowLight*vec3(1.0,0.776,0.468);");
  };
  const sapling=gl?island(227,true,false,true,true,terrain.material):terrain;
  await yieldTask();
  const stops=Array.from(container.parentElement.querySelectorAll("[data-stop]"));
  const exploring=container.parentElement.classList.contains("project-islands");
  const projectStops=stops.map(stop=>exploring || stop.dataset.stop==="projects");
  const sky=new Group();
  scene.add(sky,sun.target);
  const bare=island(341,true,false,false,!gl,terrain.material,!!gl);
  await yieldTask();
  const groups=stops.map(({dataset:{stop}},i)=>{
    const group=new Group();
    scene.add(group);
    if(stop==="home")group.add(terrain);
    else if(stop==="about"){
      for(const [x,y,z,k] of [[-.65,.22,-.55,.79],[1.63,-.81,.57,.42],[-2,-1.21,1,.26]]){
        const piece=(k>.6?terrain:sapling).clone();
        piece.scale.set(k,k*1.24,k);
        piece.position.set(x,y,z);
        piece.rotation.y=x;
        group.add(piece);
      }
    }else{
      const base=bare.clone();
      base.rotation.y=i*.59;
      group.add(base,landmark(stop,trim,!gl));
      if(["education","projects","ecogene-watch","research","campusloop","contact"].includes(stop)){
        const grove=sapling.clone();
        grove.position.set(1.19,.21,-.83);
        grove.scale.set(.44,.76,.48);
        group.add(grove);
      }
      if(["sustainable-bharat","mithya-ai","dynamic-train-eta","campusloop","skills"].includes(stop))group.scale.setScalar(.71);
      if(stop==="contact")group.scale.setScalar(.73);
    }
    return group;
  });
  await yieldTask();
  const far=island(71,true,true);
  const other=far.clone();
  other.rotation.y=2.2;
  sky.add(far,other);
  const tiles=await atlas;
  if(signal.aborted)return;
  const {layers:banks,update:updateBanks,material:cloudMaterial}=await clouds(sky,compact,!!gl,yieldTask,tiles);
  const rock=new DodecahedronGeometry(1);
  const stone=new MeshLambertMaterial({color:0x766c64,flatShading:true});
  const rand=randomSource(53);
  const debris=[];
  for(let i=0;i<13;i++) {
    const mesh=new Mesh(rock,stone);
    const sign=i%3===1?1:-1;
    mesh.position.set(sign*(2.17+rand()*1.3),-.47-rand()*1.45,rand()*2.7-.4);
    mesh.rotation.set(rand()*3,rand()*3,rand()*3);
    const r=.044+Math.pow(rand(),2)*.23;
    mesh.scale.set(r*.92,r*1.38,r*.78);
    mesh.updateMatrix();
    debris.push(rock.clone().applyMatrix4(mesh.matrix));
  }
  groups[0].add(new Mesh(mergeGeometries(debris),stone));
  rock.dispose();
  debris.forEach(piece=>piece.dispose());

  if(gl && gl.isContextLost())throw new Error("WebGL lost during setup");
  const renderer=gl?new WebGLRenderer({canvas,context:gl,alpha:true,antialias:true}):null;
  if(renderer){
    renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=PCFShadowMap;
    renderer.shadowMap.autoUpdate=false;
    renderer.shadowMap.needsUpdate=true;
    sun.castShadow=true;
    sun.shadow.mapSize.setScalar(compact?512:1024);
    Object.assign(sun.shadow.camera,{left:-4,right:4,bottom:-4,top:4,near:.5,far:18});
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.normalBias=.016;
    sun.shadow.bias=-.0004;
  }

  const frustum=new Frustum(),projection=new Matrix4();
  const bounds=new Map();
  // The enclosing spheres of broad islands extend well beyond the actual
  // treetops. Cull the non-shadow-casting neighbour against its world AABB.
  if(gl)for(const group of groups)for(const mesh of group.children){
    if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();
    bounds.set(mesh,new Box3());
  }
  let width,height,centerX,centerY,distance,vertical,viewCenter;
  let pixelRatio=devicePixelRatio;
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0,visible=true,disposed=false,dirty=true,progress=0;
  let portrait=false, shadowIndex=-1;
  const clamp=x=>Math.max(0,Math.min(1,x));
  const smooth=x=>x*x*(3-2*x);
  const folios=stops.map(stop=>stop.querySelector(".folio"));
  const scales=groups.map(group=>group.scale.x);
  const offsets=new Float64Array(stops.length);
  const ends=new Float64Array(stops.length);
  const islandY=new Float64Array(stops.length);
  const mobileCenter=.265;
  let layoutDirty=true;
  function measure(){
    const scroll=window.scrollY;
    // Measure only on layout changes. On wide screens align to the copy's
    // midpoint, on stacked layouts to the gap immediately above the heading.
    for(let i=exploring?0:1;i<stops.length;i++){
      // A destination occupies one screen. Its label can wrap without moving the island.
      if(projectStops[i]){
        const panel=stops[i].getBoundingClientRect();
        offsets[i]=scroll+panel.top;
        ends[i]=offsets[i]+Math.max(0,panel.height-height);
        continue;
      }
      const box=folios[i].getBoundingClientRect();
      if(stops[i].dataset.stop==="education"){
        offsets[i]=scroll+stops[i].getBoundingClientRect().top;
        ends[i]=Math.max(offsets[i],scroll+box.bottom-height*.76);
        continue;
      }
      const gap=box.top-stops[i].getBoundingClientRect().top;
      const anchor=portrait ? box.top-gap/2 : box.top+box.height/2;
      const center=portrait ? mobileCenter : centerY;
      const hold=portrait ? 0 : Math.max(0,box.height-height*.72)/2;
      offsets[i]=scroll+anchor-height*center-hold;
      // On tall displays the end of the document can arrive before the camera
      // reaches the lighthouse. Make its final position reachable in that case.
      if(stops[i].dataset.stop==="contact"){
        offsets[i]=Math.min(offsets[i],document.documentElement.scrollHeight-height);
      }
      ends[i]=offsets[i]+2*hold;
    }
    // On short phones let the profile clear the island before the first pan.
    if(!exploring){
      const profile=stops[0].querySelector(".sky-copy");
      ends[0]=portrait && profile ? Math.max(0,profile.getBoundingClientRect().bottom+scroll-height*.52) : 0;
    }
    // Translate CSS pixels into world units at the island plane. Keep long
    // desktop articles stationary through their middle, including open details.
    const units=vertical*Math.hypot(1,.273)/height;
    groups.forEach((group,i)=>{
      if(i){
        // The mobile camera also pans up from the hero to the first heading.
        // Count that screen distance only once.
        const pan=!exploring && portrait && i===1 ? (centerY-mobileCenter)*height : 0;
        const spacing=offsets[i]-ends[i-1]-pan;
        // A phone's browser bars can retract while the CSS layout uses svh.
        const minimum=pan ? Math.min(.425*height,.74*width+36) : 0;
        islandY[i]=islandY[i-1]-(pan ? Math.max(spacing,minimum) : spacing)*units;
      }
      group.position.y=islandY[i];
      if(!renderer)return;
      group.updateMatrixWorld(true);
      for(const mesh of group.children){
        bounds.get(mesh).copy(mesh.geometry.boundingBox).applyMatrix4(mesh.matrixWorld).expandByScalar(.1);
      }
    });
    shadowIndex=-1;
    layoutDirty=false;
  }

  function position(scroll){
    for(let i=1;i<offsets.length;i++){
      if(scroll<offsets[i]){
        const start=ends[i-1];
        return i-1+clamp((scroll-start)/(offsets[i]-start));
      }
    }
    return stops.length-1;
  }

  function pose(t,orbit=0,travel=0){
    const from=Math.floor(t), fraction=t-from;
    const start=islandY[from];
    const span=start-islandY[Math.ceil(t)];
    // Keep the neighbouring treetop or rocks outside the resting view. Only
    // the inactive neighbour moves, outward from its measured culling bounds.
    if(portrait && !exploring){
      const clearance=Math.max(0,.47*vertical+islandY[1]);
      groups[0].position.y=islandY[0]+clearance*smooth(clamp((t-.7)/.3));
      groups[1].position.y=islandY[1]-clearance*smooth(clamp(1-t/.3));
    }
    // Counter perspective foreshortening between adjacent islands. The
    // correction vanishes at each anchor and is identical in both directions.
    // Bound the correction when an expanded certificate list spans many screens.
    const correction=Math.min(.25*span/distance,.25);
    const y=start-span*fraction*(1-correction*(1-fraction));
    const index=Math.round(t);
    const shift=exploring?1:clamp(t);
    // Evaluate the same rail in either direction, with no accumulated rotations.
    const angle=.13*Math.sin(t*1.72)*shift+.048*orbit;
    const phase=Math.sin(t*Math.PI)**2;
    const radius=distance*(1-.018*orbit+.016*phase);
    camera.position.set(radius*Math.sin(angle),y+distance*(.17+.103*shift)+.14*orbit,radius*Math.cos(angle));
    camera.lookAt(.05*orbit,y+.17-.05*orbit,0);
    const projectWeight=Number(projectStops[from])*(1-fraction)+Number(projectStops[Math.ceil(t)])*fraction;
    const cy=portrait?centerY+(mobileCenter-centerY)*shift+.083*projectWeight:centerY;
    if(cy!==viewCenter){
      viewCenter=cy;
      camera.setViewOffset(width,height,(.5-centerX)*width,(.5-cy)*height,width,height);
    }
    camera.updateMatrixWorld();
    sky.position.y=y;
    sky.position.x=Math.sin(t*1.1)*.5;
    breeze.value=.046*Math.sin(travel*3.7)+.012*Math.sin(travel*7.1);
    scene.fog.density=(.199+.035*phase)/distance;
    fly?.(travel,width,height,centerX,cy,distance,vertical,portrait,shift);
    if(renderer){
      updateBanks(camera,travel);
      frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    }else{
      for(const layer of banks)layer.mesh.position.x=layer.origin+.18*Math.sin(layer.distance);
    }
    for(let i=0;i<groups.length;i++){
      const group=groups[i];
      // Keep both neighbours eligible past the screen edge. Padded bounds
      // decide when individual pieces have actually left the camera frustum.
      group.visible=renderer&&!motion.matches ? Math.abs(t-i)<1.5 : i===index;
      if(renderer && group.visible){
        for(const mesh of group.children){
          mesh.visible=i===index||frustum.intersectsBox(bounds.get(mesh));
        }
      }
    }
    // Soften the handoff between two cached shadow maps at the halfway point.
    sun.shadow.intensity=1-smooth(clamp((Math.abs(index-t)-.3)*5));
    if(index!==shadowIndex){
      shadowIndex=index;
      groups.forEach((group,i)=>{
        for(const mesh of group.children)mesh.castShadow=i===index&&mesh.material!==stone;
      });
      sun.position.y=7+groups[index].position.y;
      sun.target.position.y=groups[index].position.y;
      if(renderer)renderer.shadowMap.needsUpdate=true;
    }
  }
  function resize(){
    pixelRatio=devicePixelRatio;
    width=container.clientWidth;
    height=container.clientHeight;
    if(!width||!height)return;
    portrait=getComputedStyle(container).getPropertyValue("--stacked").trim()==="1";
    centerX=portrait ? .5 : .728;
    centerY=portrait ? .765 : .51;
    if(!exploring)groups[0].scale.setScalar(portrait ? .82 : 1);
    groups.forEach((group,i)=>{
      if(projectStops[i])group.scale.setScalar(scales[i]*(portrait ? .94 : 1));
    });
    vertical=portrait?Math.max(14.2,7.2*height/width):Math.max(8.75,13.25*height/width);
    distance=vertical/(2*Math.tan(Math.PI/10));
    viewCenter=undefined;
    scene.fog.density=.199/distance;
    measure();
    sky.position.set(0,0,0);
    pose(0);
    function place(obj,x,y,depth){
      const point=new Vector3((x-centerX)*width/height*vertical,(centerY-y)*vertical,-distance);
      obj.position.copy(point.multiplyScalar(depth/distance).applyQuaternion(camera.quaternion).add(camera.position));
    }
    for(const layer of banks){
      const {mesh,x,y,width:span,distance:depth}=layer;
      const z=depth*distance/11;
      place(mesh,x,y,z);
      layer.origin=mesh.position.x;
      layer.baseY=mesh.position.y;
      mesh.quaternion.copy(camera.quaternion);
      const scale=span*vertical*Math.max(.82,width/height)*z/distance;
      mesh.scale.set(scale,scale*.88,1);
    }
    place(far,portrait ? .065 : .397,portrait ? .6 : .80,distance*2.6);
    place(other,.967,portrait ? .57 : .18,distance*3.3);
    far.scale.setScalar(.52);
    other.scale.setScalar(.62);
    const small=compact||width<800;
    const ratio=Math.min(devicePixelRatio,!gl?1:small?1.25:1.6,Math.sqrt((small?1250000:2300000)/(width*height)));
    if(renderer){
      renderer.setDrawingBufferSize(width,height,ratio);
    }else{
      canvas.width=width*ratio;
      canvas.height=height*ratio;
    }
  }
  const paintStill=renderer?null:createStill(canvas,scene,camera);
  // Theme changes share the scroll scheduler. Keep the same scene, shader
  // programs, shadow maps and cloud atlas throughout a reversible fade.
  const root=document.documentElement;
  const preference=()=>Number(root.hasAttribute("data-night"));
  const daylight=sun.color.clone(),moonlight=new Color(0xd9edfa);
  const dayFog=scene.fog.color.clone(),nightFog=new Color(0x244f70);
  const white=new Color(0xffffff),cloudShade=new Color(0x42698a);
  let goal=preference(),start=goal,started=0,lastLight=-1;
  night.value=goal;
  const theme=new MutationObserver(()=>{
    start=night.value;
    goal=preference();
    started=performance.now();
    request();
  });
  function illuminate(now){
    const time=motion.matches||goal===start?1:clamp((now-started)/650);
    // Limit expensive CPU rasterization on the fallback path.
    const step=renderer?time:Math.floor(time*5)/5;
    const level=start+(goal-start)*smooth(step);
    if(time<1)request();
    if(lastLight===level)return false;
    night.value=lastLight=level;
    sun.intensity=3.4-2.29*level;
    ambient.intensity=1.44-.94*level;
    sun.color.lerpColors(daylight,moonlight,level);
    scene.fog.color.lerpColors(dayFog,nightFog,level);
    if(cloudMaterial)cloudMaterial.color.lerpColors(white,cloudShade,level);
    return true;
  }
  let lastOrbit,lastStatic,lastTravel;
  function draw(now=performance.now()) {
    frame=0;
    if(!visible||document.hidden||disposed)return;
    const changed=dirty;
    if(changed){ resize(); dirty=false; }
    const staticView=motion.matches||!renderer;
    if(!width||!height)return;
    const remeasured=layoutDirty;
    if(layoutDirty)measure();
    const scroll=Math.max(0,window.scrollY);
    const path=position(scroll);
    const next=staticView?Math.round(path):path;
    const orbit=staticView||exploring?0:smooth(clamp((scroll-offsets[0])/height))*Math.max(0,1-next);
    const travel=staticView?0:Math.max(0,scroll)/height;
    const lightingChanged=illuminate(now);
    if(!changed && !remeasured && !lightingChanged && lastTravel===travel && progress===next && lastOrbit===orbit && lastStatic===staticView)return;
    lastOrbit=orbit;
    lastStatic=staticView;
    progress=next;
    lastTravel=travel;
    pose(progress,orbit,travel);
    if(renderer)renderer.render(scene,camera);
    else paintStill(night.value);

  }
  function request(){
    if(!disposed&&!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw);
  }
  const observer=new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;
    if(visible)request();
    else pause();
  });
  function invalidate(){
    layoutDirty=true;
    if(width!==container.clientWidth || height!==container.clientHeight || pixelRatio!==devicePixelRatio){
      dirty=true;
    }
    request();
  }
  const sizes=new ResizeObserver(invalidate);
  function pause(){
    layoutDirty=true;
    cancelAnimationFrame(frame);
    frame=0;
  }
  function resume(){
    if(document.hidden)pause();
    else { layoutDirty=true; request(); }
  }

  function lost(event){
    event.preventDefault();
    cleanup();
    if(signal.aborted)return;
    createWorld(container,signal,true).catch(()=>{if(!signal.aborted)container.dataset.unavailable="true";});
  }
  function cleanup(){
    if(disposed)return;
    disposed=true;
    observer.disconnect();
    sizes.disconnect();
    theme.disconnect();
    window.removeEventListener("scroll",request);
    window.removeEventListener("resize",invalidate);
    document.removeEventListener("visibilitychange",resume);
    motion.removeEventListener("change",request);
    canvas.removeEventListener("webglcontextlost",lost);
    signal.removeEventListener("abort",cleanup);
    cancelAnimationFrame(frame);
    const resources=new Set();
    scene.traverse(obj=>{
      if(obj.isInstancedMesh)obj.dispose();
      if(obj.isMesh) {
        resources.add(obj.geometry);
        resources.add(obj.material);
        if(obj.material.map)resources.add(obj.material.map);
      }
    });
    resources.forEach(resource=>resource.dispose());
    sun.shadow.dispose();
    renderer?.dispose();
    if(renderer&&!gl.isContextLost())renderer.forceContextLoss();
    canvas.remove();
  }
  try {
    signal.addEventListener("abort",cleanup,{once:true});
    canvas.dataset.render=renderer?"webgl":"still";
    container.appendChild(canvas);
    canvas.addEventListener("webglcontextlost",lost);
    theme.observe(root,{attributes:true,attributeFilter:["data-night"]});
    observer.observe(container);
    sizes.observe(container);
    stops.forEach(stop=>sizes.observe(stop));
    folios.forEach(folio=>{ if(folio)sizes.observe(folio); });
    window.addEventListener("scroll",request,{passive:true});
    window.addEventListener("resize",invalidate);
    motion.addEventListener("change",request);
    document.addEventListener("visibilitychange",resume);
    draw();
    if(gl && gl.isContextLost())throw new Error("WebGL lost during first frame");
  } catch(error) {
    cleanup();
    throw error;
  }

}
