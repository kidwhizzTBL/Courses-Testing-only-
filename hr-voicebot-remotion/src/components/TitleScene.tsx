import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	useCurrentFrame,
	spring,
	useVideoConfig,
} from 'remotion';
import {colors} from '../styles';

export const TitleScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const badgeSpring = spring({frame, fps, from: 0, to: 1, durationInFrames: 20});
	const titleSpring = spring({frame: frame - 8, fps, from: 0, to: 1, durationInFrames: 25});
	const subtitleOpacity = interpolate(frame, [20, 40], [0, 1], {extrapolateRight: 'clamp'});
	const subtitleY = interpolate(frame, [20, 40], [30, 0], {extrapolateRight: 'clamp'});

	// Floating orbs
	const orbFloat1 = Math.sin(frame / 30) * 15;
	const orbFloat2 = Math.cos(frame / 25) * 12;

	return (
		<AbsoluteFill
			style={{
				background: 'radial-gradient(ellipse at 30% 50%, #1a1a3e 0%, #0a0a1a 70%)',
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily: 'system-ui, -apple-system, sans-serif',
			}}
		>
			{/* Background orbs */}
			<div
				style={{
					position: 'absolute',
					top: '10%',
					right: '15%',
					width: 400,
					height: 400,
					borderRadius: '50%',
					background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
					transform: `translateY(${orbFloat1}px)`,
				}}
			/>
			<div
				style={{
					position: 'absolute',
					bottom: '5%',
					left: '10%',
					width: 300,
					height: 300,
					borderRadius: '50%',
					background: 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)',
					transform: `translateY(${orbFloat2}px)`,
				}}
			/>

			{/* Badge */}
			<div
				style={{
					display: 'flex',
					alignItems: 'center',
					gap: 10,
					padding: '12px 28px',
					borderRadius: 50,
					background: 'rgba(99,102,241,0.15)',
					border: '1px solid rgba(99,102,241,0.3)',
					fontSize: 16,
					color: colors.indigoLight,
					letterSpacing: 3,
					textTransform: 'uppercase',
					marginBottom: 40,
					opacity: badgeSpring,
					transform: `scale(${badgeSpring})`,
				}}
			>
				AI-POWERED SOLUTION
			</div>

			{/* Main Title */}
			<h1
				style={{
					fontSize: 120,
					fontWeight: 800,
					lineHeight: 1.05,
					textAlign: 'center',
					marginBottom: 30,
					background: 'linear-gradient(135deg, #ffffff 0%, #a5b4fc 50%, #06b6d4 100%)',
					WebkitBackgroundClip: 'text',
					WebkitTextFillColor: 'transparent',
					backgroundClip: 'text',
					opacity: titleSpring,
					transform: `scale(${interpolate(titleSpring, [0, 1], [0.85, 1])})`,
				}}
			>
				HR VoiceBot
			</h1>

			{/* Subtitle */}
			<p
				style={{
					fontSize: 30,
					color: colors.textSecondary,
					textAlign: 'center',
					maxWidth: 750,
					lineHeight: 1.5,
					fontWeight: 300,
					opacity: subtitleOpacity,
					transform: `translateY(${subtitleY}px)`,
				}}
			>
				Transforming Human Resources with Conversational AI.
				Your always-available, intelligent HR assistant.
			</p>
		</AbsoluteFill>
	);
};
