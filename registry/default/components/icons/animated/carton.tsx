"use client";
// Generated from icons/motion/carton.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Carton as CartonStatic } from "@/registry/default/components/icons/carton";

export const Carton = /* @__PURE__ */ createAnimatedIcon(CartonStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.95, 1.02],
        [0.24, 0, 0, 0, 1.01, 0.99],
        [0.36, 0, 0, 0, 0.91, 1.03],
        [0.48, 0, 0, 0, 1.02, 0.97],
        [0.6, 0, 0, 0, 1.06, 0.88],
        [0.75, 0, 0, 0, 0.95, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.24, 0, 0, -1.5],
        [0.36, 0, 0, 1.5],
        [0.48, 0, 0, -2],
        [0.6, 0, 0, 1],
        [0.75, 0, 0, -6.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Carton as CartonIcon };
