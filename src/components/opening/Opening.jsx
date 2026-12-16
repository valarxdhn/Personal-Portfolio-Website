"use client";

import { createPortal } from "react-dom";
import { lazy, Suspense, useEffect, useRef, useSyncExternalStore } from "react";

const TextAnimationCollection = lazy(() => import("./TextAnimationCollection").catch(() => ({
  default: function Unavailable() { return null; },
})));

function readMode() {
  const root = document.documentElement;
  if (!root.hasAttribute("data-opening")) return null;
  return root.hasAttribute("data-night") ? "dark" : "light";
}

function finish() {
  document.documentElement.removeAttribute("data-opening");
}

function subscribe(notify) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, {
    attributes: true, attributeFilter: ["data-opening", "data-night"],
  });
  return () => observer.disconnect();
}

export default function Opening() {
  const mode = useSyncExternalStore(subscribe, readMode, () => null);
  const timer = useRef();

  useEffect(() => {
    if (!mode) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || location.hash || window.scrollY > 0 || document.hidden) {
      finish();
      return;
    }
    const events = ["keydown", "wheel", "touchstart", "hashchange", "pagehide", "focusin"];
    events.forEach(event => window.addEventListener(event, finish, { passive: true }));
    motion.addEventListener("change", finish);
    document.addEventListener("visibilitychange", finish);
    return () => {
      clearTimeout(timer.current);
      events.forEach(event => window.removeEventListener(event, finish));
      motion.removeEventListener("change", finish);
      document.removeEventListener("visibilitychange", finish);
    };
  }, [mode]);

  if (!mode) return null;
  return createPortal(
    <div className="portfolio-opening">
      <Suspense fallback={null}>
        <TextAnimationCollection variant="audio-wordmark" mode={mode}
          hue={0} saturation={1} brightness={1}
          onLoad={() => {
            clearTimeout(timer.current);
            timer.current = setTimeout(finish, 2200);
          }} />
      </Suspense>
      <button type="button" onClick={finish}>Skip intro</button>
    </div>, document.body
  );
}
