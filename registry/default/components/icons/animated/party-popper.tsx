"use client";
// Generated from icons/motion/party-popper.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PartyPopper as PartyPopperStatic } from "@/registry/default/components/icons/party-popper";

export const PartyPopper = /* @__PURE__ */ createAnimatedIcon(PartyPopperStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 8],
      origin: [2, 22],
      run: [
        [0],
        [0.1, 0, 0, 3],
        [0.2, 0, 0, -3],
        [0.3, 0, 0, 5],
        [0.4, 0, 0, -4],
        [0.5, 0, 0, 0, 0.93],
        [0.62, -1.2, 1.2, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [5, 6, 7],
      origin: [9.5, 14.5],
      run: [
        [0],
        [0.4, 0, 0, 0, 0.97],
        [0.5, 0, 0, 0, 0.92],
        [0.63, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1, 2, 3, 4],
      origin: [9.5, 14.5],
      run: [
        [0],
        [0.42],
        [0.52, 0, 0, 0, 0.94],
        [0.68, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { PartyPopper as PartyPopperIcon };
