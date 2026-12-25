"use client";
// Generated from icons/motion/list-filter.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListFilter as ListFilterStatic } from "@/registry/default/components/icons/list-filter";

export const ListFilter = /* @__PURE__ */ createAnimatedIcon(ListFilterStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.14, 1.4],
        [0.32, -1.4],
        [0.5, 1.2],
        [0.68, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.14, -1.6],
        [0.32, 1.6],
        [0.5, -1.3],
        [0.68, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.14, 1.6],
        [0.32, -1.6],
        [0.5, 1.3],
        [0.68, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [3],
      origin: [12, 22.5],
      run: [
        [0, 0, 0, 0, 0.8, 0.8, 0],
        [0.4, 0, 0, 0, 0.8, 0.8, 0],
        [0.42, 0, 0, 0, 0.8],
        [0.56],
        [0.78, 0, 2.1],
        [0.8, 0, 2.1, 0, 1, 1, 0],
        [1, 0, 2.1, 0, 1, 1, 0],
      ],
      easing: ["steps(1, end)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "steps(1, end)"],
    },
  ],
  add: [
    [
      "path",
      { d: "M12 22.5h.01", opacity: "0" },
    ],
  ],
});
export { ListFilter as ListFilterIcon };
