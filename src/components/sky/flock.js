import { BufferGeometry, BufferAttribute, DoubleSide, DynamicDrawUsage, Mesh, MeshBasicMaterial, Color } from "three";

// One camera-relative batch. Distant birds stay behind the island, while a
// solitary closer bird crosses the gap every few chapters.
export function createFlock(camera) {
  const geometry=new BufferGeometry();
  const vertices=new BufferAttribute(new Float32Array(48*9),3).setUsage(DynamicDrawUsage);
  const colors=new BufferAttribute(new Float32Array(48*9),3);
  const ink=new Color(0x25445d), dust=new Color(0xfff2c4);
  for(let i=0;i<colors.count;i++)(i<32*3?ink:dust).toArray(colors.array,i*3);
  geometry.setAttribute("position",vertices);
  geometry.setAttribute("color",colors);
  const mesh=new Mesh(geometry,new MeshBasicMaterial({vertexColors:true,side:DoubleSide}));
  mesh.frustumCulled=false;
  camera.add(mesh);

  const offsets=[0,18,28],spans=[15,11,12];
  const fleck=[-1,0,0,1.4,1,0,-1,0,1,0,0,-1.4];
  let cursor,sx,sy,sz,unitScale;
  function point(dx,dy){
    vertices.setXYZ(cursor++,sx+dx*unitScale,sy+dy*unitScale,sz);
  }
  function bird(x,y,size,phase,scale,z) {
    const beat=.8*Math.sin(phase);
    sx=x*scale;
    sy=y*scale;
    sz=z;
    unitScale=size*scale;
    // Narrow body, forked tail and two articulated, swept wings.
    point(-.36,.01); point(.38,.09); point(.06,-.1);
    point(-.42,.12); point(-.15,0); point(-.36,-.09);
    for(let side=-1;side<=1;side+=2){
      const h=.25+.28*beat*side;
      const tip=.13+.55*beat*side;
      point(-.14,0); point(.16,0); point(side*.46,h);
      point(-.14,0); point(side*.46,h); point(side*.49,h-.13);
      point(side*.49,h-.13); point(side*.46,h); point(side,tip);
    }
  }
  return function fly(travel,width,height,cx,cy,distance,span,stacked,shift,seconds,weight,birdLine) {
    cursor=0;
    const ratio=span/height;
    const unit=Math.min(1.18,Math.max(.74,width/1180));
    const arc=travel*.31;
    const x=(stacked?.54:.755)+(stacked?.29:.16)*Math.sin(arc*2.4+.18);
    const y=(stacked?.172+.329*(1-shift):.149)+.023*Math.sin(arc*5.1);
    // Alternate glides and short flaps without tying speed to frame rate.
    const flap=travel*8.5+.78*Math.sin(travel*2.1);
    // Cross the open sky, gliding between wingbeats. Fade the flock out
    // before the path wraps, and hand back to the scroll pose below the hero.
    const pass=((seconds+2)%34)/14;
    const amount=Math.max(0,Math.min(1,pass*8,(1-pass)*8));
    const path=Math.min(1,pass);
    const glide=.5+.5*Math.cos(seconds*1.9);
    const wing=Math.sin(seconds*12)*glide;
    const cxFlight=stacked?.12+.76*path:.53+.46*path;
    const cyFlight=(stacked?birdLine:.215)-(stacked?.028:.065)*Math.sin(path*Math.PI);
    const blend=weight*(1-Math.max(0,Math.min(1,(shift-.1)*5)));
    const moving=blend*amount,resting=1-blend;
    const size=resting+moving;
    const px=size?(x*resting+cxFlight*moving)/size:x;
    const py=size?(y*resting+cyFlight*moving)/size:y;
    for(let i=0;i<3;i++){
      const depth=1.43+i*.13;
      const beat=flap+1+i*2.3;
      const flight=.28+wing*.98+.17*Math.sin(seconds*9+i*2);
      bird((px-cx)*width+(i===1?-44:i===2?33:0)*unit,(cy-py)*height-offsets[i]*unit,
        unit*spans[i]*size,beat+(flight-beat)*blend,ratio*depth,-depth*distance);
    }
    const turn=(travel/4.3)%1;
    bird((1.22-1.48*turn-cx)*width,(cy-(stacked?.49:.34)+.18*Math.sin(Math.PI*turn))*height,unit*17,flap+1,ratio*.78,-.78*distance);
    for(let i=0;i<8;i++){
      const a=i*2.4+travel*.57;
      const px=((stacked?.5:.74)-cx)*width+Math.cos(a)*Math.min(width*.39,height*.32);
      const py=(cy-(stacked?.34:.52))*height+Math.sin(a*1.83)*height*.27;
      const scale=span*.87/height, r=unit*(1.1+.45*Math.sin(a));
      for(let k=0;k<fleck.length;k+=2)
        vertices.setXYZ(cursor++,(px+r*fleck[k])*scale,(py+r*fleck[k+1])*scale,-distance*.87);
    }
    vertices.needsUpdate=true;
  };
}
