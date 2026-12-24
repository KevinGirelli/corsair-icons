"use client";
// Generated from icons/motion/search.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Search as SearchStatic } from "@/registry/default/components/icons/search";

export const Search = /* @__PURE__ */ createAnimatedIcon(SearchStatic, {
  archetype: "custom",
  duration: 600,
  easing: "linear",
  cycle: 1800,
  tracks: [
    {
      run: [
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0%, -6.25%) rotate(0deg) scale(1)", opacity: 1, offset: 0.1 },
        { transform: "translate(4.4167%, -4.4167%) rotate(0deg) scale(1)", opacity: 1, offset: 0.1938 },
        { transform: "translate(6.25%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0.2875 },
        { transform: "translate(4.4167%, 4.4167%) rotate(0deg) scale(1)", opacity: 1, offset: 0.3813 },
        { transform: "translate(0%, 6.25%) rotate(0deg) scale(1)", opacity: 1, offset: 0.475 },
        { transform: "translate(-4.4167%, 4.4167%) rotate(0deg) scale(1)", opacity: 1, offset: 0.5688 },
        { transform: "translate(-6.25%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0.6625 },
        { transform: "translate(-4.4167%, -4.4167%) rotate(0deg) scale(1)", opacity: 1, offset: 0.7563 },
        { transform: "translate(0%, -6.25%) rotate(0deg) scale(1)", opacity: 1, offset: 0.85 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Search as SearchIcon };
