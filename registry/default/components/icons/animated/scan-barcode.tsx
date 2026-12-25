"use client";
// Generated from icons/motion/scan-barcode.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ScanBarcode as ScanBarcodeStatic } from "@/registry/default/components/icons/scan-barcode";

export const ScanBarcode = /* @__PURE__ */ createAnimatedIcon(ScanBarcodeStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [4, 5, 6],
      run: [
        [0],
        [0.12, 0.8],
        [0.28, -1.7],
        [0.4, -1.4],
        [0.54, 0.7],
        [0.68, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.26],
        [0.33, -0.8],
        [0.4, 0.5],
        [0.47],
        [0.6],
        [0.72, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ScanBarcode as ScanBarcodeIcon };
