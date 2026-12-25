"use client";
// Generated from icons/motion/contact-round.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ContactRound as ContactRoundStatic } from "@/registry/default/components/icons/contact-round";

export const ContactRound = /* @__PURE__ */ createAnimatedIcon(ContactRoundStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.16, -1.6],
        [0.3, -1.6],
        [0.46, 1.6],
        [0.6, 1.6],
        [0.76, 0, -1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.2, -0.8],
        [0.34, -0.8],
        [0.5, 0.8],
        [0.64, 0.8],
        [0.78, 0, 0, 0, 0.96, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { ContactRound as ContactRoundIcon };
