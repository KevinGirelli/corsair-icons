"use client";
// Generated from icons/motion/gift.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Gift as GiftStatic } from "@/registry/default/components/icons/gift";

export const Gift = /* @__PURE__ */ createAnimatedIcon(GiftStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 1.07],
        [0.26],
        [0.4, 0, 0, 0, 1, 1.1],
        [0.53, 0, 0, 0, 1, 0.99],
        [0.71, 0, 0, 0, 1, 1.12],
        [0.87, 0, 0, 0, 1, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "linear", "linear", "linear", "linear", "linear", 0.5],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 1.05],
        [0.26],
        [0.4, 0, 0, 0, 1, 1.0714],
        [0.53, 0, 0, 0, 1, 0.9929],
        [0.71, 0, 0, 0, 1, 1.0857],
        [0.87, 0, 0, 0, 1, 0.9857],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "linear", "linear", "linear", "linear", "linear", 0.5],
    },
    {
      parts: [3],
      origin: [12, 7],
      run: [
        [0],
        [0.13, 0, -0.7],
        [0.26],
        [0.4, 0, -1],
        [0.53, 0, 0.1],
        [0.71, 0, -1.2],
        [0.87, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "linear", "linear", "linear", "linear", "linear", 0.5],
    },
    {
      parts: [2],
      origin: [12, 7],
      run: [
        [0],
        [0.13, 0, -0.7, 0, 1, 1.04],
        [0.26, 0, 0, 0, 1, 0.92],
        [0.4, 0, -1, 0, 1, 1.05],
        [0.53, 0, 0.1, 0, 1, 0.88],
        [0.71, 0, -1.2, 0, 1.05, 1.06],
        [0.87, 0, 0.2, 0, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "linear", "linear", "linear", "linear", "linear", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.53],
        [0.62, 0, 0, 4],
        [0.71, 0, 0, -6.5],
        [0.8, 0, 0, 4],
        [0.9, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Gift as GiftIcon };
