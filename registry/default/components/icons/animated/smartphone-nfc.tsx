"use client";
// Generated from icons/motion/smartphone-nfc.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SmartphoneNfc as SmartphoneNfcStatic } from "@/registry/default/components/icons/smartphone-nfc";

export const SmartphoneNfc = /* @__PURE__ */ createAnimatedIcon(SmartphoneNfcStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [5.5, 18],
      run: [
        [0],
        [0.12, 0.9],
        [0.26, -1.4, 0, -6],
        [0.4, 0.9],
        [0.54, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0.2],
        [0.4, 0, 0, 0, 1, 1, 0.2],
        [0.496, 0.4],
        [0.8],
        [1],
      ],
      easing: ["linear", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.1],
        [0.18, 0, 0, 0, 1, 1, 0.2],
        [0.5, 0, 0, 0, 1, 1, 0.2],
        [0.596, 0.4],
        [0.9],
        [1],
      ],
      easing: ["linear", "linear", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.2],
        [0.28, 0, 0, 0, 1, 1, 0.2],
        [0.6, 0, 0, 0, 1, 1, 0.2],
        [0.696, 0.4],
        [1],
      ],
      easing: ["linear", "linear", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SmartphoneNfc as SmartphoneNfcIcon };
