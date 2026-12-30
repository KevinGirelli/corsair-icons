"use client";
// Generated from icons/motion/panel-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PanelRight as PanelRightStatic } from "@/registry/default/components/icons/panel-right";

export const PanelRight = /* @__PURE__ */ createAnimatedIcon(PanelRightStatic, {
  duration: 420,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 1260,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.16, -0.8],
        [0.52, 3.4],
        [1],
      ],
      pose: [1, 3],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
  still: ["filled"],
  ...{
    styles: {
      filled: {
        tracks: [
          {
            parts: [3],
            origin: [19.8, 12],
            run: [
              [0],
              [0.16, 0, 0, 0, 1.138, 1],
              [0.52, 0, 0, 0, 0.414, 1],
              [1],
            ],
            pose: [1, 0, 0, 0, 0.483, 1],
            easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
          },
          {
            parts: [2],
            run: [
              [0],
              [1],
            ],
            pose: [1],
          },
          {
            parts: [1],
            run: [
              [0, 0, 0, 0, 1, 1, 0],
              [1, 0, 0, 0, 1, 1, 0],
            ],
            pose: [1, 0, 0, 0, 1, 1, 0],
          },
        ],
        add: [
          [
            "path",
            { d: "M15 3H19a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2H15H19a2 2 0 0 0 2-2V5a2 2 0 0 0 -2-2z", opacity: "0" },
          ],
          [
            "path",
            { d: "M15 3v18L19.8 19.8V4.2z", opacity: "0" },
          ],
        ],
      },
    },
  },
});
export { PanelRight as PanelRightIcon };
