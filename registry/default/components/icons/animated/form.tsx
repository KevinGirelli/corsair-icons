"use client";
// Generated from icons/motion/form.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Form as FormStatic } from "@/registry/default/components/icons/form";

export const Form = /* @__PURE__ */ createAnimatedIcon(FormStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [4, 2],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.2, 1],
        [0.18, 0, 0, 0, 0.2, 1],
        [0.4, 0, 0, 0, 1.06, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.12, -2],
        [0.18, -2],
        [0.4, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [4, 14],
      run: [
        [0],
        [0.36],
        [0.48, 0, 0, 0, 0.25, 1],
        [0.54, 0, 0, 0, 0.25, 1],
        [0.76, 0, 0, 0, 1.08, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.36],
        [0.48, -2],
        [0.54, -2],
        [0.76, 1.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { Form as FormIcon };
