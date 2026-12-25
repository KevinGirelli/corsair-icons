"use client";
// Generated from icons/motion/id-card-lanyard.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { IdCardLanyard as IdCardLanyardStatic } from "@/registry/default/components/icons/id-card-lanyard";

export const IdCardLanyard = /* @__PURE__ */ createAnimatedIcon(IdCardLanyardStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      origin: [12, 1],
      run: [
        [0],
        [0.18, 0, 0, 6],
        [0.38, 0, 0, -5],
        [0.56, 0, 0, 3],
        [0.72, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.08],
        [0.26, 1.1],
        [0.46, -1],
        [0.64, 0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { IdCardLanyard as IdCardLanyardIcon };
