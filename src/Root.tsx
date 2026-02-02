import React from "react";
import { Composition } from "remotion";
import { DataArchitecture } from "./DataArchitecture";

// Total duration calculation:
// Title(150) + Overview(150) + 6 phases(180*6) + Orchestration(180) + Insights(180) + Closing(150)
// With 10 transitions of 20 frame overlaps = 200 frames saved
// = 150 + 150 + 1080 + 180 + 180 + 150 - 200 = 1690 frames
// At 30fps = ~56 seconds
const TOTAL_DURATION = 1690;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DataArchitecture"
        component={DataArchitecture}
        durationInFrames={TOTAL_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
