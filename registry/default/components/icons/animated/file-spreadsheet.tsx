"use client";
// Generated from icons/motion/file-spreadsheet.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileSpreadsheet as FileSpreadsheetStatic } from "@/registry/default/components/icons/file-spreadsheet";

export const FileSpreadsheet = /* @__PURE__ */ createAnimatedIcon(FileSpreadsheetStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [9, 13],
      run: [
        [0, 0, 4],
        [0.14, 0, 4, 0, 0.55],
        [0.46, 0, 0, 0, 0.55],
        [0.62, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [15, 13],
      run: [
        [0, -6],
        [0.14, -6, 0, 0, 0.55],
        [0.46, 0, 0, 0, 0.55],
        [0.62, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [5],
      origin: [15, 17],
      run: [
        [0, 0, -4],
        [0.14, 0, -4, 0, 0.55],
        [0.46, 0, 0, 0, 0.55],
        [0.62, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [4],
      origin: [9, 17],
      run: [
        [0, 6],
        [0.14, 6, 0, 0, 0.55],
        [0.46, 0, 0, 0, 0.55],
        [0.62, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.3, 0, -1.1, 3],
        [0.54, 0, 0, -2.5],
        [0.72, 0, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FileSpreadsheet as FileSpreadsheetIcon };
