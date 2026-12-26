"use client";
// Generated from icons/motion/alarm-clock-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlarmClockMinus as AlarmClockMinusStatic } from "@/registry/default/components/icons/alarm-clock-minus";

export const AlarmClockMinus = /* @__PURE__ */ createAnimatedIcon(AlarmClockMinusStatic, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [5],
      origin: [12, 13],
      run: [
        [0],
        [0.12, -1.6, 0.8],
        [0.24, -0.9, -0.6],
        [0.38, 1.6, 0.8],
        [0.5, 0.2, -2],
        [0.56, 0.2, -2],
        [0.64, 0, 2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.097, 0, -1.1],
        [0.2037],
        [0.3104, 0, -1.1],
        [0.4268],
        [0.582],
        [0.679, 0, 1.1],
        [0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.03],
        [0.127, 0, -1.1],
        [0.2337],
        [0.3404, 0, -1.1],
        [0.4568],
        [0.612],
        [0.709, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 3, 4],
      origin: [12, 21],
      run: [
        [0],
        [0.58],
        [0.68, 0, 0, 0, 1.05, 0.9],
        [0.78, 0, 0, 0, 1.04, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { AlarmClockMinus as AlarmClockMinusIcon };
