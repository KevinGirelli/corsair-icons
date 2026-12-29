"use client";
// Generated from icons/motion/train-front-tunnel.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TrainFrontTunnel as TrainFrontTunnelStatic } from "@/registry/default/components/icons/train-front-tunnel";

export const TrainFrontTunnel = /* @__PURE__ */ createAnimatedIcon(TrainFrontTunnelStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3, 4, 5, 6],
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.02],
        [0.23, 0, 0, 0, 0.94],
        [0.35, 0, 0, 0, 1.025],
        [0.48, 0, -0.6, 0, 0.9],
        [0.66, 0, 0, 0, 1.09],
        [0.82, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.36],
        [0.48, 0, 0, 0, 0.98],
        [0.66, 0, -1, 0, 1.05],
        [0.8, 0, 0, 0, 0.99, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.48, 0, -1],
        [0.58, 0, 0, 3],
        [0.67, 0, 0, -3],
        [0.77, 0, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
  ],
});
export { TrainFrontTunnel as TrainFrontTunnelIcon };
