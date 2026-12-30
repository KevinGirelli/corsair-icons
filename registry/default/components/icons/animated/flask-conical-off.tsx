"use client";
// Generated from icons/motion/flask-conical-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FlaskConicalOff as FlaskConicalOffStatic } from "@/registry/default/components/icons/flask-conical-off";

export const FlaskConicalOff = /* @__PURE__ */ createAnimatedIcon(FlaskConicalOffStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 2],
        [0.28, 0, 0, -2],
        [0.42, 0, 0, 2.5, 0.96],
        [0.57, 0, 0, 2],
        [0.76, 0, 0, -5, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 3, 4, 5],
      origin: [12, 22],
      run: [
        [0],
        [0.14, -0.3],
        [0.28, 0.3],
        [0.42, -0.4],
        [0.57],
        [0.76, 0, 0, 0, 1, 1.06, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 1],
        [0.28, 0, 0, -1],
        [0.42, 0, 0, 2],
        [0.57, 0, 0.6],
        [0.76, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { FlaskConicalOff as FlaskConicalOffIcon };
