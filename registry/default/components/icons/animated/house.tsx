"use client";
// Generated from icons/motion/house.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { House as HouseStatic } from "@/registry/default/components/icons/house";

export const House = /* @__PURE__ */ createAnimatedIcon(HouseStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.1, 1.5],
        [0.22, -0.3],
        [0.32, 1.5],
        [0.44, -0.3],
        [0.64, 0, 0, 0, 1.02, 1.16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.42, 0, 0, 0, 1.02, 0.96],
        [0.64, 0, 0, 0, 0.98, 1.09],
        [1],
      ],
      easing: ["", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
  still: ["filled"],
  tone: [1],
  ...{
    styles: {
      filled: {
        tracks: [
          {
            parts: [2],
            origin: [12, 22],
            run: [
              [0],
              [0.1, 1.5],
              [0.22, -0.3],
              [0.32, 1.5],
              [0.44, -0.3],
              [0.64, 0, 0, 0, 1.02, 1.16],
              [1],
            ],
            easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
          },
          {
            parts: [1],
            origin: [12, 22],
            run: [
              [0],
              [0.42, 0, 0, 0, 1.02, 0.96],
              [0.64, 0, 0, 0, 0.98, 1.09],
              [1],
            ],
            easing: ["", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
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
            { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H16.6V11.3H8.6V21H5a2 2 0 0 1-2-2z", opacity: "0" },
          ],
          [
            "path",
            { d: "M9 21v-8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v8h2V10.6H7V21z", opacity: "0" },
          ],
        ],
      },
    },
  },
});
export { House as HouseIcon };
