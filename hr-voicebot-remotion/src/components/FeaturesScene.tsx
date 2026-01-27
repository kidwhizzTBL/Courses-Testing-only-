import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	useCurrentFrame,
	spring,
	useVideoConfig,
} from 'remotion';
import {colors} from '../styles';

const features = [
	{
		icon: '\uD83C\uDF99\uFE0F',
		name: 'Voice-First Interface',
		desc: 'Natural speech recognition and synthesis supporting 40+ languages and dialects',
		accent: '#6366f1',
	},
	{
		icon: '\uD83E\uDDE0',
		name: 'Smart Understanding',
		desc: 'NLP engine that understands context, intent, and employee sentiment',
		accent: '#06b6d4',
	},
	{
		icon: '\uD83D\uDD12',
		name: 'Secure & Compliant',
		desc: 'End-to-end encryption with GDPR, SOC 2, and enterprise compliance built in',
		accent: '#8b5cf6',
	},
	{
		icon: '\uD83D\uDD04',
		name: 'HRIS Integration',
		desc: 'Connects seamlessly with SAP SuccessFactors, Workday, Oracle HCM, and more',
		accent: '#f472b6',
	},
];

export const FeaturesScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const labelOpacity = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
	const headingSpring = spring({frame: frame - 5, fps, from: 0, to: 1, durationInFrames: 18});

	return (
		<AbsoluteFill
			style={{
				background: 'radial-gradient(ellipse at 20% 80%, #0a1628 0%, #0a0a1a 70%)',
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily: 'system-ui, -apple-system, sans-serif',
			}}
		>
			<div style={{...labelStyle, opacity: labelOpacity}}>CAPABILITIES</div>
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
				Key Features
			</h2>

			<div style={{display: 'flex', gap: 28, justifyContent: 'center'}}>
				{features.map((f, i) => {
					const delay = 12 + i * 8;
					const s = spring({frame: frame - delay, fps, from: 0, to: 1, durationInFrames: 18});
					return (
						<div
							key={i}
							style={{
								background: 'rgba(255,255,255,0.03)',
								border: '1px solid rgba(255,255,255,0.06)',
								borderRadius: 20,
								padding: 32,
								width: 250,
								position: 'relative',
								overflow: 'hidden',
								opacity: s,
								transform: `translateY(${interpolate(s, [0, 1], [35, 0])}px)`,
							}}
						>
							{/* Top accent line */}
							<div
								style={{
									position: 'absolute',
									top: 0,
									left: 0,
									right: 0,
									height: 3,
									background: `linear-gradient(90deg, ${f.accent}, transparent)`,
								}}
							/>
							<div style={{fontSize: 40, marginBottom: 18}}>{f.icon}</div>
							<div style={{fontSize: 20, fontWeight: 600, color: colors.white, marginBottom: 10}}>
								{f.name}
							</div>
							<div style={{fontSize: 15, color: colors.textMuted, lineHeight: 1.5}}>
								{f.desc}
							</div>
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

const labelStyle: React.CSSProperties = {
	fontSize: 16,
	letterSpacing: 4,
	textTransform: 'uppercase',
	color: colors.pink,
	marginBottom: 18,
	fontWeight: 600,
};
