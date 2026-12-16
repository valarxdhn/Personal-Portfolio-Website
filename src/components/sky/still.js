import { Color, Vector3, Matrix4 } from "three";

// Project only the visible terrain into one reusable workspace, including
// both sides of a transition without storing per-stop bitmaps.
export function createStill(canvas,scene,camera) {
  // Prefer a CPU-backed canvas for the software fallback. Thousands of
  // small triangle strokes otherwise queue up on software GPU drivers.
  const context=canvas.getContext("2d",{willReadFrequently:true});
  const view=new Matrix4(), transform=new Matrix4();
  const light=new Vector3(-5,7,3).normalize();
  const tint=new Color(),color=new Color(),warm=new Color(0xffe4b6);
  const p=new Vector3(),n=new Vector3(),eye=new Vector3();
  let points,depths,order;
  const styles=[],clouds=[];
  let capacity=0;
  function reserve(count){
    if(count<=capacity)return;
    capacity=count;
    points=new Float32Array(6*capacity);
    depths=new Float64Array(capacity);
    order=new Uint32Array(capacity);
  }
  const byDepth=(a,b)=>depths[b]-depths[a];
  return function paint(night){
    const {width,height}=canvas;
    context.clearRect(0,0,width,height);
    scene.updateMatrixWorld();
    view.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    camera.getWorldDirection(eye).negate();
    let count=0;
    scene.traverseVisible(obj=>{
      if(obj.isMesh)count+=obj.material.transparent?1:obj.geometry.attributes.position.count/3;
    });
    reserve(count);
    let size=0;
    scene.traverseVisible(obj=>{
      if(!obj.isMesh)return;
      transform.multiplyMatrices(view,obj.matrixWorld);
      if(obj.material.transparent){
        p.set(0,0,0).applyMatrix4(transform);
        n.set(.5,.5,0).applyMatrix4(transform);
        const w=(n.x-p.x)*width,h=(n.y-p.y)*height;
        const k=size*6;
        points[k]=((p.x+1)*width-w)/2;
        points[k+1]=((1-p.y)*height-h)/2;
        points[k+2]=w;
        points[k+3]=h;
        clouds[size]=obj.material;
        depths[size]=p.z;
        order[size]=size;
        size++;
        return;
      }
      const attributes=obj.geometry.attributes;
      for(let i=0;i<attributes.position.count;i+=3){
        const k=size*6;
        let z=0;
        for(let j=0;j<3;j++){
          p.fromBufferAttribute(attributes.position,i+j).applyMatrix4(transform);
          points[k+2*j]=(1+p.x)*width*.5;
          points[k+2*j+1]=(1-p.y)*height*.5;
          z+=p.z/3;
        }
        if(Math.max(points[k],points[k+2],points[k+4])<0 || Math.min(points[k],points[k+2],points[k+4])>width ||
          Math.max(points[k+1],points[k+3],points[k+5])<0 || Math.min(points[k+1],points[k+3],points[k+5])>height)continue;
        n.fromBufferAttribute(attributes.normal,i).transformDirection(obj.matrixWorld);
        if(n.dot(eye)<0)n.negate();
        if(attributes.color)color.fromBufferAttribute(attributes.color,i);
        else color.copy(obj.material.color);
        const depth=.4/(1-z+.0025);
        color.multiplyScalar((.39+Math.max(0,n.dot(light))*1.1)*(1-.72*night));
        if(attributes.lamp)color.add(tint.copy(warm).multiplyScalar(night*attributes.lamp.getX(i)));
        color.lerp(scene.fog.color,1-Math.exp(-((scene.fog.density*depth)**2)));
        depths[size]=z;
        styles[size]=color.getStyle();
        order[size]=size;
        size++;
      }
    });
    context.lineWidth=.56;
    order.subarray(0,size).sort(byDepth);
    for(let j=0;j<size;j++){
      const i=order[j],k=i*6;
      const cloud=clouds[i];
      if(cloud){
        context.globalAlpha=cloud.opacity*(1-.76*night);
        context.drawImage(cloud.map.image,points[k],points[k+1],points[k+2],points[k+3]);
        context.globalAlpha=1;
        clouds[i]=null;
      }else{
        context.beginPath();
        context.moveTo(points[k],points[k+1]);
        context.lineTo(points[k+2],points[k+3]);
        context.lineTo(points[k+4],points[k+5]);
        context.closePath();
        context.fillStyle=context.strokeStyle=styles[i];
        context.fill();
        context.stroke();
      }
    }
    styles.length=0;
  };
}
