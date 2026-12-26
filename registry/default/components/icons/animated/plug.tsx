"use client";
// Generated from icons/motion/plug.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Plug as PlugStatic } from "@/registry/default/components/icons/plug";

export const Plug = /* @__PURE__ */ createAnimatedIcon(PlugStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3],
      origin: [12, 17],
      run: [
        [0],
        [0.16, 0, -2],
        [0.28, 0, -1.4],
        [0.42, 0, -2.6, 3],
        [0.5, 0, -2.6, -3],
        [0.62, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.16, 0, -0.8, 0, 1, 1.2],
        [0.28, 0, -0.55, 0, 1, 1.14],
        [0.42, 0, -1.15, 0, 1, 1.24],
        [0.5, 0, -1.15, 0, 1, 1.24],
        [0.62, 0, 0.4, 0, 1, 0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { Plug as PlugIcon };
