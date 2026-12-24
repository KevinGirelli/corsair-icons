"use client";
// Generated from icons/motion/eject.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Eject as EjectStatic } from "@/registry/default/components/icons/eject";

export const Eject = /* @__PURE__ */ createAnimatedIcon(EjectStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 14],
      run: [
        [0],
        [0.22, 0, 0.9, 0, 1.05, 0.88],
        [0.46, 0, -1.8, 0, 0.98, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.22, 0, 0, 0, 1.04, 0.86],
        [0.4, 0, -0.6, 0, 0.97, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Eject as EjectIcon };
