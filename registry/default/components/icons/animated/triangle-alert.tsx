"use client";
// Generated from icons/motion/triangle-alert.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TriangleAlert as TriangleAlertStatic } from "@/registry/default/components/icons/triangle-alert";

export const TriangleAlert = /* @__PURE__ */ createAnimatedIcon(TriangleAlertStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      origin: [12, 21],
      run: [
        [0],
        [0.18, 0, -2.2, -7],
        [0.36, 0, 0.4, 5],
        [0.54, 0, 0, -3.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 17],
      run: [
        [0],
        [0.06],
        [0.2292, 0, -0.4],
        [0.4172, 0, 1.2, 0, 1.06, 0.86],
        [0.5864, 0, -1, 0, 0.97, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
  still: ["filled"],
});
export { TriangleAlert as TriangleAlertIcon };
