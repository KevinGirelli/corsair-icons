"use client";
// Generated from icons/motion/voicemail.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Voicemail as VoicemailStatic } from "@/registry/default/components/icons/voicemail";

export const Voicemail = /* @__PURE__ */ createAnimatedIcon(VoicemailStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [6, 16],
      run: [
        [0],
        [0.24, 0, 0, 0, 1.22],
        [0.62, 0, 0, 0, 0.74],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [18, 16],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.74],
        [0.62, 0, 0, 0, 1.22],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Voicemail as VoicemailIcon };
