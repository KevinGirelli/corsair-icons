// Generated from icons/regular/tablet.svg. Edit the SVG instead.
import { Line, Path, Rect } from "react-native-svg";

import { createIcon } from "@/registry/native/components/icons/icon";

export const Tablet = /* @__PURE__ */ createIcon("tablet", {
  regular: (
    <>
      <Rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
      <Line x1="12" y1="18" x2="12.01" y2="18" />
    </>
  ),
  sharp: (
    <>
      <Rect x="4" y="2" width="16" height="20" />
      <Line x1="12" y1="18" x2="12.01" y2="18" />
    </>
  ),
  filled: <Path d="M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM10 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z" fillRule="evenodd" />,
  tone: <Rect x="4" y="2" width="16" height="20" rx="2" ry="2" />,
});
export { Tablet as TabletIcon };
