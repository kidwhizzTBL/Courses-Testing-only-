import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate} from 'remotion';
import {TitleScene} from './components/TitleScene';
import {ProblemScene} from './components/ProblemScene';
import {SolutionIntroScene} from './components/SolutionIntroScene';
import {FeaturesScene} from './components/FeaturesScene';
import {HowItWorksScene} from './components/HowItWorksScene';
import {ChatDemoScene} from './components/ChatDemoScene';
import {UseCasesScene} from './components/UseCasesScene';
import {MetricsScene} from './components/MetricsScene';
import {TechStackScene} from './components/TechStackScene';
import {CTAScene} from './components/CTAScene';

// Each scene duration in frames (at 30fps)
// 90 frames = 3 seconds per scene, 900 total = 30 seconds video
const SCENE_DURATION = 90;
const TRANSITION = 15; // 0.5s crossfade

interface TransitionWrapperProps {
	children: React.ReactNode;
	durationInFrames: number;
}

const TransitionWrapper: React.FC<TransitionWrapperProps> = ({children, durationInFrames}) => {
	const frame = useCurrentFrame();

	const fadeIn = interpolate(frame, [0, TRANSITION], [0, 1], {
		extrapolateRight: 'clamp',
	});
	const fadeOut = interpolate(
		frame,
		[durationInFrames - TRANSITION, durationInFrames],
		[1, 0],
		{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
	);

	const opacity = Math.min(fadeIn, fadeOut);

	return (
		<AbsoluteFill style={{opacity}}>
			{children}
		</AbsoluteFill>
	);
};

export const HRVoiceBotVideo: React.FC = () => {
	const scenes = [
		TitleScene,
		ProblemScene,
		SolutionIntroScene,
		FeaturesScene,
		HowItWorksScene,
		ChatDemoScene,
		UseCasesScene,
		MetricsScene,
		TechStackScene,
		CTAScene,
	];

	return (
		<AbsoluteFill style={{backgroundColor: '#0a0a1a'}}>
			{scenes.map((SceneComponent, i) => (
				<Sequence
					key={i}
					from={i * SCENE_DURATION}
					durationInFrames={SCENE_DURATION}
					name={`Scene ${i + 1}`}
				>
					<TransitionWrapper durationInFrames={SCENE_DURATION}>
						<SceneComponent />
					</TransitionWrapper>
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
