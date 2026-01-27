import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	useCurrentFrame,
	spring,
	useVideoConfig,
} from 'remotion';
import {colors} from '../styles';

const useCases = [
	{icon: '\uD83D\uDCC5', title: 'Leave Management', detail: 'Check balances, submit requests, track approvals'},
	{icon: '\uD83D\uDCB0', title: 'Payroll Queries', detail: 'Pay slips, tax info, deductions, reimbursements'},
	{icon: '\uD83D\uDCDA', title: 'Policy Lookup', detail: 'Company policies, benefits, compliance guidelines'},
	{icon: '\uD83D\uDC65', title: 'Onboarding', detail: 'New hire guidance, document collection, orientation'},
	{icon: '\uD83C\uDFC5', title: 'Performance', detail: 'Goal tracking, review scheduling, feedback'},
	{icon: '\uD83D\uDE80', title: 'Learning & Dev', detail: 'Course enrollment, certifications, training plans'},
];

export const UseCasesScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const labelOpacity = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
	const headingSpring = spring({frame: frame - 5, fps, from: 0, to: 1, durationInFrames: 18});

	return (
		<AbsoluteFill
			style={{
				background: 'radial-gradient(ellipse at 30% 70%, #1a0a2e 0%, #0a0a1a 70%)',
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
				USE CASES
			</div>
			<h2
				style={{
					fontSize: 64,
					fontWeight: 700,
					color: colors.white,
					textAlign: 'center',
					marginBottom: 48,
					opacity: headingSpring,
					transform: `translateY(${interpolate(headingSpring, [0, 1], [25, 0])}px)`,
				}}
			>
				What HR VoiceBot Handles
			</h2>

			<div
				style={{
					display: 'flex',
					flexWrap: 'wrap',
					gap: 24,
					justifyContent: 'center',
					maxWidth: 1000,
				}}
			>
				{useCases.map((uc, i) => {
					const delay = 12 + i * 7;
					const s = spring({frame: frame - delay, fps, from: 0, to: 1, durationInFrames: 18});
					return (
						<div
							key={i}
							style={{
								background: 'rgba(255,255,255,0.03)',
								border: '1px solid rgba(255,255,255,0.06)',
								borderRadius: 18,
								padding: '28px 24px',
								textAlign: 'center',
								width: 280,
								opacity: s,
								transform: `translateY(${interpolate(s, [0, 1], [30, 0])}px)`,
							}}
						>
							<div style={{fontSize: 44, marginBottom: 14}}>{uc.icon}</div>
							<div style={{fontSize: 18, fontWeight: 600, color: colors.white, marginBottom: 8}}>
								{uc.title}
							</div>
							<div style={{fontSize: 14, color: colors.textMuted, lineHeight: 1.4}}>
								{uc.detail}
							</div>
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
