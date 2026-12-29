"use client";
// Generated from icons/motion/presentation.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Presentation as PresentationStatic } from "@/registry/default/components/icons/presentation";

export const Presentation = /* @__PURE__ */ createAnimatedIcon(PresentationStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.07, 0, 0.8],
        [0.15],
        [0.23, 0, 0.8],
        [0.32],
        [0.5, 0, 1.8],
        [0.66, 0, 1.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 16],
      run: [
        [0],
        [0.07, 0, 0.8, 8.561],
        [0.15],
        [0.23, 0, 0.8, 8.561],
        [0.32],
        [0.5, 0, 1.8, 18.093],
        [0.66, 0, 1.7, 17.18],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [4],
      origin: [12, 16],
      run: [
        [0],
        [0.07, 0, 0.8, -8.561],
        [0.15],
        [0.23, 0, 0.8, -8.561],
        [0.32],
        [0.5, 0, 1.8, -18.093],
        [0.66, 0, 1.7, -17.18],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M7 21L12 16", opacity: "0" },
    ],
    [
      "path",
      { d: "M12 16L17 21", opacity: "0" },
    ],
  ],
});
export { Presentation as PresentationIcon };
