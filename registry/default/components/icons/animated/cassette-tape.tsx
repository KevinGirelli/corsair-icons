"use client";
// Generated from icons/motion/cassette-tape.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CassetteTape as CassetteTapeStatic } from "@/registry/default/components/icons/cassette-tape";

export const CassetteTape = /* @__PURE__ */ createAnimatedIcon(CassetteTapeStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [8, 12],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.7],
        [0.56, 0, 0, 0, 1.2],
        [0.72, 0, 0, 0, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [16, 12],
      run: [
        [0],
        [0.24, 0, 0, 0, 1.2],
        [0.56, 0, 0, 0, 0.7],
        [0.72, 0, 0, 0, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.24],
        [0.4, 0, 0, -6],
        [0.6, 0, 0, 6],
        [0.76, 0, 0, -2],
        [1],
      ],
      easing: ["linear", "", "", "", 0.5],
    },
  ],
});
export { CassetteTape as CassetteTapeIcon };
