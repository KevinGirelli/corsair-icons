"use client";
// Generated from icons/motion/loader-pinwheel.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LoaderPinwheel as LoaderPinwheelStatic } from "@/registry/default/components/icons/loader-pinwheel";

export const LoaderPinwheel = /* @__PURE__ */ createAnimatedIcon(LoaderPinwheelStatic, {
  duration: 1500,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 1500,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.333, 0, 0, 120],
        [0.667, 0, 0, 240],
        [1, 0, 0, 360],
      ],
    },
  ],
});
export { LoaderPinwheel as LoaderPinwheelIcon };
