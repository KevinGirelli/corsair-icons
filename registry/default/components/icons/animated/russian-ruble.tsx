"use client";
// Generated from icons/motion/russian-ruble.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RussianRuble as RussianRubleStatic } from "@/registry/default/components/icons/russian-ruble";

export const RussianRuble = /* @__PURE__ */ createAnimatedIcon(RussianRubleStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [9, 15],
      run: [
        [0],
        [0.11, 0, 0.7],
        [0.23, 0, 1.3],
        [0.35, 0, 1.9],
        [0.48, 0, 2.5],
        [0.62, 0, 3],
        [0.82, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.11, 0, 0, 2],
        [0.23, 0, 0, -1],
        [0.35, 0, 0, 3],
        [0.48, 0, 0, -2],
        [0.62, 0, 0.6, 4],
        [0.82, 0, -0.7, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { RussianRuble as RussianRubleIcon };
