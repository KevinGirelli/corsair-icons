"use client";
// Generated from icons/motion/disc-album.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DiscAlbum as DiscAlbumStatic } from "@/registry/default/components/icons/disc-album";

export const DiscAlbum = /* @__PURE__ */ createAnimatedIcon(DiscAlbumStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, -8],
        [0.46, 0, 0, 7],
        [0.64, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1, 2],
      run: [
        [0],
        [0.12],
        [0.26, -0.7, -1.1],
        [0.38],
        [0.52, 0.7, -1.1],
        [0.66],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { DiscAlbum as DiscAlbumIcon };
