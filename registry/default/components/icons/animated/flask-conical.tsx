"use client";
// Generated from icons/motion/flask-conical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FlaskConical as FlaskConicalStatic } from "@/registry/default/components/icons/flask-conical";

export const FlaskConical = /* @__PURE__ */ createAnimatedIcon(FlaskConicalStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 15],
      run: [
        [0],
        [0.13, 0, 1, 0, 1.099, 1],
        [0.27, 0, -0.8, 0, 0.921, 1],
        [0.41, 0, 1.2, 0, 1.118, 1],
        [0.55, 0, -1, 0, 0.901, 1],
        [0.74, 0, -1.9, 0, 0.813, 1],
        [0.88, 0, 0.6, 0, 1.059, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, -3],
        [0.27, 0, 0, 3],
        [0.41, 0, 0, -5],
        [0.55, 0, 0, 4],
        [0.74, 0, -1.1, -1],
        [0.88, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { FlaskConical as FlaskConicalIcon };
