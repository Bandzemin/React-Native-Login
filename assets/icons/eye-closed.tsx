import * as React from "react";
import Svg, { Path } from "react-native-svg";

export const EyeClosed = (props: any) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <Path
      d="M2 2L22 22"
      stroke="gray"
      strokeWidth={2}
      strokeLinecap="round"
    />
    <Path
      d="M6.712 6.723C3.664 8.295 2 12 2 12s4 7 10 7c2.04 0 3.87-.727 5.288-1.723M12 5c4 0 7.348 2.667 9.288 4.723L22 12s-4 7-10 7a9.49 9.49 0 01-1.611-.138"
      stroke="gray"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const EyeOpened = (props: any) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <Path
      d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
      stroke="gray"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M12 15a3 3 0 100-6 3 3 0 000 6z"
      stroke="gray"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);