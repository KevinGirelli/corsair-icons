"use client";
// Generated from icons/motion/store.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Store as StoreStatic } from "@/registry/default/components/icons/store";

export const Store = /* @__PURE__ */ createAnimatedIcon(StoreStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 11],
      run: [
        [0],
        [0.14, 0, -0.3, 2.5, 1, 1.02],
        [0.27, 0, -0.3, -2.5, 1, 1.03],
        [0.4, 0, 0, 0, 1, 1.1],
        [0.5, 0, 0, 0, 1, 1.08],
        [0.64, 0, -0.3, 0, 1, 0.92],
        [0.81, 0, 0, 0, 1, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.4, 0, 0, 0, 1.01, 0.97],
        [0.51, 0, 0, 0, 1.01, 0.96],
        [0.65, 0, -1, 0, 0.99, 1.02],
        [0.82, 0, 0, 0, 1, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.48],
        [0.62, -1.05],
        [0.72, 0.7],
        [0.86, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Store as StoreIcon };
