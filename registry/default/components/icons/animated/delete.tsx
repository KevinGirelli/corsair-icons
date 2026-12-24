"use client";
// Generated from icons/motion/delete.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Delete as DeleteStatic } from "@/registry/default/components/icons/delete";

export const Delete = /* @__PURE__ */ createAnimatedIcon(DeleteStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [22, 12],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.92, 1],
        [0.44, 0, 0, 0, 1.09, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1, 2],
      origin: [15, 12],
      run: [
        [0],
        [0.22, 0.4, 0, 0, 1.08],
        [0.48, -2.4, 0, 0, 0.7],
        [0.56, -2.4, 0, 0, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { Delete as DeleteIcon };
