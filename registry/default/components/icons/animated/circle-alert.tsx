"use client";
// Generated from icons/motion/circle-alert.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleAlert as CircleAlertStatic } from "@/registry/default/components/icons/circle-alert";

export const CircleAlert = /* @__PURE__ */ createAnimatedIcon(CircleAlertStatic, {
  duration: 400,
  easing: "ease-in-out",
  cycle: 1200,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.4, 0, -1.5],
        [1],
      ],
    },
  ],
  still: ["filled"],
});
export { CircleAlert as CircleAlertIcon };
