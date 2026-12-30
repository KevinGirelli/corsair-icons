"use client";
// Generated from icons/motion/bangladeshi-taka.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BangladeshiTaka as BangladeshiTakaStatic } from "@/registry/default/components/icons/bangladeshi-taka";

export const BangladeshiTaka = /* @__PURE__ */ createAnimatedIcon(BangladeshiTakaStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [10, 9],
      run: [
        [0],
        [0.11, 0, 1],
        [0.22, 0, -0.3],
        [0.34, 0, 1.4, -3],
        [0.48, 0, -1.6, 5],
        [0.78, 0, -1.5, -4],
        [0.91, 0, 0.3, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [10, 9],
      run: [
        [0],
        [0.11, 0, 0, 3],
        [0.22, 0, 0, -2],
        [0.34, 0, 0, -5],
        [0.48, 0, 0, 6],
        [0.78, 0, 0, 6.5],
        [0.91, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BangladeshiTaka as BangladeshiTakaIcon };
