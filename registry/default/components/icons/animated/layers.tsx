"use client";
// Generated from icons/motion/layers.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Layers as LayersStatic } from "@/registry/default/components/icons/layers";

export const Layers = /* @__PURE__ */ createAnimatedIcon(LayersStatic, {
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.45, 0, -1.5],
        [1],
      ],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.45, 0, 1.5],
        [1],
      ],
    },
  ],
  tone: [0],
});
export { Layers as LayersIcon };
