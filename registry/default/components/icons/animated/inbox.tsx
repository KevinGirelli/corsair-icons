"use client";
// Generated from icons/motion/inbox.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Inbox as InboxStatic } from "@/registry/default/components/icons/inbox";

export const Inbox = /* @__PURE__ */ createAnimatedIcon(InboxStatic, {
  archetype: "custom",
  duration: 400,
  easing: "ease-in-out",
  cycle: 1200,
  tracks: [
    {
      parts: [0],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 1.5px) rotate(0deg) scale(1)", opacity: 1, offset: 0.4 },
        { transform: "translate(0px, -0.3px) rotate(0deg) scale(1)", opacity: 1, offset: 0.75 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Inbox as InboxIcon };
