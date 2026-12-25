"use client";
// Generated from icons/motion/app-window.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AppWindow as AppWindowStatic } from "@/registry/default/components/icons/app-window";

export const AppWindow = /* @__PURE__ */ createAnimatedIcon(AppWindowStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.18, -1.06],
        [0.372, 0.8],
        [0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.05],
        [0.23, -1.06],
        [0.422, 0.8],
        [0.65],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [14, 6],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.12, -4, 0, 0, 1, 1, 0],
        [0.16, -3.6],
        [0.4, 0.7],
        [0.6],
        [0.82, -3.6],
        [0.86, -4, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "linear", ""],
    },
  ],
  add: [
    [
      "path",
      { d: "M14 4v4", opacity: "0" },
    ],
  ],
});
export { AppWindow as AppWindowIcon };
