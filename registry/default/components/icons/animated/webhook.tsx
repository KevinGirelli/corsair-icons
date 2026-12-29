"use client";
// Generated from icons/motion/webhook.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Webhook as WebhookStatic } from "@/registry/default/components/icons/webhook";

export const Webhook = /* @__PURE__ */ createAnimatedIcon(WebhookStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [6, 17],
      run: [
        [0],
        [0.12, -0.946, 0.55],
        [0.23, 0.258, -0.15],
        [0.35, -0.776, 1.135, -4],
        [0.47, -0.323, -1.206, 10],
        [0.62, 0.147, 2.303, -14],
        [0.77, -0.506, -0.454, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [12, 6],
      run: [
        [0],
        [0.12, 0, -1.1],
        [0.23, 0, 0.3],
        [0.35, -0.579, -1.28, -4],
        [0.47, 1.163, 0.402, 10],
        [0.62, -2.032, -1.15, -14],
        [0.77, 0.628, -0.173, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: [18, 17],
      run: [
        [0],
        [0.12, 0.946, 0.55],
        [0.23, -0.258, -0.15],
        [0.35, 1.425, 0.142, -4],
        [0.47, -1.014, 0.789, 10],
        [0.62, 2.127, -1.182, -14],
        [0.77, -0.209, 0.622, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Webhook as WebhookIcon };
