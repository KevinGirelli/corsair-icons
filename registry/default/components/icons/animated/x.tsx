"use client";
// Generated from icons/motion/x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { X as XStatic } from "@/registry/default/components/icons/x";

export const X = /* @__PURE__ */ createAnimatedIcon(XStatic, {
  archetype: "custom",
  duration: 350,
  easing: "ease-out",
  cycle: 1050,
  tracks: [
    {
      run: [
        { transform: "translate(0%, 0%) rotate(-90deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0%, 0%) rotate(-45deg) scale(0.85)", opacity: 1, offset: 0.5 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { X as XIcon };
