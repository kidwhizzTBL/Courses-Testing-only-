import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	useCurrentFrame,
	spring,
	useVideoConfig,
} from 'remotion';
import {colors} from '../styles';

export const CTAScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const avatarSpring = spring({frame, fps, from: 0, to: 1, durationInFrames: 22});
	const titleSpring = spring({frame: frame - 8, fps, from: 0, to: 1, durationInFrames: 20});
	const descOpacity = interpolate(frame, [20, 38], [0, 1], {extrapolateRight: 'clamp'});
	const descY = interpolate(frame, [20, 38], [20, 0], {extrapolateRight: 'clamp'});
	const btnOpacity = interpolate(frame, [32, 48], [0, 1], {extrapolateRight: 'clamp'});
	const btnY = interpolate(frame, [32, 48], [20, 0], {extrapolateRight: 'clamp'});

	const rippleScale = interpolate(frame % 50, [0, 50], [1, 2.2]);
	const rippleOpacity = interpolate(frame % 50, [0, 50], [0.4, 0]);

	return (
		<AbsoluteFill
			style={{
				background: 'radial-gradient(ellipse at 50% 50%, #1a1a3e 0%, #0a0a1a 70%)',
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily: 'system-ui, -apple-system, sans-serif',
			}}
		>
			{/* Bot Avatar */}
			<div
				style={{
					width: 120,
					height: 120,
					borderRadius: '50%',
					background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					fontSize: 52,
					marginBottom: 36,
					position: 'relative',
					boxShadow: '0 0 60px rgba(99,102,241,0.3)',
					opacity: avatarSpring,
					transform: `scale(${avatarSpring})`,
				}}
			>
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
					fontSize: 72,
					fontWeight: 800,
					textAlign: 'center',
					marginBottom: 24,
					background: 'linear-gradient(135deg, #6366f1, #06b6d4, #8b5cf6)',
					WebkitBackgroundClip: 'text',
					WebkitTextFillColor: 'transparent',
					backgroundClip: 'text',
					opacity: titleSpring,
					transform: `scale(${interpolate(titleSpring, [0, 1], [0.9, 1])})`,
				}}
			>
				Ready to Transform Your HR?
			</h2>

			{/* Description */}
			<p
				style={{
					fontSize: 24,
					color: colors.textSecondary,
					textAlign: 'center',
					maxWidth: 620,
					lineHeight: 1.6,
					marginBottom: 44,
					opacity: descOpacity,
					transform: `translateY(${descY}px)`,
				}}
			>
				Empower your workforce with an AI assistant that never sleeps,
				never forgets, and keeps getting smarter.
			</p>

			{/* Buttons */}
			<div
				style={{
					display: 'flex',
					gap: 20,
					opacity: btnOpacity,
					transform: `translateY(${btnY}px)`,
				}}
			>
				<div
					style={{
						padding: '18px 42px',
						borderRadius: 14,
						fontSize: 18,
						fontWeight: 600,
						background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
						color: colors.white,
						boxShadow: '0 0 40px rgba(99,102,241,0.3)',
					}}
				>
					Schedule a Demo
				</div>
				<div
					style={{
						padding: '18px 42px',
						borderRadius: 14,
						fontSize: 18,
						fontWeight: 600,
						background: 'rgba(255,255,255,0.08)',
						color: colors.white,
						border: '1px solid rgba(255,255,255,0.2)',
					}}
				>
					Download Brochure
				</div>
			</div>
		</AbsoluteFill>
	);
};
