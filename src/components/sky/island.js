import { BufferGeometry, BufferAttribute, Vector3, Color, DoubleSide, Mesh, MeshLambertMaterial } from "three";

import { randomSource } from "./noise";
export { randomSource };

const V = (x,y,z) => new Vector3(x,y,z);
const tau = Math.PI * 2;

// Bake the strata, grass, branches and leaves into a single static mesh.
export function island(seed, compact, distant = false, tree = true, lightMesh = false, material = null, textured = !distant) {
  const random = randomSource(seed);
  const jitter = () => random() * 2 - 1;
  // Typed staging avoids growing several boxed number arrays per island.
  // Estimates match the seeded meshes. Allow new seeds to exceed the estimate.
  let capacity=3*(distant?2300:lightMesh?(tree?9800:6400):!tree?29200:compact?38200:57000);
  let positions=new Float32Array(capacity*3),colors=new Float32Array(capacity*3);
  let uvs=textured?new Float32Array(capacity*2):null;
  let countVertices=0;
  function grow(array){
    const result=new Float32Array(array.length*2);
    result.set(array);
    return result;
  }
  function vertex(p){
    const i=countVertices++;
    positions[3*i]=p.x; positions[3*i+1]=p.y; positions[3*i+2]=p.z;
    colors[3*i]=pigment.r; colors[3*i+1]=pigment.g; colors[3*i+2]=pigment.b;
    if(uvs){
      uvs[2*i]=p.x*.58+p.z*.31;
      uvs[2*i+1]=p.y*.62+p.z*.39;
    }
  }
  const pigment = new Color();
  function triangle(a,b,c,color,light = 1) {
    // Collapsed ring ends share a point. Skip their zero-area faces.
    if (a.equals(b) || b.equals(c) || a.equals(c)) return;
    pigment.setHex(color).multiplyScalar(light);
    if(countVertices+3>capacity){
      capacity*=2;
      positions=grow(positions);
      colors=grow(colors);
      if(uvs)uvs=grow(uvs);
    }
    vertex(a); vertex(b); vertex(c);
  }

  // A ring of fractured stone. The shared edges keep the central mass closed.
  function join(lower, upper, color, level) {
    for (let i=0; i<upper.length; i++) {
      const j=(i+1)%upper.length;
      const light=level*(.8+random()*.4);
      triangle(lower[i],upper[i],upper[j],color,light);
      triangle(lower[i],upper[j],lower[j],color,light*.93);
    }
  }
  function height(x,z) {
    return .16 + .085*x + .13*Math.sin(1.8*x+z) + .07*Math.cos(3*z-x) + .045*Math.sin(6*x-2*z);
  }
  function edge(t) {
    return 1 + .07*Math.sin(3*t) + .055*Math.cos(7*t) + .038*Math.sin(13*t);
  }
  const count=distant?16:lightMesh?28:64;
  const top=[];
  for (let i=0;i<count;i++) {
    const t=tau*i/count, r=edge(t);
    const x=2.48*Math.cos(t)*r, z=1.62*Math.sin(t)*r;
    top.push(V(x,height(x,z),z));
  }
  let prev=top;
  for(const [scale,y] of [[1,-.17],[.96,-.52],[.72,-1.03],[.5,-1.54],[.27,-2],[0,-2.5]]) {
    const ring=top.map(p=>V(p.x*scale-y*.11, y+p.y*scale+(scale?jitter()*.13:0),p.z*scale));
    join(ring,prev,scale===1?0x626039:0x817567,.62+scale*.32);
    prev=ring;
  }
  prev=top;
  const steps=distant?3:lightMesh?6:15;
  for(let i=steps-1;i>=0;i--) {
    const inner=top.map(p=>{
      const x=p.x*i/steps,z=p.z*i/steps;
      return V(x,height(x,z),z);
    });
    join(inner,prev,0x898344,.86);
    prev=inner;
  }

  function boulder(x,y,z,w,h,d) {
    const n=distant||lightMesh?5:7, tilt=jitter()*.24;
    const corners=Array.from({length:n},(_,i)=>{
      const t=tau*(i+random()*.33)/n, r=.7+random()*.45;
      return [Math.cos(t)*r,Math.sin(t)*r,jitter()*.09];
    });
    const color=[0x877b70,0x786f64,0x928579,0x696562,0x827e70][Math.floor(random()*5)];
    let last;
    for(const [f,k] of [[0,-.63],[.78,-.38],[1,.13],[.83,.42],[0,.49]]) {
      const ring=corners.map(([a,b,c])=>{
        const size=f*(1+jitter()*.12);
        return V(x+w*a*size+h*k*tilt,y+h*(k+c*f),z+d*b*size);
      });
      if(last) {
        const moss=k>.1 && y>-.54 && Math.sin(17*x+5*z)+Math.cos(6*z-x)>.76;
        join(last,ring,moss?0x777739:color,(.87+.48*k)*Math.max(.4,1+y*.24));
      }
      last=ring;
    }
  }
  for(let i=0;i<(distant?28:lightMesh?66:240);i++) {
    const t=random()*tau, depth=random(), radius=(1-.78*depth)*edge(t);
    const x=2.47*radius*Math.cos(t)+depth*.23,z=1.6*radius*Math.sin(t);
    const h=.35+random()*.9;
    boulder(x,height(x,z)-.51*h-depth*1.94,z,.12+random()*.33,h,.13+random()*.27);
  }
  if(!distant) {
    for(let i=0;i<(lightMesh?34:135);i++) {
      const t=random()*tau,r=Math.sqrt(random())*edge(t);
      const x=2.48*r*Math.cos(t),z=1.62*r*Math.sin(t);
      const s=.025+random()**3*.22;
      boulder(x,height(x,z)-.025,z,s,s*.86,s*.82);
    }
    // Grass in mixed clumps. Leave a windy patch of exposed stone on the left.
    for(let i=0;i<(lightMesh?410:compact?1900:5000);i++) {
      const t=random()*tau,r=Math.sqrt(random())*edge(t);
      const x=2.46*r*Math.cos(t),z=1.6*r*Math.sin(t),y=height(x,z);
      const warm=Math.sin(x*4+z*5)+Math.cos(z*7);
      const shade=(x>.45 && z<.55) ? .67 : 1;
      const color=warm>.7?0xc7a657:random()<.35?0x9b9e44:0x747c32;
      const h=(.045+random()*.14)*(1+.25*warm);
      for(let j=0;j<3;j++) {
        const a=x+j*.022;
        triangle(V(a-.016,y-.026,z),V(a+.017,y-.026,z+.01),V(a+.06+jitter()*.08,y+h*random()+.033,z+jitter()*.07),color,shade*(.8+random()*.7));
      }
    }
  }
  function limb(a,b,rad,end,color) {
    const axis=b.clone().sub(a).normalize();
    const side=V(0,0,1).cross(axis).normalize(),other=axis.clone().cross(side);
    const n=rad>.06?9:5;
    const ring=(p,r)=>Array.from({length:n},(_,i)=>p.clone()
      .addScaledVector(side,r*Math.cos(tau*i/n)).addScaledVector(other,r*Math.sin(tau*i/n)));
    join(ring(a,rad),ring(b,end),color,1);
  }
  if(!distant) {
    for(let i=0;i<(lightMesh?8:compact?30:58);i++) {
      const t=random()*tau,r=edge(t);
      let x=2.55*r*Math.cos(t),z=1.78*r*Math.sin(t);
      const length=5+Math.floor(random()**2*31);
      let a=V(x,height(x,z)+.04,z);
      for(let j=0;j<length;j++) {
        const b=a.clone().add(V(jitter()*.027,-.045,jitter()*.02));
        limb(a,b,.007,.005,0x66682c);
        const w=(1-j/length*.7)*.068;
        for(const sign of [-1,1])triangle(a,b.clone().add(V(sign*w,-w,w)),b.clone().add(V(sign*w*.85,.016,-w*.25)),random()<.6?0x64732e:0x97a343);
        a=b;
      }
    }
  }
  function crown(p) {
    const leaves=distant?35:lightMesh?40:compact?83:142;
    for(let i=0;i<leaves;i++) {
      const dx=jitter(),dy=jitter(),dz=jitter();
      if(dx*dx+dy*dy+dz*dz>1)continue;
      const a=p.clone().add(V(dx*.34,dy*.24,dz*.31));
      const l=(lightMesh ? .095 : compact||distant ? .072 : .052)*(.6+random());
      const color=dy>.55?0xb4b65d:random()<.45?0x758448:0x415833;
      triangle(a.clone().add(V(-l,0,-l*.4)),a.clone().add(V(l*.38,l*jitter(),l*.6)),a.clone().add(V(l,l*jitter(),-l*.35)),color,.87+dy*.45);
    }
  }
  function branch(p,v,r,depth) {
    const q=p.clone().add(v);
    limb(p,q,r,r*.67,0x56402b);
    if(depth<=1)crown(q);
    if(!depth)return;
    for(const sign of [-1,1]) {
      const angle=random()*tau;
      const next=v.clone().multiplyScalar(.59).add(V(sign*.1+Math.cos(angle)*.16,.035+jitter()*.11,Math.sin(angle)*.21));
      branch(q,next,r*.64,depth-1);
    }
  }
  if(tree){
  const base=V(.38,height(.38,-.19)-.07,-.19);
  if(!distant) {
    for(let i=0;i<10;i++){
      const x=.38+jitter()*.64,z=-.19+jitter()*.64;
      limb(base.clone().add(V(0,.24,0)),V(x,height(x,z),z),.09,.015,0x665038);
    }
  }
  let joint=base;
  for(const [x,y,z,r] of [[-.08,.32,.02,.16],[.17,.25,.01,.13],[.25,.2,-.07,.11]]) {
    const next=joint.clone().add(V(x,y,z));
    limb(joint,next,r,r*.86,0x59422c);
    joint=next;
  }
  for(const dir of [[-.52,.36,.12],[-.24,.41,-.34],[.16,.48,-.06],[.46,.41,.12],[.32,.28,-.39],[-.06,.33,.41]]) {
    branch(joint,V(...dir),.085,distant?2:lightMesh?3:4);
  }
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute("position",new BufferAttribute(positions.subarray(0,countVertices*3),3));
  geometry.setAttribute("color",new BufferAttribute(colors.subarray(0,countVertices*3),3));
  if(uvs)geometry.setAttribute("uv",new BufferAttribute(uvs.subarray(0,countVertices*2),2));
  geometry.computeVertexNormals();
  const mesh=new Mesh(geometry,material||new MeshLambertMaterial({vertexColors:true,side:DoubleSide}));
  mesh.castShadow=!distant;
  mesh.receiveShadow=!distant;
  return mesh;
}
