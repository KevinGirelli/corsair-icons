"use client";
// Generated from icons/motion/snowflake.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Snowflake as SnowflakeStatic } from "@/registry/default/components/icons/snowflake";

export const Snowflake = /* @__PURE__ */ createAnimatedIcon(SnowflakeStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, -18],
        [0.31, 0, 0, 16],
        [0.47, 0, 0, -30, 0.95],
        [0.62, 0, 0, -24, 1.02],
        [0.81, 0, 0, 12, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, -0.6],
        [0.31, 0.5, 0.4],
        [0.47, 0, -1],
        [0.62, -0.6, -0.6],
        [0.81, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Snowflake as SnowflakeIcon };
