"use client";
// Generated from icons/motion/omega.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Omega as OmegaStatic } from "@/registry/default/components/icons/omega";

export const Omega = /* @__PURE__ */ createAnimatedIcon(OmegaStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.97, 1.07],
        [0.27, 0, 0, 0, 1.04, 0.88],
        [0.41, 0, 0, 0, 0.96, 1.09],
        [0.55, 0, 0, 0, 1.04, 0.87],
        [0.74, 0, 0, 4, 0.95, 1.1],
        [0.89, 0, 0, -1, 1.02, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Omega as OmegaIcon };
