"use client";
// Generated from icons/motion/mail.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Mail as MailStatic } from "@/registry/default/components/icons/mail";

export const Mail = /* @__PURE__ */ createAnimatedIcon(MailStatic, {
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.3, 0, -1.5],
        [0.6],
        [1],
      ],
      pose: [1, 0, -1.5],
    },
    {
      run: [
        [0],
        [0.4],
        [0.7, 0, -1],
        [1],
      ],
      pose: [1],
    },
  ],
  still: ["filled"],
});
export { Mail as MailIcon };
