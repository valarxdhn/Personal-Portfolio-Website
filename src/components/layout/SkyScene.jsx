"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { prepareClouds } from "@/scene/prepareClouds";
import { createWorld } from "@/scene/world";

// A static layout dependency lets Next emit scene scripts in the initial HTML.
export default function SkyScene({ children }) {
  const pathname = usePathname();
  const tour = pathname === "/" ? "home" : pathname === "/projects" ? "projects" : null;
  const mount = useRef(null);
  const world = useRef(null);
  const active = Boolean(tour);

  useLayoutEffect(() => {
    if (!active) return;
    const controller = new AbortController();
    const { signal } = controller;
    const host = mount.current;
    const atlas = prepareClouds(signal);
    function start(still) {
      try {
        world.current = createWorld(host, signal, still, atlas, () => {
          world.current = null;
          start(true);
          const page = host.parentElement?.querySelector("[data-tour]");
          if (page) world.current?.setRoute(page);
        });
      } catch (error) {
        if (!still) return start(true);
        host.dataset.unavailable = "true";
        console.error("Island renderer unavailable", error);
      }
    }
    start(false);
    return () => {
      controller.abort();
      world.current = null;
    };
  }, [active]);

  useLayoutEffect(() => {
    if (!tour) return;
    const root = mount.current.parentElement;
    // The new route can stream in after the pathname changes. Keep the
    // previous frame intact until the new stop elements are in the DOM.
    function attach() {
      const page = root.querySelector(`[data-tour="${tour}"]`);
      if (!page?.querySelector("[data-stop]")) return false;
      world.current?.setRoute(page);
      return true;
    }
    if (attach()) return;
    const observer = new MutationObserver(() => {
      if (attach()) observer.disconnect();
    });
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [tour]);

  if (!active) return children;
  return (
    <div className={tour === "projects" ? "flight project-islands" : "flight"}>
      <div className="sky-scene" ref={mount} aria-hidden="true" />
      {children}
    </div>
  );
}
