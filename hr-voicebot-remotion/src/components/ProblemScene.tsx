import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	useCurrentFrame,
	spring,
	useVideoConfig,
} from 'remotion';
import {colors} from '../styles';

const painPoints = [
	{stat: '70%', text: 'of HR time spent answering repetitive employee queries', icon: '\u23F0'},
	{stat: '48hrs', text: 'average response time for routine HR requests', icon: '\u231B'},
	{stat: '3.2x', text: 'increase in employee complaints due to delayed responses', icon: '\u26A0\uFE0F'},
];

export const ProblemScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const labelOpacity = interpolate(frame, [0, 15], [0, 1], {extrapolateRight: 'clamp'});
	const headingSpring = spring({frame: frame - 5, fps, from: 0, to: 1, durationInFrames: 20});

	return (
		<AbsoluteFill
			style={{
				background: 'radial-gradient(ellipse at 70% 30%, #1a0a2e 0%, #0a0a1a 70%)',
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily: 'system-ui, -apple-system, sans-serif',
			}}
		>
			{/* Section label */}
			<div
				style={{
					fontSize: 16,
					letterSpacing: 4,
					textTransform: 'uppercase',
					color: colors.pink,
					marginBottom: 18,
					fontWeight: 600,
					opacity: labelOpacity,
				}}
			>
				THE CHALLENGE
			</div>

			{/* Heading */}
			<h2
				style={{
					fontSize: 68,
					fontWeight: 700,
					color: colors.white,
					textAlign: 'center',
					marginBottom: 56,
					opacity: headingSpring,
					transform: `translateY(${interpolate(headingSpring, [0, 1], [30, 0])}px)`,
				}}
			>
				HR Teams Are Overwhelmed
			</h2>

			{/* Pain Point Cards */}
			<div
				style={{
					display: 'flex',
					gap: 32,
					justifyContent: 'center',
				}}
			>
				{painPoints.map((point, i) => {
					const delay = 15 + i * 10;
					const cardSpring = spring({frame: frame - delay, fps, from: 0, to: 1, durationInFrames: 20});
					return (
						<div
							key={i}
							style={{
								background: 'rgba(255,255,255,0.04)',
								border: '1px solid rgba(255,255,255,0.08)',
								borderRadius: 20,
								padding: '36px 32px',
								textAlign: 'center',
								width: 280,
								opacity: cardSpring,
								transform: `translateY(${interpolate(cardSpring, [0, 1], [40, 0])}px)`,
							}}
						>
							<div style={{fontSize: 48, marginBottom: 16}}>{point.icon}</div>
							<div
								style={{
									fontSize: 48,
									fontWeight: 800,
									color: colors.pink,
									marginBottom: 12,
								}}
							>
								{point.stat}
							</div>
							<div
								style={{
									fontSize: 17,
									color: colors.textSecondary,
									lineHeight: 1.5,
								}}
							>
								{point.text}
							</div>
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
