"use client";
// Generated from icons/motion/flask-round.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FlaskRound as FlaskRoundStatic } from "@/registry/default/components/icons/flask-round";

export const FlaskRound = /* @__PURE__ */ createAnimatedIcon(FlaskRoundStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 15],
      run: [
        [0],
        [0.11, 0, 0, 8],
        [0.23, 0, 0, -6],
        [0.36, 0, 0, 12],
        [0.49, 0, 0, -10],
        [0.66, 0, 0, 17],
        [0.83, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.11, 0, 0, -3],
        [0.23, 0, 0, 2.5],
        [0.36, 0, 0, -5],
        [0.49, 0, 0, 4],
        [0.66, 0, 0, -7],
        [0.83, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { FlaskRound as FlaskRoundIcon };
