import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	useCurrentFrame,
	spring,
	useVideoConfig,
} from 'remotion';
import {colors} from '../styles';

const steps = [
	{num: '1', title: 'Employee Speaks', desc: 'Employee calls or asks a question via voice or text'},
	{num: '2', title: 'AI Processes', desc: 'NLP engine interprets intent and retrieves relevant HR data'},
	{num: '3', title: 'Instant Response', desc: 'Bot responds with accurate, personalized information'},
	{num: '4', title: 'Escalate if Needed', desc: 'Complex cases seamlessly handed off to a human HR agent'},
];

export const HowItWorksScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const labelOpacity = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
	const headingSpring = spring({frame: frame - 5, fps, from: 0, to: 1, durationInFrames: 18});

	return (
		<AbsoluteFill
			style={{
				background: 'radial-gradient(ellipse at 80% 20%, #1a1a3e 0%, #0a0a1a 70%)',
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily: 'system-ui, -apple-system, sans-serif',
			}}
		>
			<div
				style={{
					fontSize: 16,
					letterSpacing: 4,
					textTransform: 'uppercase' as const,
					color: colors.pink,
					marginBottom: 18,
					fontWeight: 600,
					opacity: labelOpacity,
				}}
			>
				WORKFLOW
			</div>
			<h2
				style={{
					fontSize: 64,
					fontWeight: 700,
					color: colors.white,
					textAlign: 'center',
					marginBottom: 56,
					opacity: headingSpring,
					transform: `translateY(${interpolate(headingSpring, [0, 1], [25, 0])}px)`,
				}}
			>
				How It Works
			</h2>

			<div style={{display: 'flex', alignItems: 'flex-start', gap: 20, justifyContent: 'center'}}>
				{steps.map((step, i) => {
					const delay = 12 + i * 10;
					const s = spring({frame: frame - delay, fps, from: 0, to: 1, durationInFrames: 18});
					const arrowOpacity = i < steps.length - 1
						? interpolate(frame, [delay + 10, delay + 18], [0, 1], {extrapolateRight: 'clamp'})
						: 0;

					return (
						<React.Fragment key={i}>
							<div
								style={{
									textAlign: 'center',
									width: 220,
									opacity: s,
									transform: `translateY(${interpolate(s, [0, 1], [30, 0])}px)`,
								}}
							>
								<div
									style={{
										width: 64,
										height: 64,
										borderRadius: '50%',
										background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'center',
										fontSize: 26,
										fontWeight: 700,
										color: colors.white,
										margin: '0 auto 18px',
										boxShadow: '0 0 40px rgba(99,102,241,0.3)',
									}}
								>
									{step.num}
								</div>
								<div style={{fontSize: 19, fontWeight: 600, color: colors.white, marginBottom: 10}}>
									{step.title}
								</div>
								<div style={{fontSize: 14, color: colors.textMuted, lineHeight: 1.5}}>
									{step.desc}
								</div>
							</div>
							{i < steps.length - 1 && (
								<div
									style={{
										fontSize: 28,
										color: 'rgba(99,102,241,0.5)',
										alignSelf: 'center',
										marginTop: -30,
										opacity: arrowOpacity,
									}}
								>
									{'\u2794'}
								</div>
							)}
						</React.Fragment>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
