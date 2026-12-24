"use client";
// Generated from icons/motion/folder.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Folder as FolderStatic } from "@/registry/default/components/icons/folder";

export const Folder = /* @__PURE__ */ createAnimatedIcon(FolderStatic, {
  archetype: "custom",
  duration: 400,
  easing: "ease-in-out",
  cycle: 1200,
  tracks: [
    {
      origin: [12, 20],
      run: [
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1.04, 0.9)", opacity: 1, offset: 0.35 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(0.98, 1.05)", opacity: 1, offset: 0.7 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Folder as FolderIcon };
