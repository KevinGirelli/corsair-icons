"use client";
// Generated from icons/motion/message-square-dashed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageSquareDashed as MessageSquareDashedStatic } from "@/registry/default/components/icons/message-square-dashed";

export const MessageSquareDashed = /* @__PURE__ */ createAnimatedIcon(MessageSquareDashedStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0, 9],
      run: [
        [0],
        [0.2, 1.1],
        [0.42, 1.1],
        [0.62, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [5],
      run: [
        [0],
        [0.25, 0, 1.1],
        [0.47, 0, 1.1],
        [0.67, 0, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1, 8],
      run: [
        [0],
        [0.3, -1.1],
        [0.52, -1.1],
        [0.72, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.35, 0, -1.1],
        [0.57, 0, -1.1],
        [0.77, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { MessageSquareDashed as MessageSquareDashedIcon };
