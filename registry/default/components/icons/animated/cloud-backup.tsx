"use client";
// Generated from icons/motion/cloud-backup.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CloudBackup as CloudBackupStatic } from "@/registry/default/components/icons/cloud-backup";

export const CloudBackup = /* @__PURE__ */ createAnimatedIcon(CloudBackupStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [12.4, 16.2],
      run: [
        [0],
        [0.12, 0, 0, 12],
        [0.28, 0, 0, 12],
        [0.39, 0.4, 0, -12],
        [0.53, 0.4, 0, -12],
        [0.66, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [12, 9],
      run: [
        [0],
        [0.1],
        [0.18, -0.6, -1.1, 0, 0.97],
        [0.27, 0.9, -1.1, 0, 0.97],
        [0.36, -0.4, -0.6, 0, 0.98],
        [0.48, 0, -1.8, 0, 1.04],
        [0.64, 0, 0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { CloudBackup as CloudBackupIcon };
