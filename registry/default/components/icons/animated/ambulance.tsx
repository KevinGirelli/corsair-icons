"use client";
// Generated from icons/motion/ambulance.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ambulance as AmbulanceStatic } from "@/registry/default/components/icons/ambulance";

export const Ambulance = /* @__PURE__ */ createAnimatedIcon(AmbulanceStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 20],
      run: [
        [0],
        [0.09, 1.3, 0, -1],
        [0.17, 0.4, 0, 2],
        [0.29, 1.8, 0, -1],
        [0.38, 0.7, 0, 3],
        [0.58, 2.4, 0, -4],
        [0.78, -0.7, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [0, 3],
      origin: [8, 10],
      run: [
        [0],
        [0.12, 0, 0, 8, 1.1],
        [0.24, 0, 0, -8, 0.92],
        [0.37, 0, 0, 8, 1.1],
        [0.5, 0, 0, -8, 0.92],
        [0.64, 0, 0, 8, 1.1],
        [0.81, 0, 0, 0, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { Ambulance as AmbulanceIcon };
