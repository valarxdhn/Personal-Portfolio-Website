import { addSpring } from "./spring";
import { createFlock } from "./flock";
import {
  BufferAttribute, BufferGeometry, Mesh, InstancedMesh, Points, Color, Group, Scene, PerspectiveCamera, WebGLRenderer, DirectionalLight, HemisphereLight, FogExp2,
  Vector3, Box3, Frustum, Matrix4, DoubleSide, MeshLambertMaterial, PCFShadowMap
} from "three";
import { island, landscapeMesh } from "./island";
import { clouds, mineralTexture } from "./atmosphere";
import { createStill } from "./still";

export function createWorld(container, signal, stillOnly, atlas, onContextLost) {
  // Only used if the cloud worker is unavailable.
  async function yieldTask(){
    if(globalThis.scheduler?.yield)await globalThis.scheduler.yield();
    else await new Promise(resolve=>setTimeout(resolve,0));
    cloudController.signal.throwIfAborted();
  }
  const canvas=document.createElement("canvas");
  const gl=!stillOnly && canvas.getContext("webgl2",{alpha:true, antialias:true, powerPreference:"low-power"});
  const compact=!gl || container.clientWidth<800 || navigator.hardwareConcurrency<=4;
  const scene=new Scene();
  const fog=new FogExp2(0xc6e0f3,.016);
  scene.fog=fog;
  const camera=new PerspectiveCamera(36,1,.2,160);
  const sun=new DirectionalLight(0xffe4b6,3.4);
  sun.position.set(-5,7,3);
  const ambient=new HemisphereLight(0xe1f2ff,0xb6bfd5,1.44);
  scene.add(sun,ambient);
  let exploring=false, fireflies=null;
  const breeze={value:0}, windTime={value:0}, windStrength={value:0};
  const grain=gl?mineralTexture():null;
  function setupHero(terrain){
    if(!gl)return;
    fireflies=addSpring(terrain,windTime,night,compact);
    terrain.material.map=grain;
    // Bend only the canopy and upper branches. Ground and trunk stay anchored.
    terrain.material.onBeforeCompile=shader=>{
      shader.uniforms.breeze=breeze;
      shader.uniforms.windTime=windTime;
      shader.uniforms.windStrength=windStrength;
      shader.vertexShader="uniform float breeze,windTime,windStrength;\n"+shader.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
         transformed.x += smoothstep(.58,2.36,position.y)*breeze;
         transformed.z += smoothstep(.72,2.12,position.y)*breeze*.38;
         float tips = smoothstep(1.1,2.6,position.y);
         float wave = sin(windTime*2.85+position.x*2.1+position.z*1.6);
         transformed.xz += tips*windStrength*vec2(.021*wave,.012*sin(windTime*2.1+position.z));`
      );
    };
  }
  const fly=gl?createFlock(camera):null;
  scene.add(camera);
  const trim=new MeshLambertMaterial({vertexColors:true,side:DoubleSide,map:grain});
  const night={value:0};

  trim.onBeforeCompile=shader=>{
    shader.uniforms.night=night;
    shader.vertexShader="attribute float lamp; varying float windowLight;\n"+shader.vertexShader.replace(
      "#include <begin_vertex>","#include <begin_vertex>\n windowLight=lamp;");
    shader.fragmentShader="uniform float night; varying float windowLight;\n"+shader.fragmentShader.replace(
      "#include <emissivemap_fragment>",
      "#include <emissivemap_fragment>\n totalEmissiveRadiance+=night*windowLight*vec3(1.0,0.776,0.468);");
  };
  const sky=new Group();
  scene.add(sky,sun.target);
  // Keep a bounded cache of groups for the two tours. Inactive groups are
  // invisible but still belong to the scene, so cleanup disposes them too.
  const cache=new Map();
  let stops=[],groups=[],projectStops=[],folios=[],offsets,ends,islandY,centers;
  function setRoute(page){
    if(disposed)return;
    const nextStops=Array.from(page.querySelectorAll("[data-stop]"));
    if(!nextStops.length)return;
    pause();
    sizes.disconnect();
    exploring=page.dataset.tour==="projects";
    for(const group of groups)group.visible=false;
    stops=nextStops;
    groups=stops.map(stop=>{
      const name=stop.dataset.stop;
      if(!cache.has(name)){
        const group=new Group();
        group.name=name;
        cache.set(name,group);
        scene.add(group);
      }
      return cache.get(name);
    });
    projectStops=stops.map(stop=>exploring||stop.dataset.stop==="projects");
    folios=stops.map(stop=>stop.querySelector(".folio, .sky-copy, .island-copy"));
    centers=new Float64Array(stops.length);
    lastMove=null;
    initialPose=true;
    offsets=new Float64Array(stops.length);
    ends=new Float64Array(stops.length);
    islandY=new Float64Array(stops.length);
    sizes.observe(container);
    for(const element of [...stops,...folios])if(element)sizes.observe(element);
    dirty=true;
    visible=true;
    panX=panY=0;
    try {
      draw();
      if(gl?.isContextLost())throw new Error("WebGL lost on route change");
    }catch(error){
      cleanup();
      if(!gl)throw error;
      onContextLost();
    }
  }
  const bounds=new Map();
  function updateBounds(mesh){
    if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();
    if(!bounds.has(mesh))bounds.set(mesh,new Box3());
    bounds.get(mesh).copy(mesh.geometry.boundingBox).applyMatrix4(mesh.matrixWorld).expandByScalar(.1);
  }
  function ensureIsland(index,attributes){
    const group=groups[index];
    if(!group||group.children.length)return;
    const hero=group.name==="home";
    const material=hero?undefined:trim;
    let mesh;
    if(attributes){
      const geometry=new BufferGeometry();
      for(const [key,{array,itemSize}] of Object.entries(attributes)){
        geometry.setAttribute(key,new BufferAttribute(array,itemSize));
      }
      mesh=new Mesh(geometry,material||new MeshLambertMaterial({vertexColors:true,side:DoubleSide}));
      mesh.receiveShadow=true;
    }else{
      mesh=landscapeMesh(group.name,{compact,lightMesh:!gl,material});
    }
    if(hero)setupHero(mesh);
    mesh.castShadow=index===shadowIndex;
    group.add(mesh);
    group.updateMatrixWorld(true);
    updateBounds(mesh);
  }

  // Schedule only one neighbour at a time. Links and fast scrolls can
  // synchronously fill a missing visible stop without waiting for the worker.
  let idle=null,worker=null,busy=false,workerFailed=false;
  function workerFailure(){
    worker?.terminate();
    worker=null;
    busy=false;
    workerFailed=true;
    queueIsland();
  }
  function prefetch(){
    idle=null;
    if(disposed||!visible||document.hidden||!groups.length)return;
    if(!far.children.length){
      const distant=island(71,{compact:true,distant:true});
      far.add(distant);
      other.add(distant.clone());
      lastStatic=undefined;
      request();
      queueIsland();
      return;
    }
    const index=Math.round(progress);
    for(let d=1;d<groups.length;d++){
      for(const i of [index+d,index-d]){
        if(!groups[i]||groups[i].children.length)continue;
        if(!workerFailed){
          try{
            if(!worker){
              worker=new Worker(new URL("./island.worker.js",import.meta.url));
              worker.onerror=workerFailure;
              worker.onmessageerror=workerFailure;
              worker.onmessage=({data})=>{
                busy=false;
                if(disposed)return;
                const at=groups.findIndex(g=>g.name===data.name);
                if(at>=0)ensureIsland(at,data.attributes);
                queueIsland();
              };
            }
            busy=true;
            worker.postMessage({name:groups[i].name,compact,lightMesh:!gl});
          }catch{workerFailure();}
        }else{
          ensureIsland(i);
          queueIsland();
        }
        return;
      }
    }
  }
  function queueIsland(){
    if(disposed||busy||idle!==null||(far.children.length&&groups.every(g=>g.children.length)))return;
    idle=window.requestIdleCallback ? window.requestIdleCallback(prefetch,{timeout:350}) : requestAnimationFrame(prefetch);
  }
  const far=new Group(),other=new Group();
  other.rotation.y=2.2;
  sky.add(far,other);
  const {layers:banks,update:updateBanks,material:cloudMaterial,finishClouds}=clouds(sky,compact,!!gl,yieldTask,atlas);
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
  let width,height,centerX,centerY,distance,vertical,viewCenter,viewX,header;
  let pixelRatio=devicePixelRatio;
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0,visible=true,disposed=false,dirty=true,progress=0;
  let portrait=false, shadowIndex=-1;
  const clamp=x=>Math.max(0,Math.min(1,x));
  const smooth=x=>x*x*(3-2*x);
  let mobileCenter;
  let birdLine=.6;
  let layoutDirty=true;
  function measure(){
    const scroll=window.scrollY;
    // A stop begins at exactly the same scroll offset as its native link.
    // Hold long articles until the last lines enter the usable viewport.
    const limit=Math.max(0,document.documentElement.scrollHeight-height);
    for(let i=0;i<stops.length;i++){
      const panel=stops[i].getBoundingClientRect();
      const copy=folios[i].getBoundingClientRect();
      centers[i]=portrait ? .5 : Math.max(.728,(1+copy.right/width)/2);
      offsets[i]=Math.min(limit,Math.max(0,Math.round(scroll+panel.top-header)));
      const bottom=projectStops[i]?panel.bottom:copy.bottom;
      ends[i]=Math.max(offsets[i],scroll+bottom-height*(projectStops[i]?1:.83));
      if(i){
        // Preserve a nonzero transition even at high zoom or near the footer.
        ends[i-1]=Math.min(ends[i-1],offsets[i]-.32*height);
      }
    }
    // On short phones let the profile clear the island before the first pan.
    if(!exploring){
      const profile=stops[0].querySelector(".sky-copy");
      const profileEnd=portrait&&profile?profile.getBoundingClientRect().bottom+scroll:0;
      birdLine=Math.max(.61,(profileEnd+76)/height);
      ends[0]=Math.min(Math.max(0,profileEnd-height*.52),offsets[1]-.32*height);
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
        const minimum=pan ? Math.min(.425*height,.74*width+36)
          : portrait ? .55*height : .98*height;
        islandY[i]=islandY[i-1]-Math.max(spacing,minimum)*units;
      }
      group.position.y=islandY[i];
      group.updateMatrixWorld(true);
      for(const mesh of group.children){
        updateBounds(mesh);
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

  // Only the homepage owns a running clock. Keep all scroll positions absolute.
  const finePointer=matchMedia("(hover: hover) and (pointer: fine)");
  let seconds=0,lastTick=null,targetX=0,targetY=0,panX=0,panY=0;
  let slowFrames=0,lowPower=false,wasRunning=false;
  function refreshMotion(){
    lastTick=null;
    if(motion.matches)panX=panY=targetX=targetY=0;
    request();
  }
  function point(event){
    if(exploring||motion.matches||portrait||!finePointer.matches||event.pointerType==="touch"||progress>=.8)return;
    targetX=2*clamp(event.clientX/width)-1;
    targetY=2*clamp(event.clientY/height)-1;
  }
  function center(){ targetX=targetY=0; }

  function pose(t,orbit=0,travel=0,weight=0){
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
    const px=portrait?0:weight*panX,py=portrait?0:weight*panY;
    const unit=vertical/height;
    const lift=weight*(portrait?4:6)*Math.sin(seconds*.45);
    const drift=weight*2*Math.sin(seconds*.31);
    const angle=.13*Math.sin(t*1.72)*shift+.048*orbit+.016*px+.004*weight*Math.sin(seconds*.34);
    const phase=Math.sin(t*Math.PI)**2;
    const radius=distance*(1-.018*orbit+.016*phase);
    camera.position.set(radius*Math.sin(angle),y+distance*(.17+.103*shift)+.14*orbit,radius*Math.cos(angle));
    camera.lookAt(.05*orbit,y+.17-.05*orbit,0);
    // Move the viewpoint instead of the island so cached shadows stay attached.
    const dx=(drift+px*6)*unit,dy=(lift-py*4)*unit;
    camera.position.x+=dx;
    camera.position.y+=dy;
    const projectWeight=Number(projectStops[from])*(1-fraction)+Number(projectStops[Math.ceil(t)])*fraction;
    const cy=portrait?centerY+(mobileCenter-centerY)*shift+.083*projectWeight:centerY;
    centerX=centers[from]+(centers[Math.ceil(t)]-centers[from])*smooth(fraction);
    if(cy!==viewCenter||centerX!==viewX){
      viewX=centerX;
      viewCenter=cy;
      camera.setViewOffset(width,height,(.5-centerX)*width,(.5-cy)*height,width,height);
    }
    camera.updateMatrixWorld();
    sky.position.y=y;
    sky.position.x=Math.sin(t*1.1)*.5;
    windTime.value=seconds;
    if(fireflies)fireflies.visible=night.value>.01;
    windStrength.value=weight*(.72+.28*Math.sin(seconds*.59));
    breeze.value=.046*Math.sin(travel*3.7)+.012*Math.sin(travel*7.1)
      +windStrength.value*(.055*Math.sin(seconds*1.38)+.018*Math.sin(seconds*2.27));
    fog.density=(.199+.035*phase)/distance;
    fly?.(travel,width,height,centerX,cy,distance,vertical,portrait,shift,seconds,weight,birdLine);
    if(renderer){
      updateBanks(camera,travel,seconds,weight,px);
    }else{
      for(const layer of banks)layer.mesh.position.x=layer.origin+.18*Math.sin(layer.distance);
    }
    frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    for(let i=0;i<groups.length;i++){
      const group=groups[i];
      // Keep both neighbours eligible past the screen edge. Padded bounds
      // decide when individual pieces have actually left the camera frustum.
      group.visible=Math.abs(t-i)<1.5;
      if(group.visible){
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
        for(const mesh of group.children)mesh.castShadow=i===index;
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
    header=parseFloat(getComputedStyle(container).getPropertyValue("--nav-height"));
    const aspect=width/height;
    centerY=portrait ? .765 : .5+header/(2*height);
    mobileCenter=.19+header/height;
    camera.aspect=aspect;
    camera.updateProjectionMatrix();
    if(!exploring)groups[0].scale.setScalar(portrait ? .82 : 1);
    groups.forEach((group,i)=>{
      if(exploring||i>0)group.scale.setScalar(.91*(portrait ? (projectStops[i] ? .91 : .80) : 1));
    });
    vertical=portrait ? Math.max(14.2,7.2/aspect)
      : Math.max(8.1*height/Math.max(height-header,height*.65),14/aspect);
    distance=vertical/(2*Math.tan(Math.PI/10));
    viewCenter=undefined;
    fog.density=.199/distance;
    measure();
    sky.position.set(0,0,0);
    // Lay out the sky against a fixed reference, without moving the live camera.
    const origin=new Vector3(0,distance*(exploring ? .273 : .17),distance);
    const rotation=new Matrix4().lookAt(origin,new Vector3(0,.17,0),camera.up);
    function place(obj,x,y,depth){
      const point=new Vector3((x-centers[0])*width/height*vertical,(centerY-y)*vertical,-distance);
      obj.position.copy(point.multiplyScalar(depth/distance).applyMatrix4(rotation).add(origin));
    }
    for(const layer of banks){
      const {mesh,x,y,width:span,distance:depth}=layer;
      const z=depth*distance/11;
      place(mesh,x,y,z);
      layer.origin=mesh.position.x;
      layer.baseY=mesh.position.y;
      mesh.quaternion.setFromRotationMatrix(rotation);
      const scale=span*vertical*Math.max(.82,width/height)*z/distance;
      mesh.scale.set(scale,scale*.88,1);
    }
    place(far,portrait ? .065 : .397,portrait ? .6 : .80,distance*2.6);
    place(other,.967,portrait ? .57 : .18,distance*3.3);
    far.scale.setScalar(.52);
    other.scale.setScalar(.62);
    const small=compact||width<800;
    const ratio=Math.min(window.devicePixelRatio,1.5,!gl?1:small?1.25:1.5,
      Math.sqrt((small?1250000:2300000)/(width*height)));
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
  const dayFog=fog.color.clone(),nightFog=new Color(0x244f70);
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
    const time=motion.matches||goal===start?1:clamp((now-started)/1300);
    // Limit expensive CPU rasterization on the fallback path.
    const step=renderer?time:Math.floor(time*5)/5;
    const level=start+(goal-start)*smooth(step);
    if(time<1)request();
    if(lastLight===level)return false;
    night.value=lastLight=level;
    ambient.intensity=1.44-.94*level;
    sun.color.lerpColors(daylight,moonlight,level);
    fog.color.lerpColors(dayFog,nightFog,level);
    if(cloudMaterial)cloudMaterial.color.lerpColors(white,cloudShade,level);
    return true;
  }
  let lastOrbit,lastStatic,lastTravel,lastMove=null,initialPose=true;
  // Dampen the common parameter of both position and lookAt. Keeping them
  // on the same curve avoids cutting corners when crossing several stops.
  function follow(path,now){
    // The software painter already follows every native scroll frame.
    // Avoid repeated subpixel rasterizations once movement is imperceptible.
    const tolerance=renderer ? .0005 : 1/height;
    if(initialPose||motion.matches||Math.abs(path-progress)<tolerance){
      initialPose=false;
      lastMove=null;
      return path;
    }
    const dt=lastMove===null?1/60:Math.min(.05,Math.max(0,now-lastMove)/1000);
    lastMove=now;
    request();
    return progress+(path-progress)*(1-Math.exp(-18*dt));
  }
  function draw(now=performance.now()) {
    frame=0;
    if(!groups.length||!visible||document.hidden||disposed)return;
    const changed=dirty;
    if(changed){ resize(); dirty=false; }
    const staticView=motion.matches||!renderer;
    if(!width||!height)return;
    const remeasured=layoutDirty;
    if(layoutDirty)measure();
    const scroll=Math.max(0,window.scrollY);
    const path=position(scroll);
    const next=follow(path,now);
    const orbit=staticView||exploring?0:smooth(clamp((scroll-offsets[0])/height))*Math.max(0,1-next);
    const travel=staticView?0:Math.max(0,scroll)/height;
    const weight=staticView||exploring?0:1-smooth(clamp(next/.8));
    const running=weight>0;
    const lightingChanged=illuminate(now);
    if(running!==wasRunning){
      wasRunning=running;
      container.toggleAttribute("data-starlight",running);
    }
    let tick=false;
    if(running){
      request();
      const dt=lastTick===null?0:Math.max(0,now-lastTick);
      const interacting=Math.abs(targetX-panX)+Math.abs(targetY-panY)>.025;
      // Keep native scroll and theme changes responsive even on skipped idle frames.
      const fps=lowPower?15:(compact||portrait)?24:interacting?60:30;
      if(lastTick===null||dt>=1000/fps-1){
        lastTick=now;
        const step=Math.min(dt,80)/1000;
        seconds+=step;
        const ease=1-Math.exp(-step*5);
        panX+=(targetX-panX)*ease;
        panY+=(targetY-panY)*ease;
        slowFrames=dt>70?slowFrames+1:Math.max(0,slowFrames-1);
        if(slowFrames>=8)lowPower=true;
        tick=true;
      }
    }else{
      lastTick=null;
      if(!weight){center();panX=panY=0;}
    }
    if(!tick && !changed && !remeasured && !lightingChanged && lastTravel===travel && progress===next && lastOrbit===orbit && lastStatic===staticView)return;
    lastOrbit=orbit;
    lastStatic=staticView;
    progress=next;
    lastTravel=travel;
    ensureIsland(Math.round(progress));
    if(!changed && !remeasured){
      ensureIsland(Math.floor(progress));
      ensureIsland(Math.ceil(progress));
    }
    pose(progress,orbit,travel,weight);
    queueIsland();
    sun.intensity=3.4-2.29*night.value+weight*.055*Math.sin(seconds*.57);
    if(renderer)renderer.render(scene,camera);
    else paintStill(night.value);

  }
  function request(){
    if(!disposed&&!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw);
  }
  const observer=new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;
    if(visible){request();queueIsland();}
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
    lastTick=null;
    center();
    layoutDirty=true;
    cancelAnimationFrame(frame);
    frame=0;
  }
  function resume(){
    if(document.hidden)pause();
    else { layoutDirty=true; request(); queueIsland(); }
  }

  function lost(event){
    event.preventDefault();
    cleanup();
    if(signal.aborted)return;
    onContextLost();
  }
  const cloudController=new AbortController();
  function cleanup(){
    if(disposed)return;
    disposed=true;
    cloudController.abort();
    worker?.terminate();
    if(idle!==null){
      if(window.requestIdleCallback)window.cancelIdleCallback(idle);
      else cancelAnimationFrame(idle);
    }
    observer.disconnect();
    sizes.disconnect();
    theme.disconnect();
    window.removeEventListener("scroll",request);
    window.removeEventListener("resize",invalidate);
    document.removeEventListener("visibilitychange",resume);
    motion.removeEventListener("change",refreshMotion);
    container.removeAttribute("data-starlight");
    window.removeEventListener("pointermove",point);
    document.removeEventListener("pointerleave",center);
    window.removeEventListener("blur",center);
    canvas.removeEventListener("webglcontextlost",lost);
    signal.removeEventListener("abort",cleanup);
    cancelAnimationFrame(frame);
    /** @type {Set<{dispose(): void}>} */
    const resources=new Set([trim]);
    if(grain)resources.add(grain);
    scene.traverse(obj=>{
      if(obj instanceof InstancedMesh)obj.dispose();
      if(obj instanceof Mesh||obj instanceof Points) {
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

    window.addEventListener("scroll",request,{passive:true});
    window.addEventListener("resize",invalidate);
    motion.addEventListener("change",refreshMotion);
    if(renderer){
      window.addEventListener("pointermove",point,{passive:true});
      document.addEventListener("pointerleave",center);
      window.addEventListener("blur",center);
    }
    document.addEventListener("visibilitychange",resume);
    if(finishClouds){
      finishClouds(cloudController.signal).then(()=>{
        if(disposed)return;
        // Redraw even on a stationary project or a reduced-motion device.
        lastStatic=undefined;
        request();
      }).catch(error=>{
        if(!disposed)console.warn("Cloud texture unavailable",error);
      });
    }
    return {setRoute};
  } catch(error) {
    cleanup();
    throw error;
  }

}
