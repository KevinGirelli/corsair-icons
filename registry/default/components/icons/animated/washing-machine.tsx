"use client";
// Generated from icons/motion/washing-machine.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WashingMachine as WashingMachineStatic } from "@/registry/default/components/icons/washing-machine";

export const WashingMachine = /* @__PURE__ */ createAnimatedIcon(WashingMachineStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [12, 13],
      run: [
        [0],
        [0.12, 0, 0, 14],
        [0.23, 0, 0, -14],
        [0.35, 0, 0, 20],
        [0.47, 0, 0, -22],
        [0.63, 0, 0, 25],
        [0.82, 0, 0, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, -0.3, 0, -1],
        [0.23, 0.3, 0, 1],
        [0.35, -0.5, 0, -1.6],
        [0.47, 0.3, 0, 1],
        [0.63, 0, -1, 2.5],
        [0.82, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [3, 6],
      run: [
        [0],
        [0.23],
        [0.35, 0, 0, 0, 0.85, 1],
        [0.47, 0, 0, 0, 0.8, 1],
        [0.65, 0, 0, 0, 1.08, 1],
        [0.83, 0, 0, 0, 0.97, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { WashingMachine as WashingMachineIcon };
