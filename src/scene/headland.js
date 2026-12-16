import { landscape } from "./landmarks";
import { Vector3 } from "three";
import { turbulence, randomSource } from "./noise";

const v = (x,y,z) => new Vector3(x,y,z);
const tau = 2*Math.PI;

// A single continuous stone face. Adjacent courses follow the same fissures,
// but softer bands recede further than the hard shelves above them.
export function buildHeadland({random,compact,lightMesh,triangle,limb,sceneName}) {
  const noise=turbulence(random);
  const signed=()=>random()*2-1;
  const hero=sceneName==="home";
  const detail=(low,mid,high)=>hero?(lightMesh?low:compact?mid:high)
    :Math.round(lightMesh?low*.74:compact?low*1.14:low*1.64);
  const rotation=hero?0:random()*tau;
  const slope=hero?.105:(random()-.5)*.19;
  const tip=hero?-.46:(random()-.5)*1.45;
  const outline=angle=>{const t=angle+rotation;return 1+.078*Math.sin(3*t+.4)+.05*Math.cos(5*t)+.034*Math.sin(11*t)+.025*Math.cos(19*t)};
  const ground=(x,z)=>.12+slope*x+.12*Math.cos(1.6*x+z)+.055*Math.sin(3*z-x)
    +.14*(noise(x*2,z*2)-.5)+.045*noise(x*7,z*7);
  function meadow(t,r){
    const x=2.57*Math.cos(t)*outline(t)*r,z=1.68*Math.sin(t)*outline(t)*r;
    return v(x,ground(x,z),z);
  }
  function strip(a,b,pigment,level,rng=random){
    for(let j=0;j<a.length;j++){
      const k=(j+1)%a.length;
      const [color,light]=pigment(a[j],j);
      triangle(a[j],b[j],b[k],color,level*light);
      triangle(a[j],b[k],a[k],color,level*light*(1+.035*(2*rng()-1)));
    }
  }
  const segments=detail(50,112,164);
  const angles=Array.from({length:segments},(_,i)=>tau*(i+.21*signed())/segments);
  const rim=angles.map(t=>meadow(t,1));
  const cliff=[rim];
  let upper=rim;
  const cracks=angles.map(t=>noise(5*Math.cos(t),5*Math.sin(t)));
  const bed=(q,t)=>Math.sin(q*34+2.8*Math.sin(3*t+2*q)+1.7*Math.cos(7*t)-.3);
  const courses=detail(13,25,33);
  for(let i=1;i<=courses;i++){
    const q=i/courses;

    const lower=angles.map((t,j)=>{
      const p=rim[j];
      if(i===courses)return v(tip,-2.45,.12);
      const band=bed(q,t);
      const fault=noise(3*p.x+q*1.5,3*p.z+q*1.6);
      const split=Math.max(0,.45-cracks[j]);
      const wear=noise(p.x*8+q*3,p.z*8-q);
      const radius=Math.pow(1-q**1.65,.76)*(1-.065*q+.012*band
        +(.29*fault+.145*wear-.205-.39*split)*Math.min(1,q*7));
      const fold=.11*Math.sin(2*t+q*2)+.08*Math.sin(5*t-.6)+.12*p.x;
      const y=p.y*(1-q)-q*2.45+Math.sin(q*Math.PI)*fold+.091*(wear-.5)+q*.16*Math.sin(7*t)*Math.min(1,(1-q)*8);
      return v(p.x*radius+tip*q*q,y,p.z*radius+.12*q);
    });
    strip(lower,upper,(p,j)=>{
      const band=bed(q,angles[j]);
      const damp=noise(p.x*2.2,p.z*2.2);
      const lichen=q<.085+.17*damp*damp && damp>.38;
      const color=lichen?0x657143:band>.58?0x8e8374:band<-.35?0x746e65:0x827d73;
      return [color,(.58+.52*noise(p.x*5,p.y*9+p.z))*(1-.36*q)*(.7+.55*cracks[j])];
    },1);
    cliff.push(lower);
    upper=lower;
  }
  upper=rim;
  const rings=detail(6,11,15);
  for(let j=rings-1;j>=0;j--){
    const inner=angles.map(t=>meadow(t,j/rings));
    strip(inner,upper,p=>[noise(p.x,p.z)>.55?0x888654:0x677241,.75+.36*noise(p.x*4,p.z*4)],1);
    upper=inner;
  }

  // Smaller ledges, recessed bases and a scattering of outcrops in the turf.
  function stone(p,w,h,d,moss,rng=random){
    const n=lightMesh?5:8;
    const phase=rng()*tau,tilt=(2*rng()-1)*.25;
    const corners=Array.from({length:n},(_,i)=>{
      const t=phase+tau*(i+rng()*.38)/n;
      return v(Math.cos(t)*(.78+.35*rng()),(2*rng()-1)*.12,Math.sin(t)*(.78+.35*rng()));
    });
    let last;
    const tone=rng()>.5?0x908676:0x76746a;
    for(const [level,scale] of [[-.5,0],[-.31,.86],[.18,1],[.39,.72],[.5,0]]){
      const next=corners.map(c=>v(p.x+w*c.x*scale,p.y+h*(level+scale*(c.y+tilt*c.x)),p.z+d*c.z*scale));
      if(last)strip(last,next,()=>[moss&&level>.3?0x747d48:tone,.94+.09*(2*rng()-1)],.76+.48*level,rng);
      last=next;
    }
  }
  for(let i=0;i<detail(25,74,115);i++){
    const column=Math.floor(random()*segments);
    const w=.09+random()**2*.34;
    const row=Math.max(1,Math.round((w*.48+random()*.28)*courses/2.45));
    const p=cliff[row][column];
    stone(p,w,w*(.45+random()*.9),w*.57,random()>.52);
  }
  for(let i=0;i<detail(18,50,82);i++){
    const p=meadow(random()*tau,Math.sqrt(random())*.97);
    const w=.04+random()**3*.24;
    stone(p,w,w*(.52+random()*.52),w*.82,true);
  }
  // Separate random stream keeps the shape of the tree independent of scree.
  const scree=randomSource(843);
  for(let i=0;i<detail(28,82,132);i++){
    // Anchor every outcrop to a real vertex, including the undercut side.
    const column=Math.floor(scree()*segments/2);
    const row=Math.round((.12+scree()*.79)*courses);
    const q=row/courses;
    const p=cliff[row][column];
    const w=(.06+scree()**2*.22)*(1-q*.48);
    stone(p,w,w*(.68+scree()*1.68),w*.73,q<.31&&scree()>.58,scree);
  }
  // Grass grows in patches. Ochre seed heads and small wildflowers break up
  // the turf, with thicker cover on the sheltered side of the ridge.
  for(let i=0;i<detail(380,2050,4200);i++){
    const p=meadow(random()*tau,Math.sqrt(random()));
    const patch=noise(p.x*1.9,p.z*1.9),sun=noise(p.x*4,p.z*4);
    const shade=Math.min(1,.52+Math.hypot(p.x-.31,p.z+.12)*.41);
    const hue=patch>.72?0xb99b58:patch>.49?0x919342:0x5f803d;
    const h=(.043+.105*sun)*(.55+random()*.91);
    for(let j=0;j<3;j++){
      const x=p.x+signed()*.029,z=p.z+signed()*.025;
      triangle(v(x-.011,p.y-.026,z),v(x+.011,p.y-.026,z+.007),
        v(x+.042+signed()*.065,p.y+h*(.58+.7*random()),z+signed()*.065),hue,shade*(.82+.52*random()));
    }
    if(p.z>.2&&sun>.6&&random()<.13){
      const a=v(p.x+.04,p.y+h+.035,p.z);
      const color=patch>.55?0xffce6c:0xfff2cd;
      triangle(p,v(p.x+.009,p.y,p.z),a,0x68783f);
      for(let j=0;j<4;j++){
        const t=j*tau/4,dx=Math.cos(t)*.021,dy=Math.sin(t)*.015;
        triangle(a,v(a.x+dx-dy*.54,a.y+dy+dx*.44,a.z+.005),v(a.x+dx+dy*.54,a.y+dy-dx*.44,a.z+.009),color);
      }
    }
  }
  for(let i=0;i<detail(12,47,78);i++){
    const t=tau*random(),p=meadow(t,1.024);
    const length=3+Math.floor(random()**2*24);
    for(let j=0;j<length;j++){
      const q=p.clone().add(v(.014*signed(),-.034,.013*signed()));
      const w=(1-j/length*.74)*.052;
      for(const side of [-1,1]){
        const tip=v(p.x+side*w,p.y-w*.74,p.z+.026);
        triangle(p,q,tip,side>0?0x748441:0x506231,.82+.3*random());
      }
      p.copy(q);
    }
  }

  if(!hero){
    landscape(sceneName,{random,triangle,limb,ground,stone,meadow,compact,lightMesh});
    return;
  }
  // A spring at the front lip. Independent seeds preserve the oak and meadow.
  const stream=randomSource(714);
  for(const side of [-1,1]){
    stone(v(1.04+.235*side,.115,1.46),.12,.19,.19,true,stream);
    stone(v(1.04+.18*side,.065,1.62),.076,.12,.095,false,stream);
  }
  if(lightMesh){
    // Static ribbon for browsers without WebGL.
    for(let j=0;j<7;j++){
      const edge=(i,t)=>v(1.04+(i/7-.5)*(.33-.12*t),.10-1.58*t*t,1.33+.68*t);
      for(let i=0;i<12;i++){
        const a=i/12,b=(i+1)/12,c=j%3===0?0xa7dce1:0x69abbf;
        triangle(edge(j,a),edge(j,b),edge(j+1,b),c);
        triangle(edge(j,a),edge(j+1,b),edge(j+1,a),c);
      }
    }
  }
  // A spreading oak. The trunk and scaffold limbs follow curved, tapered
  // paths. Each fork starts on its parent rather than radiating from a hub.
  const trunk=v(.26,ground(.26,-.16)-.04,-.16);
  function wood(a,b,w,r,bend){
    const mid=a.clone().lerp(b,.5).add(bend);
    limb(a,mid,w,(w+r)*.53,0x614931);
    limb(mid,b,(w+r)*.53,r,0x574433);
  }
  for(let i=0;i<9;i++){
    const a=tau*i/9,x=trunk.x+Math.cos(a)*(.4+.38*random()),z=trunk.z+Math.sin(a)*.57;
    wood(trunk.clone().add(v(0,.24,0)),v(x,ground(x,z),z),.095,.012,v(.08*signed(),-.115,.035*signed()));
  }
  function leaves(p){
    const count=detail(22,53,94);
    const spread=.18+random()*.19;
    const size=detail(.098,.065,.047);
    const hue=random();
    for(let i=0;i<count;i++){
      const a=tau*random(),r=Math.sqrt(random()),dy=signed()*Math.sqrt(1-r*r);
      const x=p.x+spread*r*Math.cos(a),y=p.y+dy*spread*.89,z=p.z+spread*r*Math.sin(a);
      const l=size*(.53+random()*.9),slope=l*signed();
      const brightness=.71+.32*dy+.31*random()+.13*(y-1.8);
      const tone=dy>.46&&hue>.4?0x9eaf57:hue>.66?0x718d43:hue>.27?0x52743c:0x345b39;
      triangle(v(x-l,y-slope*.55,z),v(x+l*.22,y+l*.7,z-l),v(x+l,y+slope*.65,z+l*.35),tone,brightness);
    }
  }
  function fork(a,delta,r,depth){
    const b=a.clone().add(delta);
    if(depth>=2)wood(a,b,r,r*.66,v(signed()*.064,-.046,signed()*.04));
    else limb(a,b,r,r*.54,0x574534);
    if(depth===0){leaves(b);return;}
    for(const sign of [-1,1]){
      const next=delta.clone().multiplyScalar(.59+random()*.14);
      next.x+=sign*(.092+.132*random());
      next.y+=signed()*.135+.027;
      next.z+=signed()*.215;
      fork(b,next,r*.63,depth-1);
    }
  }
  let joint=trunk;
  /** @type {[number,number,number,number,number,[number,number,number][]][]} */
  const trunkSegments=[
    [-.055,.39,.02,.195,.14,[]],
    [.15,.27,-.05,.148,.117,[[-.61,.19,.14],[.54,.14,.26]]],
    [.11,.29,.01,.12,.092,[[-.42,.32,-.33],[.36,.32,-.36],[.08,.29,.41]]],
    [-.085,.26,.04,.095,.062,[[-.24,.29,.08],[.23,.23,.05]]]
  ];
  for(const [dx,dy,dz,w,r,branches] of trunkSegments){
    const end=joint.clone().add(v(dx,dy,dz));
    wood(joint,end,w,r,v(-.04,.018,.024));
    joint=end;
    for(const dir of branches)fork(joint,v(...dir),r*.67,lightMesh?3:4);
  }
}
