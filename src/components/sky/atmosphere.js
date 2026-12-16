import { InstancedMesh, InstancedBufferAttribute, DynamicDrawUsage, Object3D, Matrix4, Frustum, Vector3, CanvasTexture, Mesh, MeshBasicMaterial, PlaneGeometry, RepeatWrapping, SRGBColorSpace } from "three";
import { randomSource, turbulence } from "./noise";
import { cloudPixels, seeds } from "./cloudPixels";

function surface(size) {
  const canvas=document.createElement("canvas");
  canvas.width=canvas.height=size;
  return canvas.getContext("2d");
}

export function mineralTexture() {
  const ctx=surface(256), image=ctx.createImageData(256,256);
  const rand=randomSource(323),noise=turbulence(rand);
  for(let i=0;i<65536;i++) {
    const x=i%256,y=i>>8;
    const vein=noise(x*.035,y*.04);
    const grain=noise(x*.16,y*.08+vein*5);
    const stratum=noise(x*.024,y*.42+grain*2);
    const value=90+57*grain+71*vein+54*stratum+74*rand();
    image.data[4*i]=image.data[4*i+1]=image.data[4*i+2]=value;
    image.data[4*i+3]=255;
  }
  ctx.putImageData(image,0,0);
  const map=new CanvasTexture(ctx.canvas);
  map.wrapS=map.wrapT=RepeatWrapping;
  return map;
}

// Cloud density reaches zero at 73% height. Keep a transparent gutter and
// put the three procedural maps side by side, at their original texel density.
export async function clouds(scene,compact,webgl,yieldTask,tiles) {
  const size=compact?256:384;

  const random=randomSource(250);
  const maps=[];
  const atlas=webgl?surface(size):null;
  if(atlas){
    atlas.canvas.width=size*3;
    atlas.canvas.height=size*.75;
  }
  async function paintAtlas(pixelsByTile){
    // A resize or orientation change can invalidate the worker's resolution.
    if(pixelsByTile?.[0]?.length!==size*size*3)pixelsByTile=null;
    for(const seed of seeds){
      const ctx=atlas||surface(size);
      const pixels=pixelsByTile?.[maps.length]??cloudPixels(seed,size,ctx.canvas.height);
      ctx.putImageData(new ImageData(pixels,size),atlas?maps.length*size:0,0);
      maps.push(ctx.canvas);
      if(!pixelsByTile)await yieldTask();
    }
  }
  // Keep the 2D fallback synchronous with the first paint. WebGL can upload
  // the finished atlas later without recompiling the cloud shader.
  if(!webgl)await paintAtlas(await tiles);
  const plane=new PlaneGeometry(1,.74).translate(0,.13,0);
  plane.computeBoundingSphere();
  const layers=[];
  const materials=new Map();
  const textures=webgl?[]:maps.map(image=>new CanvasTexture(image));
  function add(x,y,width,distance,opacity) {
    const tile=layers.length%3;
    let mesh;
    if(webgl)mesh=new Object3D();
    else {
      const key=tile+"/"+opacity;
      if(!materials.has(key))materials.set(key,new MeshBasicMaterial({map:textures[tile],transparent:true,opacity}));
      mesh=new Mesh(plane,materials.get(key));
      scene.add(mesh);
    }
    layers.push({mesh,x,y,width,distance,opacity,tile,origin:0,baseY:0});
  }
  for(let i=0;i<3;i++)for(let j=0;j<8;j++)
    add(j*.166-.08,.67+i*.15+random()*.105,.36+random()*.28,39-i*10+random()*4,.76+i*.1);
  add(.985,.285,.51,21,.9);
  add(.78,.46,.57,29,.57);
  add(-.11,.36,.45,27,.52);
  add(.28,1.06,.81,8,.86);
  add(1.14,1.07,.65,7,.94);
  add(.02,.94,.57,6,.9);
  if(!webgl)return {layers};
  const map=new CanvasTexture(atlas.canvas);
  map.colorSpace=SRGBColorSpace;
  const material=new MeshBasicMaterial({map,transparent:true,depthWrite:false,fog:false});
  const data=new InstancedBufferAttribute(new Float32Array(layers.length*2),2).setUsage(DynamicDrawUsage);
  plane.setAttribute("bank",data);
  material.onBeforeCompile=shader=>{
    shader.vertexShader="attribute vec2 bank; varying float coverage;\n"+shader.vertexShader.replace(
      "#include <uv_vertex>",`#include <uv_vertex>
       vMapUv.x = (vMapUv.x + bank.x) / 3.0;
       vMapUv.y = 1.0 - (1.0 - vMapUv.y) * (.74 / .75);
       coverage = bank.y;`);
    shader.fragmentShader="varying float coverage;\n"+shader.fragmentShader.replace(
      "#include <map_fragment>","#include <map_fragment>\n diffuseColor.a *= coverage;");
  };
  const batch=new InstancedMesh(plane,material,layers.length);
  batch.instanceMatrix.setUsage(DynamicDrawUsage);
  batch.frustumCulled=false; // Individual planes are culled below.
  scene.add(batch);
  const projection=new Matrix4(),frustum=new Frustum(),center=new Vector3();
  // Planes are parallel and never cross. Keep their physical order fixed so
  // turning the camera cannot flip the blend order of overlapping edges.
  layers.sort((a,b)=>b.distance-a.distance);
  function update(camera,travel,seconds,weight,pan){
    // Test each instance in sky-local clip space.
    projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    scene.updateMatrix();
    projection.multiply(scene.matrix);
    frustum.setFromProjectionMatrix(projection);
    let count=0;
    for(const layer of layers){
      const mesh=layer.mesh;
      const proximity=11/layer.distance;
      // Broad, bounded air currents keep the atlas edges outside the frame.
      const phase=seconds*(.068+.041*proximity)+layer.distance*.17;
      const drift=.047*(Math.sin(phase)-Math.sin(layer.distance*.17));
      mesh.position.x=layer.origin+.18*Math.sin(travel*.7+layer.distance)
        +mesh.scale.x*(weight*drift+pan*.009)*Math.sqrt(proximity);
      mesh.position.y=layer.baseY+.2*proximity*Math.sin(travel*.61);
      mesh.updateMatrix();
      const sphere=plane.boundingSphere;
      center.copy(sphere.center).applyMatrix4(mesh.matrix);
      const radius=sphere.radius*mesh.scale.x;
      let visible=true;
      for(const side of frustum.planes){
        if(side.distanceToPoint(center)<-radius){visible=false;break;}
      }
      if(!visible)continue;
      batch.setMatrixAt(count,layer.mesh.matrix);
      data.setXY(count++,layer.tile,layer.opacity);
    }
    batch.count=count;
    batch.instanceMatrix.needsUpdate=true;
    data.needsUpdate=true;
  }
  async function finishClouds(signal){
    const pixels=await tiles;
    if(signal.aborted)return;
    await paintAtlas(pixels);
    if(!signal.aborted)map.needsUpdate=true;
  }
  return {layers,update,material,finishClouds};
}
