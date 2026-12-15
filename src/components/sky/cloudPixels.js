import { randomSource, turbulence } from "./noise";

export const seeds=[8,451,271];

// Accumulate a cloud of soft spheres front to back into a reusable impostor.
// The texture holds optical depth and a sun-facing highlight, with no per-frame noise.
export function cloudPixels(seed, size, rows) {
  const pixels=new Uint8ClampedArray(size*rows*4);
  const rand=randomSource(seed), noise=turbulence(rand);
  const height=new Float32Array(size*size);
  function puff(x,y,r,z,depth) {
    const left=Math.max(0,Math.floor(x-r)),right=Math.min(size-1,Math.ceil(x+r));
    for(let j=Math.max(0,Math.floor(y-r));j<=Math.min(size-1,y+r);j++) {
      for(let i=left;i<=right;i++) {
        const d=r*r-(i-x)**2-(j-y)**2;
        if(d>0)height[j*size+i]=Math.max(height[j*size+i],Math.min(z+Math.sqrt(d),Math.sqrt(d)*2.6));
      }
    }
    if(depth)for(let i=0;i<7;i++) {
      const a=rand()*Math.PI*2;
      puff(x+Math.cos(a)*r*.81,y+Math.sin(a)*r*.79,r*(.32+rand()*.25),z+r*rand()*.56,depth-1);
    }
  }
  for(let i=0;i<12;i++){
    const x=.16+.68*rand(), r=(.065+rand()*.105)*(1-Math.abs(.5-x));
    puff(size*x,size*(.6-r-rand()*.085),r*size,0,3);
  }
  // Blur the density, rather than the final colour, to avoid hard particle contours.
  let source=height, target=new Float32Array(size*size);
  for(const step of [1,size,2,2*size,3,3*size,5,5*size]) {
    const end=source.length-step;
    for(let i=0;i<step;i++)target[i]=.5*source[i]+.25*source[i+step];
    for(let i=step;i<end;i++)target[i]=.5*source[i]+.25*(source[i-step]+source[i+step]);
    for(let i=end;i<source.length;i++)target[i]=.5*source[i]+.25*source[i-step];
    [source,target]=[target,source];
  }
  const field=new Float32Array(size*size);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const u=x/size,v=y/size;
    const dx=(noise(u*24,v*24)-.5)*.036+(noise(u*80,v*80)-.5)*.018;
    const dy=(noise(u*20+50,v*20)-.5)*.041+(noise(u*84,v*84+10)-.5)*.016;
    const i=Math.floor((u+dx)*size),j=Math.floor((v+dy)*size);
    const layers=.67+.28*noise(14*u,14*v)+.16*noise(39*u,v*39)+.09*noise(106*u,106*v);
    field[x+y*size]=(source[i+j*size]||0)*layers/size;
  }
  for(let y=0;y<rows;y++)for(let x=0;x<size;x++){
    const i=x+y*size,h=field[i];
    if(!h)continue;
    let light=1.04;
    for(let s=1;s<.28*size;s*=1.6){
      const d=Math.floor(s);
      const shadow=(field[i-d-size*d]||0)-h+d/size*.39;
      light-=Math.min(.14,Math.max(0,shadow*2.6));
    }
    light=Math.max(0,light-(y/size-.395)*1.28);
    const alpha=Math.min(.985,h*8.7,Math.max(0,(.73-y/size)*15),x/size*15,(1-x/size)*15);
    pixels[i*4]=127+151*light;
    pixels[i*4+1]=157+115*light;
    pixels[i*4+2]=191+72*light;
    pixels[i*4+3]=alpha*255;
  }
  return pixels;
}
