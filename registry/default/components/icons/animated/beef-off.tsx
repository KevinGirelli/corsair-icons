"use client";
// Generated from icons/motion/beef-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BeefOff as BeefOffStatic } from "@/registry/default/components/icons/beef-off";

export const BeefOff = /* @__PURE__ */ createAnimatedIcon(BeefOffStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.98],
        [0.22, 0, 0, 0, 1.01],
        [0.33, 0, 0, 0, 0.97],
        [0.44, 0, 0, 0, 0.93],
        [0.56, 0, 0, 0, 1.02],
        [0.73, 0, 0, 0, 0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [13, 8],
      run: [
        [0],
        [0.33, 0, 0, 0, 1.05],
        [0.44, 0, 0, 0, 0.92],
        [0.56, 0, 0, 0, 1.06],
        [0.73, 0, 0, 0, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, -2],
        [0.22, 0, 0, 1.5],
        [0.33, 0, 0, -3.5],
        [0.44, 0, 0, 2],
        [0.56, 0, 0, -1],
        [0.73, 0, 0, 6.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BeefOff as BeefOffIcon };
