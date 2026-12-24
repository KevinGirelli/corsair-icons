"use client";
// Generated from icons/motion/menu.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Menu as MenuStatic } from "@/registry/default/components/icons/menu";

export const Menu = /* @__PURE__ */ createAnimatedIcon(MenuStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.1976, -2.4, 0, 0, 0.84, 1],
        [0.4104, 1.8, 0, 0, 1.06, 1],
        [0.76],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.12],
        [0.3176, -2.4, 0, 0, 0.84, 1],
        [0.5304, 1.8, 0, 0, 1.06, 1],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0],
        [0.24],
        [0.4376, -2.4, 0, 0, 0.84, 1],
        [0.6504, 1.8, 0, 0, 1.06, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Menu as MenuIcon };
