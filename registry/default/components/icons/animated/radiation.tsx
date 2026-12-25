"use client";
// Generated from icons/motion/radiation.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Radiation as RadiationStatic } from "@/registry/default/components/icons/radiation";

export const Radiation = /* @__PURE__ */ createAnimatedIcon(RadiationStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.144, 0, 0, 0, 0.6],
        [0.272, 0, 0, 0, 1.5],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.1],
        [0.2332, -0.52, 0.3],
        [0.4108, 1.299, -0.75],
        [0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.18],
        [0.3132, 0, -0.6],
        [0.4908, 0, 1.5],
        [0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.26],
        [0.3932, 0.52, 0.3],
        [0.5708, -1.299, -0.75],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Radiation as RadiationIcon };
