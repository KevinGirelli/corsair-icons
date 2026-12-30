"use client";
// Generated from icons/motion/swiss-franc.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SwissFranc as SwissFrancStatic } from "@/registry/default/components/icons/swiss-franc";

export const SwissFranc = /* @__PURE__ */ createAnimatedIcon(SwissFrancStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [10, 9.5],
      run: [
        [0],
        [0.14],
        [0.27, 0, 0, 0, 0.55, 1],
        [0.4, 0, 0, 0, 0.55, 1],
        [0.53, 0, 0, 0, 1.1, 1],
        [0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "linear", "", 0.5],
    },
    {
      parts: [1],
      origin: [10, 16],
      run: [
        [0],
        [0.27, 1.4],
        [0.4, 1.4],
        [0.53, -1],
        [0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "linear", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, -1.8, 0, -2],
        [0.27, -1.6],
        [0.4, -1.6],
        [0.53, -1.2],
        [0.72, 1.8, 0, 4],
        [0.88, -0.2, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "linear", "", "", 0.5],
    },
  ],
});
export { SwissFranc as SwissFrancIcon };
