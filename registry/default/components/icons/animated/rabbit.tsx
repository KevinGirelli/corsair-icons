"use client";
// Generated from icons/motion/rabbit.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Rabbit as RabbitStatic } from "@/registry/default/components/icons/rabbit";

export const Rabbit = /* @__PURE__ */ createAnimatedIcon(RabbitStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [18, 7.8],
      run: [
        [0],
        [0.1, 0, 0, -3],
        [0.2, 0, 0, 4],
        [0.41, 0, 0, -3],
        [0.52, 0, 0, 7],
        [0.64, 0, 0, 8],
        [0.82, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [4],
      origin: [6.8, 14.7],
      run: [
        [0],
        [0.2, 0, 0, 0, 1.04],
        [0.41, 0, 0, 0, 0.96],
        [0.52, 0, 0, 0, 1.05],
        [0.64, 0, 0, 0, 0.9],
        [0.82, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [18, 12],
      run: [
        [0],
        [0.2, 0, 0, 0, 1, 1, 0.45],
        [0.3],
        [0.52],
        [0.64, 0, 0, 0, 1.12],
        [0.82, 0, 0, 0, 1, 1, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [14, 21],
      run: [
        [0],
        [0.1, 0, 0.2, 2],
        [0.2],
        [0.41, 0, 0.2, 3],
        [0.52],
        [0.64, 0, 0.5, -1.5],
        [0.82, 1.2, -1, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Rabbit as RabbitIcon };
