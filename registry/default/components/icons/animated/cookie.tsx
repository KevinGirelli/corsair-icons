"use client";
// Generated from icons/motion/cookie.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Cookie as CookieStatic } from "@/registry/default/components/icons/cookie";

export const Cookie = /* @__PURE__ */ createAnimatedIcon(CookieStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 7, 8],
      origin: [9, 15],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.96],
        [0.22],
        [0.34, 0, 0, 0, 0.94],
        [0.45],
        [0.58, 0, 0, 0, 0.9],
        [0.74, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [15, 6],
      run: [
        [0],
        [0.11, 0.2, -0.5],
        [0.22],
        [0.34, 0.2, -0.7],
        [0.45],
        [0.58, 0, 0.2],
        [0.74, 0.2, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [5, 6],
      origin: [19, 6],
      run: [
        [0],
        [0.22, 0.5, -0.2],
        [0.34],
        [0.45, 0.6, -0.3],
        [0.58, -0.1],
        [0.74, 1.1, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, 3],
        [0.22, 0, 0, 1],
        [0.34, 0, 0, 5],
        [0.45, 0, 0, 2],
        [0.58, 0, 0, -2],
        [0.74, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Cookie as CookieIcon };
