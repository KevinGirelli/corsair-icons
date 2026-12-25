"use client";
// Generated from icons/motion/milestone.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Milestone as MilestoneStatic } from "@/registry/default/components/icons/milestone";

export const Milestone = /* @__PURE__ */ createAnimatedIcon(MilestoneStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.14, -1.5],
        [0.3, 1.9],
        [0.42, 0.2],
        [0.56, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 21],
      run: [
        [0],
        [0.16, 0, 0, -3],
        [0.32, 0, 0, 6],
        [0.44],
        [0.58, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Milestone as MilestoneIcon };
