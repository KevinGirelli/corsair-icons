"use client";
// Generated from icons/motion/fingerprint-pattern.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FingerprintPattern as FingerprintPatternStatic } from "@/registry/default/components/icons/fingerprint-pattern";

export const FingerprintPattern = /* @__PURE__ */ createAnimatedIcon(FingerprintPatternStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.16, -1.6, 0, -7, 0.92, 1],
        [0.42, 1.6, 0, 7, 0.92, 1],
        [0.52, 0, -1.8],
        [0.59, 1.2, -1.4],
        [0.66, -1.2, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
  ],
});
export { FingerprintPattern as FingerprintPatternIcon };
