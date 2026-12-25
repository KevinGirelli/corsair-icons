"use client";
// Generated from icons/motion/clipboard-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClipboardMinus as ClipboardMinusStatic } from "@/registry/default/components/icons/clipboard-minus";

export const ClipboardMinus = /* @__PURE__ */ createAnimatedIcon(ClipboardMinusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.14, -1.8],
        [0.32, 1.8],
        [0.5, -1.5],
        [0.66, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.06],
        [0.2, -1],
        [0.38, 1],
        [0.56, -0.8],
        [0.72, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { ClipboardMinus as ClipboardMinusIcon };
