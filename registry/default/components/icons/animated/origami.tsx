"use client";
// Generated from icons/motion/origami.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Origami as OrigamiStatic } from "@/registry/default/components/icons/origami";

export const Origami = /* @__PURE__ */ createAnimatedIcon(OrigamiStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, -5],
        [0.24, 0, 0, 3],
        [0.37, 0, 0, -6],
        [0.5, 0, 0, 4],
        [0.65, 0, 0, 0, 0.88],
        [0.82, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [12, 13.4],
      run: [
        [0],
        [0.24, 0, 0, 0, 1.01],
        [0.37, 0, 0, 0, 0.98],
        [0.5, 0, 0, 0, 1.01],
        [0.65, 0, 0, 0, 0.92],
        [0.82, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0, -1.2],
        [0.24, 0, 0, 1.5],
        [0.37, 0, 0, -1.3],
        [0.5, 0, 0, 2],
        [0.65, 0, 0.4],
        [0.82, 0, -1, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Origami as OrigamiIcon };
