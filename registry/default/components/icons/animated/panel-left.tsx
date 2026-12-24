"use client";
// Generated from icons/motion/panel-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PanelLeft as PanelLeftStatic } from "@/registry/default/components/icons/panel-left";

export const PanelLeft = /* @__PURE__ */ createAnimatedIcon(PanelLeftStatic, {
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.45, -2],
        [1],
      ],
      pose: [1, -3],
    },
  ],
  still: ["filled"],
});
export { PanelLeft as PanelLeftIcon };
