// Generated from icons/regular/fullscreen.svg. Edit the SVG instead.
import { Path, Rect } from "react-native-svg";

import { createIcon } from "@/registry/native/components/icons/icon";

export const Fullscreen = /* @__PURE__ */ createIcon("fullscreen", {
  regular: (
    <>
      <Path d="M3 7V5a2 2 0 0 1 2-2h2" />
      <Path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <Path d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <Path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <Rect x="7" y="8" width="10" height="8" rx="1" />
    </>
  ),
  sharp: (
    <>
      <Path d="M3 7L3 3L7 3" />
      <Path d="M17 3L21 3L21 7" />
      <Path d="M21 17L21 21L17 21" />
      <Path d="M7 21L3 21L3 17" />
      <Rect x="7" y="8" width="10" height="8" />
    </>
  ),
});
export { Fullscreen as FullscreenIcon };
