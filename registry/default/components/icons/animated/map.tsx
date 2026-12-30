"use client";
// Generated from icons/motion/map.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Map as MapStatic } from "@/registry/default/components/icons/map";

export const Map = /* @__PURE__ */ createAnimatedIcon(MapStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.3, 0, 0, 0, 0.82, 1.02],
        [0.38, 0, 0, 0, 0.83, 1.02],
        [0.62, 0, 0, 0, 1.06, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.3, -1.05],
        [0.38, -1],
        [0.62, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.3, 1.05],
        [0.38, 1],
        [0.62, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
  still: ["filled"],
  tone: [0],
  ...{
    styles: {
      filled: {
        tracks: [
          {
            parts: [1],
            origin: [9, 12],
            run: [
              [0],
              [0.3, 1, 0, 0, 0.84, 1.02],
              [0.38, 0.95, 0, 0, 0.85, 1.02],
              [0.62, -0.3, 0, 0, 1.05, 0.99],
              [1],
            ],
            easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
          },
          {
            parts: [2],
            origin: [12, 12],
            run: [
              [0],
              [0.3, 0, 0, 0, 0.72, 1.02],
              [0.38, 0, 0, 0, 0.73, 1.02],
              [0.62, 0, 0, 0, 1.06, 0.99],
              [1],
            ],
            easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
          },
          {
            parts: [3],
            origin: [15, 12],
            run: [
              [0],
              [0.3, -1, 0, 0, 0.84, 1.02],
              [0.38, -0.95, 0, 0, 0.85, 1.02],
              [0.62, 0.3, 0, 0, 1.05, 0.99],
              [1],
            ],
            easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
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
            { d: "M9 3.236a2 2 0 0 0-.894.211L3.553 5.724A1 1 0 0 0 3 6.618V19.381A1 1 0 0 0 4.447 20.276L8.106 18.447A2 2 0 0 1 9 18.236A2 2 0 0 0 8.106 18.447L7 19V4zM7 3.236H9M7 18.236H9", fillRule: "evenodd", opacity: "0" },
          ],
          [
            "path",
            { d: "M9 3.236A2 2 0 0 1 9.894 3.447L14.106 5.553A2 2 0 0 0 15 5.764A2 2 0 0 1 14.106 5.553L13 5V20L14.106 20.554A2 2 0 0 0 15 20.765A2 2 0 0 1 14.106 20.554L9.894 18.448A2 2 0 0 0 9 18.236A2 2 0 0 1 9.894 18.448L11 19V4L9.894 3.447A2 2 0 0 0 9 3.236zM9 3.236H11M9 18.236H11M13 5.764H15M13 20.764H15", fillRule: "evenodd", opacity: "0" },
          ],
          [
            "path",
            { d: "M15 5.764A2 2 0 0 0 15.894 5.553L19.553 3.723A1 1 0 0 1 21 4.619V17.383A1 1 0 0 1 20.447 18.277L15.894 20.554A2 2 0 0 1 15 20.765A2 2 0 0 0 15.894 20.554L17 20V5L15.894 5.553A2 2 0 0 1 15 5.764zM15 5.764H17M15 20.764H17", fillRule: "evenodd", opacity: "0" },
          ],
        ],
      },
    },
  },
});
export { Map as MapIcon };
