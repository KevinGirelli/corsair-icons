"use client";
// Generated from icons/motion/table-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Table2 as Table2Static } from "@/registry/default/components/icons/table-2";

export const Table2 = /* @__PURE__ */ createAnimatedIcon(Table2Static, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.4, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.2, 0, -2.2],
        [0.6, 0, 2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Table2 as Table2Icon };
