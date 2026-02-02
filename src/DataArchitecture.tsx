import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { TitleScene } from "./components/TitleScene";
import { OverviewDiagramScene } from "./components/OverviewDiagramScene";
import { SourcesScene } from "./components/SourcesScene";
import { IngestionScene } from "./components/IngestionScene";
import { StorageScene } from "./components/StorageScene";
import { HistoricalScene } from "./components/HistoricalScene";
import { PredictiveScene } from "./components/PredictiveScene";
import { OutputScene } from "./components/OutputScene";
import { OrchestrationScene } from "./components/OrchestrationScene";
import { InsightsScene } from "./components/InsightsScene";
import { ClosingScene } from "./components/ClosingScene";
import { TransitionWipe } from "./components/TransitionWipe";
import { PHASE_COLORS } from "./styles";

// Scene durations in frames (at 30fps)
const TITLE_DURATION = 150; // 5s
const OVERVIEW_DURATION = 150; // 5s
const PHASE_DURATION = 180; // 6s each
const ORCHESTRATION_DURATION = 180; // 6s
const INSIGHTS_DURATION = 180; // 6s
const CLOSING_DURATION = 150; // 5s
const TRANSITION_DURATION = 20; // ~0.67s overlap

export const DataArchitecture: React.FC = () => {
  // Calculate start frames for each scene
  let offset = 0;

  const scenes: {
    from: number;
    duration: number;
    component: React.ReactNode;
    transitionColor?: string;
  }[] = [];

  // 1. Title
  scenes.push({
    from: offset,
    duration: TITLE_DURATION,
    component: <TitleScene />,
    transitionColor: "#06b6d4",
  });
  offset += TITLE_DURATION - TRANSITION_DURATION;

  // 2. Overview Diagram
  scenes.push({
    from: offset,
    duration: OVERVIEW_DURATION,
    component: <OverviewDiagramScene />,
    transitionColor: "#3b82f6",
  });
  offset += OVERVIEW_DURATION - TRANSITION_DURATION;

  // 3. Sources
  scenes.push({
    from: offset,
    duration: PHASE_DURATION,
    component: <SourcesScene />,
    transitionColor: PHASE_COLORS.sources,
  });
  offset += PHASE_DURATION - TRANSITION_DURATION;

  // 4. Ingestion & Transformation
  scenes.push({
    from: offset,
    duration: PHASE_DURATION,
    component: <IngestionScene />,
    transitionColor: PHASE_COLORS.ingestion,
  });
  offset += PHASE_DURATION - TRANSITION_DURATION;

  // 5. Storage
  scenes.push({
    from: offset,
    duration: PHASE_DURATION,
    component: <StorageScene />,
    transitionColor: PHASE_COLORS.storage,
  });
  offset += PHASE_DURATION - TRANSITION_DURATION;

  // 6. Historical Query & Processing
  scenes.push({
    from: offset,
    duration: PHASE_DURATION,
    component: <HistoricalScene />,
    transitionColor: PHASE_COLORS.historical,
  });
  offset += PHASE_DURATION - TRANSITION_DURATION;

  // 7. Predictive Query & Processing
  scenes.push({
    from: offset,
    duration: PHASE_DURATION,
    component: <PredictiveScene />,
    transitionColor: PHASE_COLORS.predictive,
  });
  offset += PHASE_DURATION - TRANSITION_DURATION;

  // 8. Output
  scenes.push({
    from: offset,
    duration: PHASE_DURATION,
    component: <OutputScene />,
    transitionColor: PHASE_COLORS.output,
  });
  offset += PHASE_DURATION - TRANSITION_DURATION;

  // 9. Orchestration
  scenes.push({
    from: offset,
    duration: ORCHESTRATION_DURATION,
    component: <OrchestrationScene />,
    transitionColor: PHASE_COLORS.orchestration,
  });
  offset += ORCHESTRATION_DURATION - TRANSITION_DURATION;

  // 10. Key Insights
  scenes.push({
    from: offset,
    duration: INSIGHTS_DURATION,
    component: <InsightsScene />,
    transitionColor: "#ef4444",
  });
  offset += INSIGHTS_DURATION - TRANSITION_DURATION;

  // 11. Closing
  scenes.push({
    from: offset,
    duration: CLOSING_DURATION,
    component: <ClosingScene />,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0e1a" }}>
      {scenes.map((scene, i) => (
        <React.Fragment key={i}>
          <Sequence from={scene.from} durationInFrames={scene.duration}>
            {scene.component}
          </Sequence>

          {/* Add transition wipe between scenes */}
          {scene.transitionColor && i < scenes.length - 1 && (
            <Sequence
              from={scene.from + scene.duration - TRANSITION_DURATION}
              durationInFrames={TRANSITION_DURATION + 10}
            >
              <TransitionWipe color={scene.transitionColor} />
            </Sequence>
          )}
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};
