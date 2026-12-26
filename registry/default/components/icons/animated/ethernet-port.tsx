"use client";
// Generated from icons/motion/ethernet-port.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { EthernetPort as EthernetPortStatic } from "@/registry/default/components/icons/ethernet-port";

export const EthernetPort = /* @__PURE__ */ createAnimatedIcon(EthernetPortStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: "center",
      run: [
        [0],
        [0.06, 0, 1.4, 0, 1, 1.2],
        [0.15, 0, -0.6],
        [0.23],
        [0.64],
        [0.7, 0, 1.4, 0, 1, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.08],
        [0.13, 0, 1.4, 0, 1, 1.2],
        [0.22, 0, -0.6],
        [0.3],
        [0.57],
        [0.63, 0, 1.4, 0, 1, 1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.15],
        [0.2, 0, 1.4, 0, 1, 1.2],
        [0.29, 0, -0.6],
        [0.37],
        [0.5],
        [0.56, 0, 1.4, 0, 1, 1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0],
        [0.22],
        [0.27, 0, 1.4, 0, 1, 1.2],
        [0.36, 0, -0.6],
        [0.44],
        [0.49, 0, 1.4, 0, 1, 1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.14, -1, 0, -3],
        [0.34, 1, 0, 3],
        [0.52, 1, 0, 3],
        [0.72, -1, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", 0.5],
    },
  ],
});
export { EthernetPort as EthernetPortIcon };
