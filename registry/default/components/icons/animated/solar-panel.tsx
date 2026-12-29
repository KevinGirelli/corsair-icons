"use client";
// Generated from icons/motion/solar-panel.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SolarPanel as SolarPanelStatic } from "@/registry/default/components/icons/solar-panel";

export const SolarPanel = /* @__PURE__ */ createAnimatedIcon(SolarPanelStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 4],
      origin: [12, 18],
      run: [
        [0],
        [0.14, 0, 0, -5],
        [0.3, 0, 0, 6],
        [0.46, 0, 0, 5, 1, 0.97],
        [0.64, 0, 0, -6],
        [0.82, 0, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [5],
      origin: [3, 2],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.06],
        [0.29, 0, 0, 0, 0.98],
        [0.44, 0, 0, 0, 1.1],
        [0.63, 0, 0, 0, 1.15],
        [0.81, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 2],
      run: [
        [0],
        [0.14, 0.8],
        [0.29, -0.3],
        [0.45, 0.6],
        [0.63, 1.5],
        [0.81, 0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [3, 11],
      run: [
        [0],
        [0.16, 0, 0.8],
        [0.31, 0, -0.3],
        [0.47, 0, 0.6],
        [0.65, 0, 1.4],
        [0.82, 0, 0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [6],
      origin: [9.4, 8.4],
      run: [
        [0],
        [0.15, 0.5, 0.5],
        [0.3, -0.2, -0.2],
        [0.46, 0.3, 0.3],
        [0.64, 0.8, 0.8],
        [0.82, 0.1, 0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { SolarPanel as SolarPanelIcon };
