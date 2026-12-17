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
    const heading = element.querySelector(".education-index");
    let frame, last;
    function update() {
      frame = 0;
      const header = heading.getBoundingClientRect();
      const line = Math.max(window.innerHeight * .35, header.top + 24);
      const next = items.findIndex(item => item.getBoundingClientRect().top > line);
      const index = next === -1 ? items.length - 1 : Math.max(0, next - 1);
      if (index !== last) {
        last = index;
        setActive(index);
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function measure() {
      element.style.setProperty("--education-header", heading.offsetHeight + "px");
      schedule();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(heading);
    observer.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    measure();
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
            <div className="education-record">
              <span className="education-period">{item.current ? item.period.replace("-", "–") : item.status}</span>
              <h3>{item.institution}</h3>
              <p>{item.current ? personalData.degree : item.degree}</p>
              <p className="education-score">{item.cgpaLabel || item.scoreLabel} · {item.cgpa || item.score}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
