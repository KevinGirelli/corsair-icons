"use client";
// Generated from icons/motion/octagon-alert.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { OctagonAlert as OctagonAlertStatic } from "@/registry/default/components/icons/octagon-alert";

export const OctagonAlert = /* @__PURE__ */ createAnimatedIcon(OctagonAlertStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [15.3, 22],
      run: [
        [0],
        [0.16, -1.4],
        [0.36, 0.7, 0, 6],
        [0.48, 0.7, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [15.3, 22],
      run: [
        [0],
        [0.16, -1.4],
        [0.4, 2, 0, 7],
        [0.52, 1.4, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { OctagonAlert as OctagonAlertIcon };
