"use client";
// Generated from icons/motion/app-window-mac.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AppWindowMac as AppWindowMacStatic } from "@/registry/default/components/icons/app-window-mac";

export const AppWindowMac = /* @__PURE__ */ createAnimatedIcon(AppWindowMacStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.238, 0, 0, 0, 0.45],
        [0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0],
        [0.13],
        [0.368, 0, 0, 0, 0.45],
        [0.83],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: "center",
      run: [
        [0],
        [0.26],
        [0.498, 0, 0, 0, 0.45],
        [0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.44],
        [0.62, 0, 0, 0, 1.07, 1.09],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { AppWindowMac as AppWindowMacIcon };
