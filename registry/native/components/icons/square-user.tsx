// Generated from icons/regular/square-user.svg. Edit the SVG instead.
import { Circle, Path, Rect } from "react-native-svg";

import { createIcon } from "@/registry/native/components/icons/icon";

export const SquareUser = /* @__PURE__ */ createIcon("square-user", {
  regular: (
    <>
      <Rect x="3" y="3" width="18" height="18" rx="2" />
      <Circle cx="12" cy="10" r="3" />
      <Path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
    </>
  ),
  sharp: (
    <>
      <Rect x="3" y="3" width="18" height="18" />
      <Circle cx="12" cy="10" r="3" />
      <Path d="M7 21L7 17L17 17L17 21" />
    </>
  ),
});
export { SquareUser as SquareUserIcon };
