import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	useCurrentFrame,
	spring,
	useVideoConfig,
} from 'remotion';
import {colors} from '../styles';

export const SolutionIntroScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const avatarSpring = spring({frame, fps, from: 0, to: 1, durationInFrames: 25});
	const titleSpring = spring({frame: frame - 10, fps, from: 0, to: 1, durationInFrames: 20});
	const descOpacity = interpolate(frame, [25, 45], [0, 1], {extrapolateRight: 'clamp'});
	const descY = interpolate(frame, [25, 45], [25, 0], {extrapolateRight: 'clamp'});

	// Ripple effect
	const rippleScale = interpolate(frame % 60, [0, 60], [1, 2.5]);
	const rippleOpacity = interpolate(frame % 60, [0, 60], [0.5, 0]);

	return (
		<AbsoluteFill
			style={{
				background: 'radial-gradient(ellipse at 50% 50%, #0a1628 0%, #0a0a1a 70%)',
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily: 'system-ui, -apple-system, sans-serif',
			}}
		>
			{/* Bot Avatar */}
			<div
				style={{
					width: 160,
					height: 160,
					borderRadius: '50%',
					background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					fontSize: 72,
					marginBottom: 40,
					position: 'relative',
					boxShadow: '0 0 80px rgba(99,102,241,0.3)',
					opacity: avatarSpring,
					transform: `scale(${avatarSpring})`,
				}}
			>
				{/* Ripple */}
				<div
					style={{
						position: 'absolute',
						width: '100%',
						height: '100%',
						borderRadius: '50%',
						border: '2px solid rgba(99,102,241,0.4)',
						transform: `scale(${rippleScale})`,
						opacity: rippleOpacity,
					}}
				/>
				{'\uD83E\uDD16'}
			</div>

			{/* Title */}
			<h2
				style={{
					fontSize: 80,
					fontWeight: 800,
					textAlign: 'center',
					marginBottom: 20,
					background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
					WebkitBackgroundClip: 'text',
					WebkitTextFillColor: 'transparent',
					backgroundClip: 'text',
					opacity: titleSpring,
					transform: `scale(${interpolate(titleSpring, [0, 1], [0.9, 1])})`,
				}}
			>
				Meet Your HR VoiceBot
			</h2>

			{/* Description */}
			<p
				style={{
					fontSize: 26,
					color: colors.textSecondary,
					textAlign: 'center',
					maxWidth: 720,
					lineHeight: 1.6,
					opacity: descOpacity,
					transform: `translateY(${descY}px)`,
				}}
			>
				An AI-powered voice assistant that handles employee HR queries 24/7
				through natural conversation &mdash; via phone call, web chat, or mobile app.
			</p>
		</AbsoluteFill>
	);
};
