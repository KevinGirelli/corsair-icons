"use client";
// Generated from icons/motion/panel-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PanelLeft as PanelLeftStatic } from "@/registry/default/components/icons/panel-left";

export const PanelLeft = /* @__PURE__ */ createAnimatedIcon(PanelLeftStatic, {
  archetype: "custom",
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      parts: [1],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(-2px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0.45 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
      pose: { transform: "translate(-3px, 0px) rotate(0deg) scale(1)", opacity: 1 },
    },
  ],
});
export { PanelLeft as PanelLeftIcon };
