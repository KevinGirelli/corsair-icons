"use client";
// Generated from icons/motion/philippine-peso.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PhilippinePeso as PhilippinePesoStatic } from "@/registry/default/components/icons/philippine-peso";

export const PhilippinePeso = /* @__PURE__ */ createAnimatedIcon(PhilippinePesoStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 7],
      run: [
        [0],
        [0.13, 1.1],
        [0.26, -0.4],
        [0.39, 1.3],
        [0.52, -1.2],
        [0.7, 1.5],
        [0.87, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 11],
      run: [
        [0],
        [0.13, -0.4],
        [0.26, 1.1],
        [0.39, -1.2],
        [0.52, 1.3],
        [0.7, -1.5],
        [0.87, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.97, 1.02],
        [0.26, 0, 0, 0, 1.02, 0.97],
        [0.39, 0, 0, -2, 0.95, 1.03],
        [0.52, 0, 0, 2, 1.03, 0.96],
        [0.7, 0, -1, -3],
        [0.87, 0, 0.2, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { PhilippinePeso as PhilippinePesoIcon };
