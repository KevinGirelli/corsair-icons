// Generated from icons/regular/credit-card.svg. Edit the SVG instead.
import { Line, Path, Rect } from "react-native-svg";

import { createIcon } from "@/registry/native/components/icons/icon";

export const CreditCard = /* @__PURE__ */ createIcon("credit-card", {
  regular: (
    <>
      <Rect x="2" y="5" width="20" height="14" rx="2" />
      <Line x1="2" y1="10" x2="22" y2="10" />
      <Path d="M6 14h2" />
    </>
  ),
  sharp: (
    <>
      <Rect x="2" y="5" width="20" height="14" />
      <Line x1="2" y1="10" x2="22" y2="10" />
      <Path d="M6 14h2" />
    </>
  ),
  filled: <Path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM2 8h20v4H2zM6 13L8 13A2 2 0 0 1 10 15A2 2 0 0 1 8 17L6 17A2 2 0 0 1 4 15A2 2 0 0 1 6 13z" fillRule="evenodd" />,
  tone: <Rect x="2" y="5" width="20" height="14" rx="2" />,
});
export { CreditCard as CreditCardIcon };
