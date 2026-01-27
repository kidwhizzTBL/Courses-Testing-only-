import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	useCurrentFrame,
	spring,
	useVideoConfig,
} from 'remotion';
import {colors} from '../styles';

const metrics = [
	{value: '80%', label: 'Reduction in HR query response time', color: colors.green},
	{value: '65%', label: 'Decrease in repetitive HR tickets', color: colors.blue},
	{value: '24/7', label: 'Always-on employee support availability', color: colors.violet},
	{value: '4.8/5', label: 'Employee satisfaction rating', color: colors.pink},
];

export const MetricsScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const labelOpacity = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
	const headingSpring = spring({frame: frame - 5, fps, from: 0, to: 1, durationInFrames: 18});

	return (
		<AbsoluteFill
			style={{
				background: 'radial-gradient(ellipse at 60% 40%, #0a1628 0%, #0a0a1a 70%)',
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
				IMPACT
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
				Measurable Results
			</h2>

			<div style={{display: 'flex', gap: 36, justifyContent: 'center'}}>
				{metrics.map((m, i) => {
					const delay = 12 + i * 8;
					const s = spring({frame: frame - delay, fps, from: 0, to: 1, durationInFrames: 20});
					return (
						<div
							key={i}
							style={{
								textAlign: 'center',
								padding: '40px 28px',
								background: 'rgba(255,255,255,0.03)',
								border: '1px solid rgba(255,255,255,0.06)',
								borderRadius: 20,
								width: 230,
								opacity: s,
								transform: `scale(${interpolate(s, [0, 1], [0.8, 1])})`,
							}}
						>
							<div
								style={{
									fontSize: 56,
									fontWeight: 800,
									color: m.color,
									marginBottom: 12,
								}}
							>
								{m.value}
							</div>
							<div style={{fontSize: 16, color: colors.textSecondary, lineHeight: 1.4}}>
								{m.label}
							</div>
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
