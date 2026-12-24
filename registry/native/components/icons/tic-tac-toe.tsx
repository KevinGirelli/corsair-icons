// Generated from icons/regular/tic-tac-toe.svg. Edit the SVG instead.
import { Circle, Path } from "react-native-svg";

import { createIcon } from "@/registry/native/components/icons/icon";

export const TicTacToe = /* @__PURE__ */ createIcon("tic-tac-toe", {
  regular: (
    <>
      <Path d="M12 2v20" />
      <Path d="m21 16-5 5" />
      <Path d="m21 21-5-5" />
      <Path d="M22 12H2" />
      <Path d="M8 3 3 8" />
      <Path d="M8 8 3 3" />
      <Circle cx="18.5" cy="5.5" r="2.5" />
      <Circle cx="5.5" cy="18.5" r="2.5" />
    </>
  ),
  sharp: true,
});
export { TicTacToe as TicTacToeIcon };
