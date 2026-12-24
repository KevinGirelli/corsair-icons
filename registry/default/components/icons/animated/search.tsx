"use client";
// Generated from icons/motion/search.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Search as SearchStatic } from "@/registry/default/components/icons/search";

export const Search = /* @__PURE__ */ createAnimatedIcon(SearchStatic, {
  duration: 600,
  easing: "linear",
  cycle: 1800,
  tracks: [
    {
      run: [
        [0],
        [0.1, 0, -1.5],
        [0.1938, 1.06, -1.06],
        [0.2875, 1.5],
        [0.3813, 1.06, 1.06],
        [0.475, 0, 1.5],
        [0.5688, -1.06, 1.06],
        [0.6625, -1.5],
        [0.7563, -1.06, -1.06],
        [0.85, 0, -1.5],
        [1],
      ],
    },
  ],
});
export { Search as SearchIcon };
