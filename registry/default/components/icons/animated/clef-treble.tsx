"use client";
// Generated from icons/motion/clef-treble.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClefTreble as ClefTrebleStatic } from "@/registry/default/components/icons/clef-treble";

export const ClefTreble = /* @__PURE__ */ createAnimatedIcon(ClefTrebleStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12.5, 21],
      run: [
        [0],
        [0.16, 0, 0, -8, 1.02, 0.96],
        [0.34, 0, -1.6, 3],
        [0.5, 0, 0, 8, 1.03, 0.95],
        [0.66, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ClefTreble as ClefTrebleIcon };
