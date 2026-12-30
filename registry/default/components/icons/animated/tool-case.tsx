"use client";
// Generated from icons/motion/tool-case.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ToolCase as ToolCaseStatic } from "@/registry/default/components/icons/tool-case";

export const ToolCase = /* @__PURE__ */ createAnimatedIcon(ToolCaseStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [9.5, 11],
      run: [
        [0],
        [0.11, 0, 0, 0, 1, 1.06],
        [0.22, 0, 0, 0, 1, 0.97],
        [0.34, 0, 0, 0, 1, 1.08],
        [0.45, 0, 0, 0, 1, 0.95],
        [0.56, 0, 0, 0, 1, 0.87],
        [0.7, 0, 0, 0, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [17, 11],
      run: [
        [0],
        [0.22],
        [0.34, 0, 0, 0, 1, 1.05],
        [0.45, 0, 0, 0, 1, 0.95],
        [0.56, 0, 0, 0, 1, 0.87],
        [0.72, 0, 0, 0, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 15],
      run: [
        [0],
        [0.45],
        [0.56, 0, 0, 0, 0.8, 1],
        [0.7, 0, 0, 0, 1.18, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.11, 0, 0, -1],
        [0.34, 0, 0, 1.5],
        [0.56, 0, 0, 0, 1.02, 0.97],
        [0.7, 0, -1, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ToolCase as ToolCaseIcon };
