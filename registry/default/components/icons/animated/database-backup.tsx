"use client";
// Generated from icons/motion/database-backup.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DatabaseBackup as DatabaseBackupStatic } from "@/registry/default/components/icons/database-backup";

export const DatabaseBackup = /* @__PURE__ */ createAnimatedIcon(DatabaseBackupStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3],
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, -0.7, 2],
        [0.23, 0, 0.2],
        [0.35, 0, -0.9, 3],
        [0.48, 0, 0, 1],
        [0.63, 0, -1.7, -4],
        [0.77, 0, 0.2, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [12, 5],
      run: [
        [0],
        [0.12, 0.593, -0.69, 2],
        [0.23, 0, 0.2],
        [0.35, 0.89, -0.877, 6],
        [0.48, 0.297, 0.003, 2],
        [0.63, -1.186, -1.659, -7],
        [0.77, 0.593, 0.21, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [4, 5],
      origin: [17.2, 17],
      run: [
        [0],
        [0.12, 0, 0.5, 9],
        [0.23, 0, 0.4, 6],
        [0.35, 0.4, 0.8, 12],
        [0.48, 0.4, 0.8, 10],
        [0.63, 0, 0, -13],
        [0.77, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.7],
    },
  ],
});
export { DatabaseBackup as DatabaseBackupIcon };
