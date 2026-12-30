"use client";
// Generated from icons/motion/bone.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bone as BoneStatic } from "@/registry/default/components/icons/bone";

export const Bone = /* @__PURE__ */ createAnimatedIcon(BoneStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -14],
        [0.27, 0, 0, 5],
        [0.43, 0, 0, -20],
        [0.56, 0, 0, 8],
        [0.75, 0, 0, 18, 0.96],
        [0.89, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0.6, -0.6],
        [0.27],
        [0.43, 1.2, -1.1],
        [0.56, -0.2, 0.3],
        [0.75, 0, 1],
        [0.89, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Bone as BoneIcon };
