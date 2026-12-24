"use client";
// Generated from icons/motion/layers.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Layers as LayersStatic } from "@/registry/default/components/icons/layers";

export const Layers = /* @__PURE__ */ createAnimatedIcon(LayersStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.3, 0, 1.4],
        [0.44, 0, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.32, 0, -1.2],
        [0.56, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.34, 0, -2.6],
        [0.68, 0, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
  tone: [0],
});
export { Layers as LayersIcon };
