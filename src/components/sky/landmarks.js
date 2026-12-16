import {BoxGeometry, CylinderGeometry, SphereGeometry, TorusGeometry, Color, BufferAttribute, Vector3, Mesh} from "three";
import {mergeGeometries} from "three/addons/utils/BufferGeometryUtils.js";

// Bake each miniature into one vertex-coloured batch, including its trim.
export function landmark(name,material,compact) {
  const pieces=[];
  const ink=0x203e50, cream=0xffedbf, copper=0xd3582f, sea=0x149ba7, gold=0xffbe45;
  function add(shape,x,y,z,c,angle=0,tilt=0,lamp=0){
    const g=shape.toNonIndexed();
    shape.dispose();
    g.deleteAttribute("uv");
    g.rotateZ(angle).rotateY(tilt).translate(x,y,z);
    const colors=new Float32Array(g.attributes.position.count*3);
    const tint=new Color(c);
    for(let i=0;i<colors.length;i+=3)tint.toArray(colors,i);
    g.setAttribute("color",new BufferAttribute(colors,3));
    // One scalar per vertex keeps windows in the existing merged draw.
    g.setAttribute("lamp",new BufferAttribute(new Float32Array(g.attributes.position.count).fill(lamp),1));
    pieces.push(g);
  }
  const box=(x,y,z,w,h,d,c,a,t,lamp)=>add(new BoxGeometry(w,h,d),x,y,z,c,a,t,lamp);
  const drum=(x,y,z,r,h,c,top=r,lamp)=>add(new CylinderGeometry(top,r,h,compact?12:24),x,y,z,c,0,0,lamp);
  const ball=(x,y,z,r,c)=>add(new SphereGeometry(r,compact?9:16,compact?6:10),x,y,z,c);
  function rod(a,b,r,c){
    const v=new Vector3(...b).sub(new Vector3(...a));
    const mid=a.map((x,i)=>(x+b[i])/2);
    const g=new CylinderGeometry(r,r,v.length(),8);

    add(g,...mid,c,-Math.atan2(Math.hypot(v.x,v.z),v.y),-Math.atan2(v.z,v.x));
  }
  function cabin(x,z,s){
    box(x,.44+s*.48,z,1.55*s,s,1.05*s,cream);
    for(const side of [-1,1]){
      box(x+side*.45*s,.44+1.26*s,z,1.13*s,.12*s,1.39*s,copper,-side*.56);
      for(let j=0;j<3;j++)box(x+side*(.25+j*.17)*s,.44+.55*s,z+.53*s,.13*s,.56*s,.035,ink,0,0,.92);
      box(x+side*.73*s,.44+.48*s,z+.62*s,.055*s,s,.055*s,ink);
    }
    box(x,.44+.38*s,z+.54*s,.32*s,.78*s,.05,0x785035);
    box(x+.52*s,.44+1.4*s,z-.24*s,.2*s,.86*s,.23*s,ink);
    box(x,.36,z,1.9*s,.18,1.6*s,0x976238,0,0,.055);
    for(let i=0;i<4;i++)box(x,.39-i*.07,z+(.84+i*.12)*s,.8*s,.09,.15,cream,0,0,.16-i*.035);
  }
  if(name==="education"||name==="campusloop"){
    cabin(-.66,0,1);
    if(name==="campusloop")cabin(.89,.23,.68);
    else {
      box(.9,.72,.77,1.12,.09,.6,0x74452b);
      for(const x of [.48,1.3])box(x,.48,.77,.08,.52,.42,ink);
      for(let i=0;i<5;i++)box(.64,.81+i*.073,.77,.39,.07,.32,[sea,cream,copper][i%3],0,i*.13);
      for(const d of [-1,1])box(1.15+d*.12,.81,.84,.25,.045,.35,cream,d*.26);
    }
  } else if(name==="projects"){
    // A trail of stone steps to a wayfinding post, in the same materials as the cabins.
    const wood=0x78472c;
    const x=-.36;
    for(let i=0;i<6;i++){
      const z=.24+i*.295;
      box(x+Math.sin(i*.9)*.17,.36-i*.018,z,.65,.115,.24,i%2?0xc9b698:cream,0,.1*Math.cos(i));
    }
    drum(x,.44,-.03,.33,.31,ink,.255);
    box(x,1.48,-.03,.19,2.24,.19,wood);
    drum(x,2.60,-.03,.195,.12,ink);
    ball(x,2.76,-.03,.145,gold);
    for(const [i,dir,color] of [[0,1,sea],[1,-1,copper],[2,1,ink]]){
      const y=2.28-i*.52;
      const w=i===2?1.32:1.66;
      const center=x+.19*dir;
      box(center,y,.12,w,.37,.14,color);
      // A short diamond tessellated into the end of the board forms its point.
      box(center+dir*w*.5,y,.12,.262,.262,.14,color,.785);
      for(const sign of [-1,1]){
        box(center+dir*(w*.5-.125),y+.047*sign,.197,.17,.04,.022,cream,-dir*sign*.63,0,.58);
      }
      for(const z of [-.068,.068])box(center-dir*.165,y+z,.20,w*.48,.035,.017,cream,0,0,.28);
      for(const d of [-1,1])ball(x,y+d*.132,.19,.027,gold);
    }
    for(const [a,b] of [[-1.32,.73],[.59,.95]]){
      drum(a,.53,b,.063,.57,wood);
      drum(a,.84,b,.152,.075,ink);
      drum(a,1.006,b,.104,.27,gold,.12,1);
      drum(a,1.20,b,.197,.16,ink,.038);
      for(const d of [-1,1])box(a+d*.101,1.006,b+.05,.021,.28,.021,ink);
    }
  } else if(name==="ecogene-watch"){
    drum(-.44,.38,.08,1.38,.16,0x156777);
    drum(-.44,.47,.08,1.32,.04,0x31ced6);
    for(let i=0;i<6;i++)box(-.45+i*.07,.487,-.72+i*.27,.73-i*.067,.008,.034,cream);
    for(let i=0;i<8;i++){
      const x=-.6+i*.075;
      const water=i%3?sea:0xa4f6ff;
      box(x,.473,1.59,.08,.042,.73,water);
      box(x,-.41,1.95,.077,1.82-i*.011,.08,water,-.035);
      ball(x,-1.55-(i%3)*.21,1.95,.05,water);
    }
    for(const x of [-1.22,.11]){
      drum(x,.59,.3,.19,.18,copper);
      drum(x,1,.3,.025,.86,ink);
      ball(x,1.46,.3,.087,gold);
      for(let j=1;j<=2;j++)add(new TorusGeometry(.21*j,.013,5,32).rotateX(1.57),x,.5,.3,cream);
    }
  } else if(name==="skillgraph"||name==="mithya-ai"){
    const points=name==="skillgraph"?[[0,2.75,0],[-1,1.79,.12],[1,1.79,.12],[-1.58,.82,.35],[-.52,.82,.35],[.52,.82,.35],[1.58,.82,.35]]:
      [[0,1.6,0],...Array.from({length:6},(_,i)=>[1.43*Math.cos(i*1.047),1.6+1.1*Math.sin(i*1.047),.45])];
    points.forEach((p,i)=>{
      if(i)rod(points[name==="skillgraph"?Math.floor((i-1)/2):0],p,.042,ink);
      ball(...p,i ? .19 : .29,i?(i%2?copper:sea):gold);
    });
  } else if(name==="skills"){
    for(let i=0;i<5;i++){
      const x=(i-2)*.65;
      for(let j=0;j<[2,4,6,3,5][i];j++)box(x,.49+j*.37,0,.56,.31,.85,[sea,ink,copper,cream][(j+i)%4],0,.13*j);
    }
  } else if(name==="research"){
    for(let i=0;i<3;i++)add(new TorusGeometry(1.08,.027,6,44).rotateX(Math.PI/2),-.48,.43+i*.09,0,copper);
    drum(-.48,.86,0,1,.98,cream);
    ball(-.48,1.34,0,1.01,sea);
    drum(-.48,1.37,0,1.06,.13,ink);
    for(let i=0;i<12;i++)box(-.48+.99*Math.cos(i*.524),.97,.99*Math.sin(i*.524),.17,.45,.08,ink,0,1.57-i*.524,.7);
    for(const [r,len,c] of [[.24,1.72,ink],[.19,1.84,gold]])rod([-.49,1.72,.2],[len-.55,2.69,.68],r,c);
    for(let i=0;i<3;i++)rod([1.35,.99,.47],[1.35+.45*Math.cos(i*2.094),.22,.47+.45*Math.sin(i*2.094)],.04,ink);
    rod([.91,1.17,.47],[1.85,.89,.47],.13,cream);
  } else if(name==="contact"){
    drum(-.36,1.42,0,.58,2.38,cream,.34);
    drum(-.36,1.54,0,.48,.48,copper,.43);
    drum(-.36,2.63,0,.63,.14,ink);
    drum(-.36,2.94,0,.37,.5,gold,.37,1);
    drum(-.36,3.36,0,.57,.39,copper,.03);
    for(let i=0;i<8;i++)drum(-.36+.38*Math.cos(i*.785),2.94,.38*Math.sin(i*.785),.03,.55,ink);
    for(let i=0;i<3;i++)box(-.36,.72+i*.65,.55-i*.065,.17,.3,.055,ink,0,0,.74);
  } else if(name==="sustainable-bharat"){
    for(const x of [-1,.65]){
      drum(x,1.29,0,.11,2,cream,.05);
      for(let j=0;j<3;j++){
        const a=j*2.094+x;
        box(x+.45*Math.cos(a),2.3+.45*Math.sin(a),.1,.87,.1,.06,cream,a);
      }
      ball(x,2.3,.12,.14,copper);
    }
  } else {
    box(0,.53,0,4,.18,.84,ink);
    for(let i=-2;i<=2;i++)box(i*.82,.25,0,.18,.51,.55,cream);
    const train=name==="dynamic-train-eta";
    for(const x of train?[-1.18,0,1.18]:[0]){
      const w=train?1.12:2.4;
      box(x,1.12,0,w,.8,.69,train?sea:copper);
      box(x,1.54,0,w,.09,.71,cream);
      for(let j=0;j<4;j++)box(x+(j-1.5)*w/4,1.25,.35,w*.19,.29,.04,ink,0,0,.73);
      for(const d of [-1,1])ball(x+d*w*.32,.75,.28,.16,ink);
    }
  }
  const mesh=new Mesh(mergeGeometries(pieces),material);
  for(const piece of pieces)piece.dispose();
  mesh.castShadow=mesh.receiveShadow=true;
  return mesh;
}
