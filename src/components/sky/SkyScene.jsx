"use client";

import { prepareClouds } from "./prepareClouds";
import { useEffect, useRef } from "react";

// Start the scene chunk when this client module loads, before React effects.
const loadWorld = () => import("./world");
if (typeof window !== "undefined") loadWorld().catch(() => {});

export default function SkyScene() {
  const mount = useRef(null);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const host = mount.current;
    // The fixed sky is always in view. Start the lazy import at hydration.
    const atlas = prepareClouds(signal);
    loadWorld().then(async ({ createWorld }) => {
      if (signal.aborted) return;
      try {
        await createWorld(host, signal, false, atlas);
      } catch {
        if (!signal.aborted) await createWorld(host, signal, true);
      }
    }).catch(() => {
      // Text, navigation and the atmospheric CSS layer also work without JS graphics.
      if (!signal.aborted) host.dataset.unavailable = "true";
    });
    return () => controller.abort();
  }, []);
  return <div className="sky-scene" ref={mount} aria-hidden="true" />;
}
