"use client";

import { useEffect, useRef, useState } from "react";
import { educationData } from "@/data/education";
import { personalData } from "@/data/personal";

const stageLabels = ["B.E.", "PUC", "SSLC"];

export default function EducationTimeline() {
  const [active, setActive] = useState(0);
  const timeline = useRef(null);

  useEffect(() => {
    const element = timeline.current;
    const items = Array.from(element.querySelectorAll("li"));
    let frame, last, holdUntil = 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function update(now = performance.now()) {
      frame = 0;
      const positions = items.map(item => item.getBoundingClientRect().top);
      const header = parseFloat(getComputedStyle(element).getPropertyValue("--nav-height"));
      const line = header + (window.innerHeight - header) * .35;
      const next = positions.findIndex(top => top > line);
      let index = next === -1 ? items.length - 1 : Math.max(0, next - 1);
      // A long wheel step can cross both boundaries in one frame. Give
      // the intermediate label a paint in either direction while in view.
      const inView = positions[0] < window.innerHeight && items.at(-1).getBoundingClientRect().bottom > 0;
      if (inView && last !== undefined && index !== last && !reduced.matches) {
        if (now < holdUntil) return schedule();
        if (Math.abs(index - last) > 1) {
          index = last + Math.sign(index - last);
          holdUntil = now + 120;
          schedule();
        }
      }
      if (index !== last) {
        last = index;
        setActive(index);
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div className="education-timeline" ref={timeline}>
      <header className="education-index">
        <h2>Education</h2>
        <div className="education-stage" aria-hidden="true">
          <span>{stageLabels[active]}</span>
          <div className="chapter-index">
            <div className="chapter-rule"><i style={{width: `${(active + 1) / educationData.length * 100}%`}} /></div>
            <span className="chapter-count">{String(active + 1).padStart(2,"0")} / {String(educationData.length).padStart(2,"0")}</span>
          </div>
        </div>
      </header>
      <ol className="education-stops">
        {educationData.map((item, index) => (
          <li key={item.id} data-active={active === index ? "" : undefined}>
            <span className="education-period">{item.current ? item.period.replace("-", "–") : item.status}</span>
            <h3>{item.institution}</h3>
            <p>{item.current ? personalData.degree : item.degree}</p>
            <p className="education-score">{item.cgpaLabel || item.scoreLabel} · {item.cgpa || item.score}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
