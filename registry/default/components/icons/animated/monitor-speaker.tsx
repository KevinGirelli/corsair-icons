"use client";
// Generated from icons/motion/monitor-speaker.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MonitorSpeaker as MonitorSpeakerStatic } from "@/registry/default/components/icons/monitor-speaker";

export const MonitorSpeaker = /* @__PURE__ */ createAnimatedIcon(MonitorSpeakerStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2, 1],
      origin: [17, 20],
      run: [
        [0],
        [0.08, 0, -1],
        [0.16, 0, 0.8],
        [0.24, 0, -1],
        [0.32, 0, 0.8],
        [0.4, 0, -1],
        [0.48, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [4],
      origin: [17, 15],
      run: [
        [0],
        [0.08, 0, -1, 0, 1.2],
        [0.16, 0, 0.8, 0, 0.85],
        [0.24, 0, -1, 0, 1.2],
        [0.32, 0, 0.8, 0, 0.85],
        [0.4, 0, -1, 0, 1.2],
        [0.48, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 3],
      origin: [2, 20],
      run: [
        [0],
        [0.06],
        [0.24, -1.1, 0, -6.5],
        [0.56, -1.1, 0, -6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MonitorSpeaker as MonitorSpeakerIcon };
