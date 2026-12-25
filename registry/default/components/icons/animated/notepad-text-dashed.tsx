"use client";
// Generated from icons/motion/notepad-text-dashed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { NotepadTextDashed as NotepadTextDashedStatic } from "@/registry/default/components/icons/notepad-text-dashed";

export const NotepadTextDashed = /* @__PURE__ */ createAnimatedIcon(NotepadTextDashedStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3, 4, 5, 6, 7, 8, 9],
      origin: [12, 13],
      run: [
        [0],
        [0.2, 0, 0, 0, 1.1],
        [0.44, 0, 0, 0, 0.94],
        [0.62, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [10],
      origin: [8, 12],
      run: [
        [0],
        [0.033, 0, 0, 0, 1, 1, 0],
        [0.132, 0, 0, 0, 0.1, 1, 0],
        [0.1452, 0, 0, 0, 0.16, 1],
        [0.33, 0, 0, 0, 1.06, 1],
        [0.66],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [11],
      origin: [8, 12],
      run: [
        [0],
        [0.16],
        [0.193, 0, 0, 0, 1, 1, 0],
        [0.292, 0, 0, 0, 0.1, 1, 0],
        [0.3052, 0, 0, 0, 0.16, 1],
        [0.49, 0, 0, 0, 1.06, 1],
        [0.82],
        [1],
      ],
      easing: ["linear", "linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [12],
      origin: [8, 12],
      run: [
        [0],
        [0.32],
        [0.353, 0, 0, 0, 1, 1, 0],
        [0.452, 0, 0, 0, 0.1, 1, 0],
        [0.4652, 0, 0, 0, 0.16, 1],
        [0.65, 0, 0, 0, 1.06, 1],
        [0.98],
        [1],
      ],
      easing: ["linear", "linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { NotepadTextDashed as NotepadTextDashedIcon };
