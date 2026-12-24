"use client";
// Generated from icons/motion/menu.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Menu as MenuStatic } from "@/registry/default/components/icons/menu";

export const Menu = /* @__PURE__ */ createAnimatedIcon(MenuStatic, {
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      parts: [0],
      origin: [4, 12],
      run: [
        [0],
        [0.3, 0, 0, 0, 0.6, 1],
        [0.6],
        [1],
      ],
    },
    {
      parts: [1],
      origin: [4, 12],
      run: [
        [0],
        [0.2],
        [0.5, 0, 0, 0, 0.6, 1],
        [0.8],
        [1],
      ],
    },
    {
      parts: [2],
      origin: [4, 12],
      run: [
        [0],
        [0.4],
        [0.7, 0, 0, 0, 0.6, 1],
        [1],
      ],
    },
  ],
});
export { Menu as MenuIcon };
