"use client";

import { useEffect, useRef } from "react";

// A (2,3) torus knot sampled in three dimensions and projected onto the SVG.
function project(i, spin, pitch) {
  const t = i * Math.PI / 72;
  const r = 116 + 48 * Math.cos(3*t);
  const x = r * Math.cos(2*t + spin);
  const y = r * Math.sin(2*t + spin);
  const z = 68 * Math.sin(3*t);
  const depth = y * Math.sin(pitch) + z * Math.cos(pitch);
  const scale = 570 / (570 - depth);
  return [220 + x*scale, 220 + (y*Math.cos(pitch)-z*Math.sin(pitch))*scale, scale];
}

function ring(i, spin, pitch) {
  const [x,y,s] = project(i,spin,pitch);
  const [u,v] = project(i+0.2,spin,pitch);
  const angle = Math.atan2(v-y,u-x)*180/Math.PI;
  return "translate("+x.toFixed(2)+" "+y.toFixed(2)+") rotate("+angle.toFixed(2)+") scale("+s.toFixed(3)+")";
}

export default function HeroCard() {
  const scene = useRef(null);
  useEffect(() => {
    const svg = scene.current;
    const media = matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 800px) and (pointer: fine)");
    const loops = svg.querySelectorAll("ellipse");
    let visible = false, frame, last = 0, x = 0, y = 0, dx = 0, dy = 0;
    function draw(time) {
      frame = requestAnimationFrame(draw);
      if (time-last < 50) return;
      last = time;
      x += (dx-x)*.1;
      y += (dy-y)*.1;
      const spin = .3 + .11*Math.sin(time/7200) + x*.28;
      const pitch = .62 + .06*Math.sin(time/5300) + y*.24;
      loops.forEach((el,i) => el.setAttribute("transform",ring(i,spin,pitch)));
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && media.matches && !document.hidden) frame=requestAnimationFrame(draw);
    }
    function move(e) {
      const rect = svg.getBoundingClientRect();
      dx = (e.clientX-rect.left)/rect.width-.5;
      dy = (e.clientY-rect.top)/rect.height-.5;
    }
    function reset() { dx=dy=0; }
    const observer = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});
    observer.observe(svg);
    media.addEventListener("change",sync);
    document.addEventListener("visibilitychange",sync);
    svg.addEventListener("pointermove",move);
    svg.addEventListener("pointerleave",reset);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      media.removeEventListener("change",sync);
      document.removeEventListener("visibilitychange",sync);
      svg.removeEventListener("pointermove",move);
      svg.removeEventListener("pointerleave",reset);
    };
  },[]);
  return <figure className="knot">
    <svg ref={scene} viewBox="0 0 440 440" aria-hidden="true" fill="none">
      <circle cx="220" cy="220" r="205" stroke="var(--guide)" strokeDasharray="1 6"/>
      <path d="M5 220h45m340 0h45M220 5v45m0 340v45" stroke="var(--guide)"/>
      <g fill="var(--copper)">
        <circle cx="220" cy="15" r="3"/><circle cx="425" cy="220" r="2.5"/>
      </g>
      {Array.from({length:144},(_,i)=>
        <ellipse key={i} rx="11" ry="28" transform={ring(i,.3,.62)}
          stroke={i >= 54 && i < 78 ? "var(--copper)" : i < 105 ? "var(--accent)" : "var(--aqua-light)"}
          strokeWidth={i%12===0?1.65:1} opacity={i % 12 === 0 ? 0.95 : 0.64}/>)}
    </svg>
    <figcaption><span>Fig. 01</span> Trefoil knot · 144 cross sections</figcaption>
  </figure>;
}
