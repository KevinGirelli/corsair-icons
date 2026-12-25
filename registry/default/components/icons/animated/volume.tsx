"use client";
// Generated from icons/motion/volume.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Volume as VolumeStatic } from "@/registry/default/components/icons/volume";

export const Volume = /* @__PURE__ */ createAnimatedIcon(VolumeStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [2, 12],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.9, 1.05],
        [0.32, 0, 0, 0, 1.08, 0.96],
        [0.5, 0, 0, 0, 0.97, 1.01],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.24, -0.4, 0, 0, 0.8, 0.8, 0],
        [0.38],
        [0.52, 0.8, 0, 0, 1.05],
        [0.72, 2, 0, 0, 1.1, 1.1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
  add: [
    [
      "path",
      { d: "M15.2 10.4a3 3 0 0 1 0 3.2", opacity: "0" },
    ],
  ],
});
export { Volume as VolumeIcon };
