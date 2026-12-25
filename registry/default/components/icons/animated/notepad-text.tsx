"use client";
// Generated from icons/motion/notepad-text.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { NotepadText as NotepadTextStatic } from "@/registry/default/components/icons/notepad-text";

export const NotepadText = /* @__PURE__ */ createAnimatedIcon(NotepadTextStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3, 4, 5, 6],
      origin: [8, 4],
      run: [
        [0],
        [0.2, 0, 1, 5],
        [0.36, 0, 1, 2.5],
        [0.48, 0, 0.8, 4],
        [0.66, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.3],
        [0.45, 0, -1],
        [0.58, 0, 0.5],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.38],
        [0.53, 0, -1],
        [0.66, 0, 0.5],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.46],
        [0.61, 0, -1],
        [0.74, 0, 0.5],
        [0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { NotepadText as NotepadTextIcon };
