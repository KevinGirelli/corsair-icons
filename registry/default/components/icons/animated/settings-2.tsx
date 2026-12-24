"use client";
// Generated from icons/motion/settings-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Settings2 as Settings2Static } from "@/registry/default/components/icons/settings-2";

export const Settings2 = /* @__PURE__ */ createAnimatedIcon(Settings2Static, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [19, 7],
      run: [
        [0],
        [0.3168, 0, 0, 0, 0.533, 1],
        [0.4048, 0, 0, 0, 0.533, 1],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.3168, 4.2],
        [0.4048, 4.2],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [5, 17],
      run: [
        [0],
        [0.12],
        [0.4368, 0, 0, 0, 0.533, 1],
        [0.5248, 0, 0, 0, 0.533, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.12],
        [0.4368, -4.2],
        [0.5248, -4.2],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { Settings2 as Settings2Icon };
