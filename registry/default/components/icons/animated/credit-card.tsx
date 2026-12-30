"use client";
// Generated from icons/motion/credit-card.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CreditCard as CreditCardStatic } from "@/registry/default/components/icons/credit-card";

export const CreditCard = /* @__PURE__ */ createAnimatedIcon(CreditCardStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.24, -1.6, 0, -7],
        [0.5, 2.2, -0.4, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [5, 14],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1, 0],
        [0.52, 0, 0, 0, 0.3, 1, 0],
        [0.55, 0, 0, 0, 0.4, 1],
        [0.72, 0, 0, 0, 2.2, 1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
  still: ["filled"],
  ...{
    styles: {
      filled: {
        tracks: [
          {
            origin: [12, 12],
            run: [
              [0],
              [0.24, -1.6, 0, -7],
              [0.5, 2.2, -0.4, 5],
              [1],
            ],
            easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
          },
          {
            parts: [1],
            origin: [2, 12],
            run: [
              [0, 7.6, 3, 180, 0.274, 1, 0],
              [0.12, 7.6, 3, 180, 0.274, 1],
              [0.52, 7.6, 3, 180, 0.274, 1],
              [0.72, 7.6, 3, 180, 0, 1],
              [1, 7.6, 3, 180, 0, 1, 0],
            ],
            easing: ["linear", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)"],
          },
        ],
        add: [
          [
            "path",
            { d: "M2 11.4h18v1.2h-18z", opacity: "0" },
          ],
        ],
      },
    },
  },
});
export { CreditCard as CreditCardIcon };
