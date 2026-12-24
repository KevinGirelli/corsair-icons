"use client";
// Generated from icons/motion/plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Plus as PlusStatic } from "@/registry/default/components/icons/plus";

export const Plus = /* @__PURE__ */ createAnimatedIcon(PlusStatic, {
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
      pose: { transform: "translate(0%, 0%) rotate(45deg) scale(1)", opacity: 1 },
    },
  ],
});
export { Plus as PlusIcon };
