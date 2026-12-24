"use client";
// Generated from icons/motion/waypoints.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Waypoints as WaypointsStatic } from "@/registry/default/components/icons/waypoints";

export const Waypoints = /* @__PURE__ */ createAnimatedIcon(WaypointsStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [10.586, 5.414],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.1, 0, 0, 0, 0.15, 0.15, 0],
        [0.12, 0, 0, 0, 0.2],
        [0.26],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [6, 12],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.3, 0, 0, 0, 0.15, 0.15, 0],
        [0.32, 0, 0, 0, 0.2],
        [0.46],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [1],
      origin: [18.586, 13.414],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.5, 0, 0, 0, 0.15, 0.15, 0],
        [0.52, 0, 0, 0, 0.2],
        [0.66],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [4],
      origin: "center",
      run: [
        [0],
        [0.144, 0, 0, 0, 1.3],
        [0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [6],
      origin: "center",
      run: [
        [0],
        [0.2],
        [0.344, 0, 0, 0, 1.3],
        [0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [5],
      origin: "center",
      run: [
        [0],
        [0.4],
        [0.544, 0, 0, 0, 1.3],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: "center",
      run: [
        [0],
        [0.6],
        [0.744, 0, 0, 0, 1.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Waypoints as WaypointsIcon };
