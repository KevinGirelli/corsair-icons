"use client";
// Generated from icons/motion/headset.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Headset as HeadsetStatic } from "@/registry/default/components/icons/headset";

export const Headset = /* @__PURE__ */ createAnimatedIcon(HeadsetStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [21, 16],
      run: [
        [0],
        [0.2, 0, 0, 13],
        [0.42, 0, 0, 13],
        [0.56, 0, 1.3, 7],
        [0.7, 0, -0.4, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.42],
        [0.56, 0, 1.3],
        [0.7, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
  ],
});
export { Headset as HeadsetIcon };
