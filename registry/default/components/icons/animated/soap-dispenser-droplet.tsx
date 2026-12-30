"use client";
// Generated from icons/motion/soap-dispenser-droplet.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SoapDispenserDroplet as SoapDispenserDropletStatic } from "@/registry/default/components/icons/soap-dispenser-droplet";

export const SoapDispenserDroplet = /* @__PURE__ */ createAnimatedIcon(SoapDispenserDropletStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [10.5, 6],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.99, 0.88],
        [0.2, 0, 0, 0, 1, 1.03],
        [0.31, 0, 0, 0, 0.97, 0.86],
        [0.41, 0, 0, 0, 1, 1.04],
        [0.51, 0, 0, 0, 0.95, 0.84],
        [0.66, 0, 0, 0, 1, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [18, 11],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.97],
        [0.31, 0, 0, 0, 0.94],
        [0.41, 0, 0, 0, 0.96],
        [0.52, 0, 0, 0, 0.86, 0.84],
        [0.67, 0.3, 0, 0, 1.03, 1.09],
        [0.85, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [9, 22],
      run: [
        [0],
        [0.1, 0, 0.3],
        [0.2],
        [0.31, 0, 0.5, -1],
        [0.41],
        [0.51, 0, 0, 0, 1.02, 0.96],
        [0.66, 0, -1, -2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SoapDispenserDroplet as SoapDispenserDropletIcon };
