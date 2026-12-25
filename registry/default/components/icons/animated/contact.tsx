"use client";
// Generated from icons/motion/contact.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Contact as ContactStatic } from "@/registry/default/components/icons/contact";

export const Contact = /* @__PURE__ */ createAnimatedIcon(ContactStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.144, 0, -1.5],
        [0.276, 0, 0.5],
        [0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.14],
        [0.284, 0, -1.5],
        [0.416, 0, 0.5],
        [0.74],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [4, 1, 3],
      origin: [12, 2],
      run: [
        [0],
        [0.34],
        [0.48, 0, 0, 6.5],
        [0.66, 0, 0, -4],
        [0.82, 0, 0, 2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Contact as ContactIcon };
