"use client";
// Generated from icons/motion/mail.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Mail as MailStatic } from "@/registry/default/components/icons/mail";

export const Mail = /* @__PURE__ */ createAnimatedIcon(MailStatic, {
  archetype: "custom",
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      parts: [0],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, -1.5px) rotate(0deg) scale(1)", opacity: 1, offset: 0.3 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0.6 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
      pose: { transform: "translate(0px, -1.5px) rotate(0deg) scale(1)", opacity: 1 },
    },
    {
      run: [
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0.4 },
        { transform: "translate(0%, -4.1667%) rotate(0deg) scale(1)", opacity: 1, offset: 0.7 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
      pose: { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1 },
    },
  ],
});
export { Mail as MailIcon };
