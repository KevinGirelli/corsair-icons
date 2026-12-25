"use client";
// Generated from icons/motion/camera.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Camera as CameraStatic } from "@/registry/default/components/icons/camera";

export const Camera = /* @__PURE__ */ createAnimatedIcon(CameraStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.16, 0, 0, 0, 1.02, 0.92],
        [0.3, 0, 0, 0, 1.02, 0.92],
        [0.5, 0, 0, 0, 0.99, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 13],
      run: [
        [0],
        [0.18, 0, 0.5, 0, 0.7],
        [0.28, 0, 0.5, 0, 0.7],
        [0.46, 0, 0, 0, 1.18],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2, 3],
      origin: [18, 7],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.26, 0, 0, 0, 0.75, 0.75, 0],
        [0.36],
        [0.5, 0, 0, 0, 1.05],
        [0.68, 0, 0, 0, 1.12, 1.12, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
  add: [
    [
      "path",
      { d: "M18.2 3.3V1.9", opacity: "0" },
    ],
    [
      "path",
      { d: "m21.6 4.1 1.1-1.1", opacity: "0" },
    ],
  ],
});
export { Camera as CameraIcon };
