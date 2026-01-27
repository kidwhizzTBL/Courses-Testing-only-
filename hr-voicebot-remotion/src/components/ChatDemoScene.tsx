import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	useCurrentFrame,
	spring,
	useVideoConfig,
} from 'remotion';
import {colors} from '../styles';

const messages = [
	{type: 'bot', text: "Hi! I'm your HR VoiceBot. How can I help you today?"},
	{type: 'user', text: 'How many vacation days do I have left?'},
	{type: 'bot', text: "You have 12 vacation days remaining for 2026. You've used 8 days so far. Would you like to submit a leave request?"},
	{type: 'user', text: "Yes, I'd like to take next Friday off."},
	{type: 'bot', text: "Done! I've submitted a leave request for Friday, Feb 6th. Your manager Sarah will be notified. Anything else?"},
];

export const ChatDemoScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const headerSpring = spring({frame, fps, from: 0, to: 1, durationInFrames: 18});

	// Voice bars
	const voiceBars = Array.from({length: 7}, (_, i) => {
		const barHeight = 8 + Math.sin((frame + i * 5) / 6) * 16;
		return barHeight;
	});

	return (
		<AbsoluteFill
			style={{
				background: 'radial-gradient(ellipse at 50% 50%, #0a1628 0%, #0a0a1a 70%)',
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
					opacity: interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'}),
				}}
			>
				LIVE DEMO
			</div>
			<h2
				style={{
					fontSize: 48,
					fontWeight: 700,
					color: colors.white,
					textAlign: 'center',
					marginBottom: 32,
					opacity: headerSpring,
				}}
			>
				Conversation in Action
			</h2>

			{/* Chat Window */}
			<div
				style={{
					width: 620,
					background: 'rgba(255,255,255,0.03)',
					border: '1px solid rgba(255,255,255,0.1)',
					borderRadius: 24,
					overflow: 'hidden',
					opacity: headerSpring,
					transform: `scale(${interpolate(headerSpring, [0, 1], [0.95, 1])})`,
				}}
			>
				{/* Chat Header */}
				<div
					style={{
						padding: '16px 28px',
						background: 'rgba(99,102,241,0.15)',
						borderBottom: '1px solid rgba(255,255,255,0.08)',
						display: 'flex',
						alignItems: 'center',
						gap: 14,
					}}
				>
					<div
						style={{
							width: 40,
							height: 40,
							borderRadius: '50%',
							background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: 20,
						}}
					>
						{'\uD83E\uDD16'}
					</div>
					<div>
						<div style={{fontWeight: 600, fontSize: 16, color: colors.white}}>HR VoiceBot</div>
						<div style={{fontSize: 13, color: colors.green}}>Online - Listening</div>
					</div>
				</div>

				{/* Chat Body */}
				<div style={{padding: 28, display: 'flex', flexDirection: 'column', gap: 16, minHeight: 340}}>
					{messages.map((msg, i) => {
						const msgDelay = 15 + i * 20;
						const msgOpacity = interpolate(frame, [msgDelay, msgDelay + 10], [0, 1], {
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
						});
						const msgY = interpolate(frame, [msgDelay, msgDelay + 10], [12, 0], {
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
						});

						const isBot = msg.type === 'bot';
						return (
							<div
								key={i}
								style={{
									maxWidth: '78%',
									padding: '14px 20px',
									borderRadius: 18,
									fontSize: 15,
									lineHeight: 1.5,
									color: colors.white,
									alignSelf: isBot ? 'flex-start' : 'flex-end',
									background: isBot
										? 'rgba(99,102,241,0.2)'
										: 'rgba(255,255,255,0.1)',
									border: isBot
										? '1px solid rgba(99,102,241,0.2)'
										: '1px solid rgba(255,255,255,0.1)',
									borderBottomLeftRadius: isBot ? 4 : 18,
									borderBottomRightRadius: isBot ? 18 : 4,
									opacity: msgOpacity,
									transform: `translateY(${msgY}px)`,
								}}
							>
								{msg.text}
							</div>
						);
					})}
				</div>

				{/* Voice Indicator */}
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: 5,
						justifyContent: 'center',
						padding: 14,
						borderTop: '1px solid rgba(255,255,255,0.06)',
					}}
				>
					{voiceBars.map((h, i) => (
						<div
							key={i}
							style={{
								width: 4,
								height: h,
								background: colors.indigo,
								borderRadius: 2,
							}}
						/>
					))}
				</div>
			</div>
		</AbsoluteFill>
	);
};
