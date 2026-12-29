"use client";
// Generated from icons/motion/cloud-alert.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CloudAlert as CloudAlertStatic } from "@/registry/default/components/icons/cloud-alert";

export const CloudAlert = /* @__PURE__ */ createAnimatedIcon(CloudAlertStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.1, 0, 0.7],
        [0.2, 0, -2],
        [0.31, 0, 0.3],
        [0.42, 0, -2],
        [0.54, 0, 0.8],
        [0.67, 0, -2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.1, 0, 1],
        [0.2, 0, -0.4],
        [0.31, 0, 0.6],
        [0.42, 0, -0.4],
        [0.54, 0, 1.3],
        [0.67, 0, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [2],
      origin: [12, 10],
      run: [
        [0],
        [0.14],
        [0.23, 0, -0.9],
        [0.34],
        [0.45, 0, -0.9],
        [0.58, 0, 0.4],
        [0.71, 0, -1.9, 4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { CloudAlert as CloudAlertIcon };
