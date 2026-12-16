import {
  AdditiveBlending, BufferGeometry, DoubleSide, Float32BufferAttribute,
  Mesh, PlaneGeometry, Points, ShaderMaterial
} from "three";
import { randomSource } from "./noise";

// Both effects use the hero's clock, which stops offscreen and for reduced motion.
export function addSpring(terrain,time,night,compact){
  const uniforms={time,night};
  const water=new Mesh(new PlaneGeometry(1,1,12,28),new ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,side:DoubleSide,
    vertexShader:`
      varying vec2 flow;
      void main(){
        flow=uv;
        float t=1.-uv.y, x=uv.x-.5;
        // Constant forward velocity, accelerating descent over the lip.
        vec3 p=vec3(1.04+x*(.34-.16*t+.09*t*t*t),.105-1.92*t*t,1.32+.79*t-.12*x*x);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      uniform float time,night;
      varying vec2 flow;
      void main(){
        float t=1.-flow.y, phase=t*19.-time*8.;
        float x=flow.x+.016*sin(phase+flow.x*7.)+.011*sin(phase*1.9);
        float thread=.5+.5*sin(38.*x+1.3*sin(phase*.53+7.*x)+.36*sin(81.*x));
        float froth=pow(thread,3.)*(.6+.4*sin(phase+43.*x));
        float lip=exp(-145.*(t-.3)*(t-.3));
        float edge=1.-smoothstep(.38,.5,abs(x-.5));
        float mist=1.-smoothstep(.52,1.,t+.09*sin(x*38.));
        vec3 water=mix(vec3(.29,.65,.71),vec3(.88,.99,1.),.18+.52*froth+.27*lip);
        water*=mix(vec3(1.),vec3(.32,.55,.76),night);
        gl_FragColor=vec4(water,edge*mist*(.52+.39*thread+.09*lip));
      }`
  }));
  terrain.add(water);

  const rand=randomSource(947), positions=[];
  for(let i=0;i<(compact?14:22);i++){
    const x=rand()*4.5-2.25;
    positions.push(x,.19+rand()**2*1.18+.09*x,.58+rand()*1.24);
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute("position",new Float32BufferAttribute(positions,3));
  const lights=new Points(geometry,new ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:AdditiveBlending,
    vertexShader:`
      uniform float time;
      varying float pulse;
      void main(){
        float seed=position.x*32.+position.z*21.;
        float t=time*(.52+.17*sin(seed))+seed;
        vec3 p=position+.13*vec3(sin(t),cos(1.6*t),sin(1.3*t));
        pulse=.12+.88*pow(.5+.5*sin(2.6*t),2.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=(9.+12.*pulse)*clamp(14./gl_Position.w,.65,1.15);
      }`,
    fragmentShader:`
      uniform float night;
      varying float pulse;
      void main(){
        float r=length(gl_PointCoord-.5);
        float glow=exp(-r*r*21.)*.28+1.-smoothstep(.024,.105,r);
        gl_FragColor=vec4(1.,.91,.43,glow*pulse*night*night);
      }`
  }));
  terrain.add(lights);
  return lights;
}
