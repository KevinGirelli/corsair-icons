"use client";
// Generated from icons/motion/inbox.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Inbox as InboxStatic } from "@/registry/default/components/icons/inbox";

export const Inbox = /* @__PURE__ */ createAnimatedIcon(InboxStatic, {
  duration: 400,
  easing: "ease-in-out",
  cycle: 1200,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.4, 0, 1.5],
        [0.75, 0, -0.3],
        [1],
      ],
    },
  ],
});
export { Inbox as InboxIcon };
