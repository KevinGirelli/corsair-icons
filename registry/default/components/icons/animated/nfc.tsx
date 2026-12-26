"use client";
// Generated from icons/motion/nfc.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Nfc as NfcStatic } from "@/registry/default/components/icons/nfc";

export const Nfc = /* @__PURE__ */ createAnimatedIcon(NfcStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.132, 0.6, 0, 0, 1, 1.1],
        [0.2728],
        [0.44],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.11],
        [0.242, 0.6, 0, 0, 1, 1.1],
        [0.3828],
        [0.55],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0],
        [0.22],
        [0.352, 0.6, 0, 0, 1, 1.1],
        [0.4928],
        [0.66],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [17, 12],
      run: [
        [0],
        [0.36],
        [0.48, -0.8],
        [0.58, 2, 0, 7],
        [0.66, 1.6, 0, 5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.48],
        [0.58, 0.6],
        [0.7, -1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Nfc as NfcIcon };
