"use client";
// Generated from icons/motion/thermometer-snowflake.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ThermometerSnowflake as ThermometerSnowflakeStatic } from "@/registry/default/components/icons/thermometer-snowflake";

export const ThermometerSnowflake = /* @__PURE__ */ createAnimatedIcon(ThermometerSnowflakeStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [18, 18.5],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 0.97],
        [0.28, 0, 0, 0, 1, 0.94],
        [0.44, 0, 0, 0, 1, 0.96],
        [0.6, 0, 0, 0, 1, 0.88],
        [0.78, 0, 0, 0, 1, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0, 1, 2, 3, 5, 6, 7],
      origin: [8, 12],
      run: [
        [0],
        [0.13, 0, 0, 5],
        [0.28, 0, 0, -2, 0.98],
        [0.44, 0, 0, 8],
        [0.6, 0, 0, -3, 0.95],
        [0.78, 0, 0, 12, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.28, -0.4],
        [0.36, 0.5],
        [0.6, -0.7],
        [0.68, 1],
        [0.76, -0.6],
        [0.84, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { ThermometerSnowflake as ThermometerSnowflakeIcon };
