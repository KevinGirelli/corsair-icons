"use client";
// Generated from icons/motion/settings.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Settings as SettingsStatic } from "@/registry/default/components/icons/settings";

export const Settings = /* @__PURE__ */ createAnimatedIcon(SettingsStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0, 0, 0, -120],
        [0.12, 0, 0, -129],
        [0.32, 0, 0, -53],
        [0.42, 0, 0, -62],
        [0.48, 0, 0, -66],
        [0.66, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.78],
        [0.32, 0, 0, 0, 1.14],
        [0.48, 0, 0, 0, 0.8],
        [0.66, 0, 0, 0, 1.18],
        [1],
      ],
      easing: ["", "", "", "", 0.5],
    },
  ],
  still: ["filled"],
  tone: [0],
  ...{
    styles: {
      filled: {
        tracks: [
          {
            origin: [12, 12],
            run: [
              [0, 0, 0, -120],
              [0.12, 0, 0, -129],
              [0.32, 0, 0, -53],
              [0.42, 0, 0, -62],
              [0.48, 0, 0, -66],
              [0.66, 0, 0, 8],
              [1],
            ],
            easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
          },
          {
            parts: [2],
            origin: [12, 12],
            run: [
              [0],
              [0.14, 0, 0, 0, 0.78],
              [0.32, 0, 0, 0, 1.14],
              [0.48, 0, 0, 0, 0.8],
              [0.66, 0, 0, 0, 1.18],
              [1],
            ],
            easing: ["", "", "", "", 0.5],
          },
          {
            parts: [1],
            run: [
              [0],
              [1],
            ],
          },
          {
            parts: [0],
            run: [
              [0, 0, 0, 0, 1, 1, 0],
              [1, 0, 0, 0, 1, 1, 0],
            ],
          },
        ],
        add: [
          [
            "path",
            { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915zM7.2 12a4.8 4.8 0 1 0 9.6 0a4.8 4.8 0 1 0-9.6 0z", fillRule: "evenodd", opacity: "0" },
          ],
          [
            "path",
            { d: "M7.6 12a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0-8.8 0zM8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0z", fillRule: "evenodd", opacity: "0" },
          ],
        ],
      },
    },
  },
});
export { Settings as SettingsIcon };
