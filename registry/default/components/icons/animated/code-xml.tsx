"use client";
// Generated from icons/motion/code-xml.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CodeXml as CodeXmlStatic } from "@/registry/default/components/icons/code-xml";

export const CodeXml = /* @__PURE__ */ createAnimatedIcon(CodeXmlStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0.45, 0, 9],
        [0.25, 0, 0, -6],
        [0.37, -0.8, 0, 10],
        [0.5, 0, 0.7, -16],
        [0.65, 0, -1.9, -18],
        [0.81, 0, 0.2, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      origin: [18, 12],
      run: [
        [0],
        [0.06],
        [0.16, 1.5, 0, -5],
        [0.28, -0.2],
        [0.5],
        [0.65, 0.9, 0, 4],
        [0.81, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [6, 12],
      run: [
        [0],
        [0.33],
        [0.4, -1.7, 0, -5],
        [0.5],
        [0.65, -0.9, 0, -4],
        [0.81, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { CodeXml as CodeXmlIcon };
