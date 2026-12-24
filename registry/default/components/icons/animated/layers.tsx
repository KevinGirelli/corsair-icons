"use client";
// Generated from icons/motion/layers.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Layers as LayersStatic } from "@/registry/default/components/icons/layers";

export const Layers = /* @__PURE__ */ createAnimatedIcon(LayersStatic, {
  archetype: "custom",
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      parts: [0],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, -1.5px) rotate(0deg) scale(1)", opacity: 1, offset: 0.45 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
    {
      parts: [2],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 1.5px) rotate(0deg) scale(1)", opacity: 1, offset: 0.45 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Layers as LayersIcon };
