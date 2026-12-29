"use client";
// Generated from icons/motion/warehouse.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Warehouse as WarehouseStatic } from "@/registry/default/components/icons/warehouse";

export const Warehouse = /* @__PURE__ */ createAnimatedIcon(WarehouseStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [12, 9],
      run: [
        [0],
        [0.1, 0, 0, 2, 1, 0.93],
        [0.2, 0, 0, 0, 1, 0.95],
        [0.31, 0, 0, -2, 1, 0.89],
        [0.44, 0, 0, 0, 1, 0.91],
        [0.6, 0, 0, 0, 1, 0.85],
        [0.77, 0, 0, 0, 1, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.32],
        [0.41, 1.3, 0, 2],
        [0.51, 0.3],
        [0.62, 0, -0.6, 0, 0.99, 1.03],
        [0.79, 0, 0, 0, 1.01, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Warehouse as WarehouseIcon };
