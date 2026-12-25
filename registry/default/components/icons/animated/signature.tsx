"use client";
// Generated from icons/motion/signature.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Signature as SignatureStatic } from "@/registry/default/components/icons/signature";

export const Signature = /* @__PURE__ */ createAnimatedIcon(SignatureStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [11, 17],
      run: [
        [0],
        [0.09, 0, 0, 3],
        [0.17, 0, 0, -3],
        [0.25, 0, 0, 3],
        [0.38, 0, 0, 1, 0.92],
        [0.56, 0, -1, -7, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [3, 21],
      run: [
        [0],
        [0.22],
        [0.37, 0, 0, 0, 0.06, 1],
        [0.38, 0, 0, 0, 0.06, 1, 0],
        [0.47, 0, 0, 0, 0.06, 1],
        [0.64, 0, 0.6, 0, 1.08, 1],
        [1],
      ],
      easing: ["linear", "", "steps(1, end)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { Signature as SignatureIcon };
