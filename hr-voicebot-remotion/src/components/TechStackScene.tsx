import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	useCurrentFrame,
	spring,
	useVideoConfig,
} from 'remotion';
import {colors} from '../styles';

const techRows = [
	[
		{icon: '\u2601\uFE0F', name: 'Azure Cognitive Services'},
		{icon: '\uD83E\uDD16', name: 'OpenAI GPT-4'},
		{icon: '\uD83D\uDD0A', name: 'Azure Speech Services'},
	],
	[
		{icon: '\uD83D\uDEE0\uFE0F', name: 'SAP SuccessFactors API'},
		{icon: '\uD83D\uDCCA', name: 'Power BI Analytics'},
		{icon: '\u26A1', name: 'Azure Functions'},
	],
	[
		{icon: '\uD83D\uDD10', name: 'Azure AD SSO'},
		{icon: '\uD83D\uDCAC', name: 'Microsoft Teams Integration'},
	],
];

export const TechStackScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const labelOpacity = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
	const headingSpring = spring({frame: frame - 5, fps, from: 0, to: 1, durationInFrames: 18});

	return (
		<AbsoluteFill
			style={{
				background: 'radial-gradient(ellipse at 40% 60%, #1a1a3e 0%, #0a0a1a 70%)',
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
				TECHNOLOGY
			</div>
			<h2
				style={{
					fontSize: 64,
					fontWeight: 700,
					color: colors.white,
					textAlign: 'center',
					marginBottom: 50,
					opacity: headingSpring,
					transform: `translateY(${interpolate(headingSpring, [0, 1], [25, 0])}px)`,
				}}
			>
				Built With Best-in-Class Tech
			</h2>

			<div style={{display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center'}}>
				{techRows.map((row, ri) => {
					const rowDelay = 12 + ri * 8;
					const rowSpring = spring({frame: frame - rowDelay, fps, from: 0, to: 1, durationInFrames: 18});
					return (
						<div
							key={ri}
							style={{
								display: 'flex',
								gap: 20,
								justifyContent: 'center',
								opacity: rowSpring,
								transform: `translateY(${interpolate(rowSpring, [0, 1], [20, 0])}px)`,
							}}
						>
							{row.map((tech, ti) => (
								<div
									key={ti}
									style={{
										display: 'flex',
										alignItems: 'center',
										gap: 12,
										padding: '16px 28px',
										background: 'rgba(255,255,255,0.04)',
										border: '1px solid rgba(255,255,255,0.08)',
										borderRadius: 14,
										fontSize: 17,
										fontWeight: 500,
										color: colors.white,
									}}
								>
									<span style={{fontSize: 26}}>{tech.icon}</span>
									{tech.name}
								</div>
							))}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
