"use client";
// Generated from icons/motion/webhook-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WebhookOff as WebhookOffStatic } from "@/registry/default/components/icons/webhook-off";

export const WebhookOff = /* @__PURE__ */ createAnimatedIcon(WebhookOffStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 4, 5],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 1.241, -1.157, 2],
        [0.23, -0.4, 0.4],
        [0.35, -0.379, 0.42, -3],
        [0.47, -0.458, 0.333, 9],
        [0.57, -0.333, 0.458, -9],
        [0.72, 1.156, -1.041, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0, 2, 3, 6],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 2],
        [0.23],
        [0.35, -0.946, 1.051, -3],
        [0.47, 0, 0, 9],
        [0.57, 0, 0, -9],
        [0.72, -0.946, 0.852, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { WebhookOff as WebhookOffIcon };
