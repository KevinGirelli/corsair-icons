"use client";
// Generated from icons/motion/film.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Film as FilmStatic } from "@/registry/default/components/icons/film";

export const Film = /* @__PURE__ */ createAnimatedIcon(FilmStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2, 3, 4, 6, 7],
      run: [
        [0],
        [0.14, 0, -2.2, 0, 1, 1, 0],
        [0.16, 0, 2.4, 0, 1, 1, 0],
        [0.34],
        [0.46, 0, -2.2, 0, 1, 1, 0],
        [0.48, 0, 2.4, 0, 1, 1, 0],
        [0.68, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 1, 5],
      run: [
        [0],
        [0.1, 0, -1],
        [0.26],
        [0.42, 0, -1],
        [0.6, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Film as FilmIcon };
