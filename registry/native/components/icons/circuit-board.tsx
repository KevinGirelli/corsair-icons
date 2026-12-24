// Generated from icons/regular/circuit-board.svg. Edit the SVG instead.
import { Circle, Path, Rect } from "react-native-svg";

import { createIcon } from "@/registry/native/components/icons/icon";

export const CircuitBoard = /* @__PURE__ */ createIcon("circuit-board", {
  regular: (
    <>
      <Rect x="3" y="3" width="18" height="18" rx="2" />
      <Path d="M11 9h4a2 2 0 0 0 2-2V3" />
      <Circle cx="9" cy="9" r="2" />
      <Path d="M7 21v-4a2 2 0 0 1 2-2h4" />
      <Circle cx="15" cy="15" r="2" />
    </>
  ),
  sharp: (
    <>
      <Rect x="3" y="3" width="18" height="18" />
      <Path d="M11 9L17 9L17 3" />
      <Circle cx="9" cy="9" r="2" />
      <Path d="M7 21L7 15L13 15" />
      <Circle cx="15" cy="15" r="2" />
    </>
  ),
});
export { CircuitBoard as CircuitBoardIcon };
