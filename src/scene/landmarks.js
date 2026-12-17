import { Vector3 } from "three";

const v=(x,y,z)=>new Vector3(x,y,z);
const tau=2*Math.PI;
const bark=0x63462f, slate=0x33444a, limestone=0xe1d2ae, tile=0x9e472c;
const brass=0xba8345, glass=0x355964, cedar=0x835937;

// Everything, including the night lights, is baked into the island's vertex
// buffers. All heights are world units measured from the local meadow.
export function landscape(name,{random,triangle,limb,ground,stone,meadow,compact,lightMesh}){
  const rand=()=>random()*2-1;
  const n=(desktop,mobile,still)=>lightMesh?still:compact?mobile:desktop;
  const at=(x,z,dy=0)=>v(x,ground(x,z)+dy,z);
  function quad(a,b,c,d,color,light=1,lamp=0){
    triangle(a,b,c,color,light,lamp);
    triangle(a,c,d,color,light,lamp);
  }
  function box(x,y,z,w,h,d,color,angle=0,lamp=0){
    const cos=Math.cos(angle),sin=Math.sin(angle);
    function point(i,j,k){
      return v(x+(w*i*cos-h*j*sin)/2,y+(h*j*cos+w*i*sin)/2,z+d*k/2);
    }
    const face=k=>[point(-1,-1,k),point(1,-1,k),point(1,1,k),point(-1,1,k)];
    const a=face(-1),b=face(1);
    quad(...b,color,1,lamp);
    quad(a[3],a[2],a[1],a[0],color,.85,lamp);
    for(let i=0;i<4;i++){
      const j=(i+1)%4;
      quad(a[i],a[j],b[j],b[i],color,1,lamp);
    }
  }
  // Surface of revolution for stone towers, roofs and lantern galleries.
  function turn(x,z,profile,color,lamp=0,steps=n(28,20,12)){
    let lower;
    for(const [y,r] of profile){
      const ring=Array.from({length:steps},(_,i)=>v(x+r*Math.cos(tau*i/steps),y,z+r*Math.sin(tau*i/steps)));
      if(lower)for(let i=0;i<steps;i++){
        const j=(i+1)%steps;
        quad(lower[i],ring[i],ring[j],lower[j],color,1,lamp);
      }
      lower=ring;
    }
  }
  function trail(x0,z0,x1,z1,count,width=.23){
    for(let j=0;j<count;j++){
      const t=j/(count-1);
      const x=x0+(x1-x0)*t+.13*Math.sin(5*t),z=z0+(z1-z0)*t;
      stone(at(x,z,.064),width*(1+.21*rand()),.15,.143,false);
    }
  }
  // A scatter of leaf sprays with darker undersides, rather than solid crowns.
  function spray(p,w,h,d,tone,density){
    for(let j=0;j<density;j++){
      const a=tau*random(),r=Math.sqrt(random()),k=rand()*Math.sqrt(1-r*r);
      const x=p.x+w*r*Math.cos(a),y=p.y+k*h,z=p.z+d*r*Math.sin(a);
      const l=w*(lightMesh?.39:compact?.29:.235)*(.63+random());
      triangle(v(x-l,y+l*rand(),z),v(x+l,y+.38*l,z-l*.54),v(x+l*rand(),y+l*rand(),z+l),tone,.78+.36*k+.45*random());
    }
  }
  function grove(x,z,h,palette=[0x446b35,0x648640,0x92a748]){
    const base=at(x,z,-.08),fork=base.clone().add(v(h*.058,h*.42,0));
    limb(base,fork,h*.064,h*.042,bark);
    for(let i=0;i<9;i++){
      const a=i*2.4,r=h*(.34-.03*i);
      const bend=fork.clone().add(v(.6*r*Math.cos(a),h*(.046+.021*i),.6*r*Math.sin(a)));
      const end=fork.clone().add(v(r*Math.cos(a),h*(.18+.044*i),r*Math.sin(a)));
      limb(fork,bend,h*.026,h*.016,bark);
      limb(bend,end,h*.017,h*.006,bark);
      spray(end,.23*h,.18*h,.22*h,palette[Math.floor(i/3)],n(138,85,42));
    }
  }
  function pine(x,z,h){
    const p=at(x,z,-.1);
    limb(p,at(x,z,h*.91),.046*h,.009,bark);
    const layers=n(12,9,7),arms=n(13,10,7);
    const tone=random()<.5?0x355e45:0x264e40;
    for(let j=0;j<layers;j++){
      const t=j/layers,y=p.y+h*(.24+t*.74);
      for(let k=0;k<arms;k++){
        const a=tau*k/arms+j*1.73,r=h*(.24-.205*t)*(.72+random()*.39);
        const tip=v(x+r*Math.cos(a),y-h*(.04+.07*random()),z+r*Math.sin(a));
        const center=v(x,y+h*.105,z);
        for(const side of [-1,1]){
          const b=v(x+.75*r*Math.cos(a+side*.52),y-.056*h,z+.75*r*Math.sin(a+side*.52));
          triangle(center,tip,b,tone,.7+random()*.38+t*.42);
        }
      }
    }
  }
  function palm(x,z,h,lean){
    const root=at(x,z,-.06);
    let p=root;
    const trunk=[root];
    for(let i=1;i<=9;i++){
      const t=i/9;
      const q=v(x+lean*t*t,root.y+t*h,z+.09*Math.sin(t*3));
      limb(p,q,.082-.035*t,.079-.035*t,i%2?0x897253:0x69573f);
      p=q;
      trunk.push(q);
    }
    for(let i=0;i<14;i++){
      const a=i*2.4,l=h*(.37+random()*.25),rise=.2+random()*.33;
      const point=t=>v(p.x+Math.cos(a)*l*t,p.y+l*t*(rise*3-1.37*t),p.z+Math.sin(a)*l*t);
      const count=n(17,13,8);
      for(let j=0;j<count;j++){
        const t=j/count,b=point(t),c=point((j+1.16)/count);
        const w=(.03+.16*Math.sin(t*3))*l;
        for(const side of [-1,1]){
          const tip=point(t+.125);
          tip.x+=side*w*Math.sin(a);tip.z-=side*w*Math.cos(a);tip.y-=w*.86;
          triangle(b,c,tip,i%3?0x527b36:0x849638,.84+.37*random());
        }
      }
    }
    return trunk;
  }
  function cottage(x,z,s,roof=tile){
    const y=.41;
    box(x,y-.28,z,1.73*s,.61,1.27*s,0x726759);
    box(x,y+.45*s,z,1.55*s,.91*s,1.06*s,limestone);
    for(const side of [-1,1]){
      const front=z+.532*s*side;
      triangle(v(x-.78*s,y+.9*s,front),v(x+.78*s,y+.9*s,front),v(x,y+1.47*s,front),limestone);
      box(x+.445*s*side,y+1.16*s,z,1.15*s,.09*s,1.42*s,roof,-side*.6);
      for(let i=0;i<7;i++){
        box(x+.445*s*side,y+1.205*s,z+(i-3)*.215*s,1.15*s,.027*s,.032*s,roof,-side*.6);
      }
      const wx=x+.49*s*side;
      box(wx,y+.47*s,z+.54*s,.32*s,.45*s,.05,slate);
      box(wx,y+.47*s,z+.574*s,.25*s,.36*s,.02,glass,0,.85);
      box(wx,y+.47*s,z+.594*s,.026*s,.41*s,.02,bark);
      box(wx,y+.47*s,z+.594*s,.29*s,.026*s,.02,bark);
      box(x+.73*s*side,y+.45*s,z+.55*s,.065*s,.92*s,.08*s,bark);
    }
    box(x,y+.35*s,z+.55*s,.31*s,.71*s,.055,bark);
    box(x,y+.82*s,z+.61*s,.52*s,.06*s,.27*s,roof);
    box(x+.49*s,y+1.22*s,z-.27*s,.2*s,.67*s,.24*s,0x746051);
    box(x+.49*s,y+1.57*s,z-.27*s,.25*s,.09*s,.29*s,slate);
  }
  function lantern(x,z,height){
    const base=ground(x,z),y=base+height;
    limb(at(x,z),v(x,y,z),.045,.035,bark);
    turn(x,z,[[y,.13],[y+.035,.13],[y+.035,0]],slate);
    turn(x,z,[[y,.075],[y+.21,.083]],0xffce72,1.2,8);
    turn(x,z,[[y+.21,.15],[y+.32,.024]],slate);
  }
  function water(x,z,w,d,y){
    // The bed rises to the waterline on both sides, with a notch for the falls.
    const falls=name==="ecogene-watch";
    for(let j=0;j<46;j++){
      const a=tau*j/46,bx=x+w*Math.cos(a),bz=z+d*Math.sin(a);
      if(falls&&bz>.48&&bx>-.99&&bx<.04)continue;
      const top=y+.035+random()*.095;
      const height=Math.max(.25,top-ground(bx,bz)+.16);
      stone(v(bx,top-.37*height,bz),.14+.1*random(),height,.19,true);
      if(j%3===0)spray(v(bx,top,bz),.14,.085,.12,0x688335,n(24,14,6));
    }
    const count=n(42,32,22);
    for(let i=0;i<count;i++){
      const t=i/count*2-1,u=(i+1)/count*2-1;
      const edge=(q,side)=>v(x+w*q,y,z+d*Math.sqrt(Math.max(0,1-q*q))*side);
      quad(edge(t,-1),edge(t,1),edge(u,1),edge(u,-1),0x368e8b,.91+.21*random());
    }
    for(let i=0;i<19;i++){
      const a=random()*tau,r=.82*random(),dx=x+r*w*Math.cos(a),dz=z+r*d*Math.sin(a);
      triangle(v(dx-.11,y+.008,dz),v(dx+.09,y+.008,dz),v(dx+.08,y+.008,dz+.025),0xbbe2d9);
    }
  }

  if(name==="about"){
    // A coastal resting place between two wind-bent palms.
    const left=palm(-1.4,-.12,2.03,.53)[5];
    const right=palm(1.06,-.54,1.7,.36)[6];
    palm(1.48,-.32,1.13,.48);
    const sling=(t,side)=>left.clone().lerp(right,t).add(v(0,-.63*Math.sin(Math.PI*t),side*.29*Math.sin(Math.PI*t)));
    for(let j=0;j<24;j++){
      const a=j/24,b=(j+1)/24;
      quad(sling(a,-1),sling(a,1),sling(b,1),sling(b,-1),j%6?0xf0d4a4:0xb76739);
      for(const side of [-1,1])limb(sling(a,side),sling(b,side),.013,.013,cedar);
    }
    for(let i=0;i<12;i++)stone(at(.7+rand()*.62,.76+rand()*.32),.22,.3,.18,true);
  }else if(name==="projects"){
    pine(-1.36,-.52,2.25);pine(-1.83,-.1,1.15);pine(.98,-.68,1.67);pine(1.54,-.28,1.06);
    trail(-.12,.3,-.82,1.47,8,.31);
    const x=-.15;
    box(x,1.16,.14,.15,2.2,.16,bark);
    for(const [j,side] of [1,-1,1].entries()){
      const y=1.98-j*.39,left=x+side*.18,end=left+side*.73;
      box(left,y,.27,1.46,.28,.115,j===1?0x744629:0xa37445);
      triangle(v(end,y-.14,.329),v(end,y+.14,.329),v(end+side*.21,y,.329),j===1?0x744629:0xa37445);
      for(let i=0;i<6;i++)box(left+rand()*.25,y+rand()*.106,.331,.27+random()*.39,.009,.005,bark);
      box(x,y,.34,.04,.04,.02,slate);
    }
    lantern(.57,.71,.56);
  }else if(name==="skills"){
    // Sharp snow lines track individual ridges rather than horizontal bands.
    function summit(x,z,h,w,lean){
      const count=n(28,21,14),ridge=Array.from({length:count},()=>.77+random()*.45);
      let lower;
      for(let j=0;j<=9;j++){
        const t=j/9;
        const next=ridge.map((r,i)=>{
          const a=i*tau/count;
          const shoulder=1+.14*Math.sin(t*11+3*a)+.09*Math.cos(7*a-3*t);
          const span=r*w*(1-t)**.79*shoulder*(1+.17*rand());
          return v(x+Math.cos(a)*span+lean*t+.13*Math.sin(8*t),.03+t*h+rand()*.18*(1-t),z+.73*Math.sin(a)*span+.18*Math.cos(t*7));
        });
        if(lower)for(let k=0;k<count;k++){
          const l=(k+1)%count;
          const snow=t>.71+.16*Math.sin(5*k)+.08*rand();
          quad(lower[k],next[k],next[l],lower[l],snow?0xe1ebea:t>.41?0x6f7878:0x455549,.8+.36*random());
        }
        lower=next;
      }
    }
    summit(-.53,-.43,2.74,1.38,.27);summit(.82,-.23,1.95,1.09,.38);summit(-1.27,-.14,1.82,.75,-.23);
    for(let i=0;i<14;i++)pine(-1.84+i*.27,.56+.29*rand(),.45+random()*.75);
  }else if(name==="research"){
    // Patinated dome, open telescope slit and a stone observation terrace.
    const x=-.41,z=-.09;
    pine(1.41,-.54,1.78);pine(1.79,-.14,1.05);
    turn(x,z,[[-.05,1.14],[.48,1.14],[.48,0]],0x867c69);
    turn(x,z,[[.48,.93],[1.32,.93],[1.32,0]],limestone);
    turn(x,z,[[1.27,1.02],[1.39,1.02],[1.39,0]],slate);
    /** @type {[number, number][]} */
    const dome=Array.from({length:13},(_,i)=>[1.38+.91*Math.sin(tau*i/48),.94*Math.cos(tau*i/48)]);
    turn(x,z,dome,0x507c79);
    for(let i=0;i<16;i++){
      const a=tau*i/16;
      for(let j=1;j<dome.length;j++){
        const p=([y,r])=>v(x+r*Math.cos(a),y,z+r*Math.sin(a));
        limb(p(dome[j-1]),p(dome[j]),.012,.012,slate);
      }
    }
    for(let i=-3;i<=3;i++){
      const u=i*.24;
      box(x+u,.91,z+Math.sqrt(.93**2-u*u),.128,.4,.075,glass,0,.59);
    }
    const start=v(x+.39,1.77,z+.29),tip=v(1.08,2.67,.66);
    limb(start,tip,.217,.153,slate);
    limb(tip.clone().lerp(start,.14),tip,.196,.189,brass);
    limb(tip,tip.clone().lerp(start,-.04),.137,.137,glass);
    trail(.59,.19,1.25,1.23,7);
  }else if(name==="education"){
    // Hilltop schoolhouse and a bell cupola.
    cottage(-.28,0,1.18,0x8a4634);
    box(-.28,2.22,0,.43,.78,.45,limestone);
    box(-.28,2.36,.23,.24,.29,.03,slate);
    turn(-.28,.256,[[2.24,.092],[2.39,.047]],brass,.23);
    turn(-.28,0,[[2.57,.43],[3.01,.01]],slate,0,4);
    grove(1.25,-.16,1.62,[0x895028,0xb67630,0xd4a13b]);
    pine(-1.58,-.4,2.12);
    trail(-.26,.7,-.58,1.54,6,.26);
    lantern(.48,1.05,.38);
  }else if(name==="achievements"){
    // A brass cup on a stepped stone plinth.
    const gold=0xe4ac48;
    box(0,.17,0,1.55,.46,1.3,slate);
    box(0,.49,0,1.32,.2,1.1,limestone);
    box(0,.23,.66,.64,.18,.03,brass);
    turn(0,0,[[.59,.48],[.69,.48],[.78,.2],[1.14,.12],[1.32,.36],[1.64,.65],[2.32,.78],[2.38,.81],[2.43,.8],[2.43,.7],[2.2,.67],[1.62,0]],gold,.15);
    for(const side of [-1,1]){
      const handle=t=>v(side*(.48+.11*Math.cos(t)+.68*Math.sin(t)),1.83+.4*Math.cos(t),0);
      for(let j=0;j<16;j++)limb(handle(j*Math.PI/16),handle((j+1)*Math.PI/16),.065,.065,brass);
    }
    pine(-1.55,-.67,1.72);
    pine(1.53,-.45,1.35);
    trail(0,.75,-.44,1.54,5);
    lantern(.86,.95,.4);
  }else if(name==="contact"){
    const x=-.35;
    turn(x,0,[[-.14,.74],[.52,.67],[.52,0]],0x837a6e);
    turn(x,0,[[.52,.54],[2.19,.33]],0xede1c4);
    turn(x,0,[[1.36,.447],[1.67,.406]],0xa44231);
    turn(x,0,[[2.12,.39],[2.23,.58],[2.31,.58],[2.31,0]],slate);
    turn(x,0,[[2.31,.31],[2.77,.31]],0xffce79,1.45);
    turn(x,0,[[2.77,.46],[3.02,.07],[3.09,0]],0x92442d);
    for(let i=0;i<16;i++){
      const a=i*tau/16,b=(i+1)*tau/16;
      const rail=(t,y,r)=>v(x+r*Math.cos(t),y,r*Math.sin(t));
      limb(rail(a,2.28,.545),rail(a,2.51,.545),.012,.012,slate);
      limb(rail(a,2.51,.545),rail(b,2.51,.545),.015,.015,slate);
      if(i%2===0)limb(rail(a,2.3,.319),rail(a,2.78,.319),.023,.023,slate);
    }
    box(x,.79,.516,.21,.55,.05,bark);
    for(const y of [1.19,1.91])box(x,y,.61-y*.12,.12,.21,.055,glass,0,.84);
    cottage(.87,-.29,.59);
    trail(x,.58,-.9,1.46,8);
    for(let i=0;i<8;i++)stone(at(1.36+.4*rand(),.66+.39*rand()),.31,.5,.31,false);
  }else if(name==="ecogene-watch"){
    // A natural spring, with narrow ribbons breaking up at the lip.
    for(let i=0;i<13;i++){
      const a=i*Math.PI/12;
      const x=1.51*Math.cos(a),z=-.98*Math.sin(a);
      stone(at(x,z,.16),.42,.56+.47*random(),.41,true);
    }
    pine(-1.55,-.48,2.09);pine(-.94,-.72,1.37);
    grove(1.34,-.5,1.96);
    water(-.1,.13,1.31,.94,.46);
    for(let i=0;i<8;i++){
      for(const x of [-.92,.01])stone(v(x,.28,.84+.096*i),.13,.47,.165,true);
    }
    for(let i=0;i<28;i++){
      const u=i/28,x=-.87+.82*u;
      const color=i%6===0?0xc5edeb:i%4===0?0x94dbd4:0x56b9bc;
      const lip=meadow(Math.acos(x/2.57),1.02).z+.08;
      const end=1.67+random()*.92;
      const point=(t,offset)=>v(x+offset+.14*t+.034*Math.sin(i+t*8),.458-end*t*t,lip+.62*t);
      quad(v(x,.462,.64),v(x+.055,.462,.64),point(0,.06),point(0,0),color);
      for(let j=0;j<8;j++){
        const t=j/8,b=(j+1)/8;
        quad(point(t,0),point(t,.063*(1-t**4)),point(b,.063*(1-b**4)),point(b,0),color,1.09,.12);
        if(j>5){
          const p=point(b,rand()*.09);
          triangle(p,p.clone().add(v(.014,.03,.01)),p.clone().add(v(.008,-.08,0)),0xc1e9eb);
        }
      }
    }
  }else if(name==="skillgraph"){
    grove(-1.14,-.38,2.13,[0x873823,0xbc5025,0xdf8535]);
    pine(1.44,-.54,1.79);pine(1.88,-.23,1.04);
    water(.1,.34,.79,1.18,.43);
    const arch=t=>.41+.52*Math.sin(Math.PI*t);
    for(let i=0;i<22;i++){
      const t=i/22,x=-1.43+t*2.86;
      const slope=Math.atan(1.63*Math.cos(t*Math.PI)/2.86);
      box(x,arch(t),.51,.141,.11,.73,i%3?cedar:bark,slope);
      for(const z of [.18,.84]){
        if(i%3===0)box(x,arch(t)+.225,z,.055,.47,.055,bark);
        box(x,arch(t)+.445,z,.163,.049,.065,0x90442d,slope);
      }
    }
    for(const x of [-1.33,1.26])stone(at(x,.52,.09),.49,.56,.48,true);
    lantern(1.73,.43,.46);
  }else if(name==="sustainable-bharat"){
    // Winding crop rows descend from an old stone windmill.
    const x=.62;
    turn(x,-.37,[[-.04,.54],[1.78,.33]],limestone);
    turn(x,-.37,[[1.77,.5],[2.16,.02]],0x783e2a);
    box(x,.67,.126,.22,.5,.08,bark);
    for(let j=0;j<4;j++){
      const a=.64+j*Math.PI/2;
      const blade=(r,s,w,h,c)=>box(x+r*Math.cos(a)-s*Math.sin(a),1.75+r*Math.sin(a)+s*Math.cos(a),.23,w,h,.041,c,a);
      blade(.6,0,1.21,.057,bark);
      blade(.777,.119,.812,.192,0xe4cca2);
      for(let k=0;k<5;k++)blade(.395+.18*k,.119,.02,.224,cedar);
    }
    box(x,1.75,.26,.17,.17,.09,slate,.64);
    for(let j=0;j<6;j++)for(let i=0;i<22;i++){
      const px=-1.83+.11*i,pz=.29+.164*j+.13*Math.sin(px*2);
      const p=at(px,pz,.12);
      spray(p,.096,.115,.087,j%2?0xa3ae41:0x709031,n(16,10,6));
    }
    pine(-1.66,-.39,1.38);pine(-1.24,-.51,1.1);
  }else if(name==="mithya-ai"){
    // A sandstone window carved through the ridge, edged with cypress.
    const edges=n(19,15,12);
    let last;
    for(let j=0;j<=26;j++){
      const t=j*Math.PI/26;
      const cx=-.21+1.32*Math.cos(t)+.27*Math.sin(t),cy=.02+1.96*Math.sin(t);
      const w=.32+.36*Math.abs(Math.cos(t))**4+.082*rand();
      const ring=Array.from({length:edges},(_,i)=>{
        const a=tau*i/edges,r=w*(1+.18*rand());
        return v(cx+Math.cos(t)*Math.cos(a)*r,cy+Math.sin(t)*Math.cos(a)*r,-.24+.13*Math.cos(3*t)+Math.sin(a)*r);
      });
      if(last)for(let i=0;i<edges;i++){
        const k=(i+1)%edges;
        quad(last[i],ring[i],ring[k],last[k],i%4?0xad7149:0xbc8156,.72+.32*random());
      }
      last=ring;
    }
    for(const [x,z,h] of [[1.62,.12,2.11],[1.98,-.08,1.36],[-1.91,.02,1.1]]){
      limb(at(x,z),at(x,z,h),.049,.012,bark);
      for(let i=0;i<9;i++)spray(at(x,z,h*(.21+i*.095)),.19-i*.014,.26,.17,0x395b36,n(74,42,21));
    }
    trail(-.19,-.31,.26,1.5,12,.25);
    for(let j=0;j<21;j++)spray(at(-1.25+rand()*.63,.81+rand()*.29,.15),.185,.17,.16,j%3?0x76618e:0x9985af,n(35,22,9));
  }else if(name==="campusloop"){
    cottage(-.97,-.36,.83);cottage(.95,-.5,.72,0x735441);
    grove(.08,.08,2.47,[0x574679,0x8461a0,0xb397c6]);
    for(let i=0;i<26;i++){
      const a=tau*i/26;
      stone(at(Math.cos(a)*1.49,.21+.96*Math.sin(a),.055),.19,.14,.162,false);
    }
    for(const x of [-1.13,1.06]){
      const y=ground(x,.85)+.28;
      box(x,y,.85,.66,.055,.24,cedar);
      for(const d of [-1,1])box(x+d*.26,y-.16,.85,.055,.32,.18,slate);
    }
    lantern(-1.68,.35,.8);lantern(1.65,.24,.83);
  }
}
