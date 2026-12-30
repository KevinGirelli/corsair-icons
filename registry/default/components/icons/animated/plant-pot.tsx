"use client";
// Generated from icons/motion/plant-pot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PlantPot as PlantPotStatic } from "@/registry/default/components/icons/plant-pot";

export const PlantPot = /* @__PURE__ */ createAnimatedIcon(PlantPotStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [13, 17],
      run: [
        [0],
        [0.16, 0, 0, 4],
        [0.32, 0, 0, 3],
        [0.47, 0, 0, 9],
        [0.61, 0, 0, 8, 1, 0.97],
        [0.77, 0, 0, -10],
        [0.9, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1, 2],
      origin: [12, 22],
      run: [
        [0],
        [0.16, 0, 0, 0, 1.02, 0.98],
        [0.47, 0, 0, 0, 1.04, 0.94],
        [0.61, 0, 0, 0, 1.03, 0.91],
        [0.77, 0, 0, 0, 0.99, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { PlantPot as PlantPotIcon };
