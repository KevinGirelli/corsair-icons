"use client";
// Generated from icons/motion/x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { X as XStatic } from "@/registry/default/components/icons/x";

export const X = /* @__PURE__ */ createAnimatedIcon(XStatic, {
  duration: 350,
  easing: "ease-out",
  cycle: 1050,
  tracks: [
    {
      run: [
        [0, 0, 0, -90],
        [0.5, 0, 0, -45, 0.85],
        [1],
      ],
    },
  ],
});
export { X as XIcon };
