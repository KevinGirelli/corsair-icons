"use client";
// Generated from icons/motion/hourglass-cog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HourglassCog as HourglassCogStatic } from "@/registry/default/components/icons/hourglass-cog";

export const HourglassCog = /* @__PURE__ */ createAnimatedIcon(HourglassCogStatic, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 5, 6, 7, 8, 12],
      origin: [18, 18],
      run: [
        [0, 0, 0, -90],
        [0.1, 0, 0, -66],
        [0.2, 0, 0, -70],
        [0.32, 0, 0, -116],
        [0.54, 0, 0, -112],
        [0.76, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [4, 9, 10, 11],
      run: [
        [0],
        [0.26],
        [0.33, -1.1],
        [0.41],
        [0.48, -1.3],
        [0.58],
        [0.7, 0, -0.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { HourglassCog as HourglassCogIcon };
