import React from 'react';

export const colors = {
	bgDark: '#0a0a1a',
	bgCard: 'rgba(255, 255, 255, 0.04)',
	borderCard: 'rgba(255, 255, 255, 0.08)',
	indigo: '#6366f1',
	indigoLight: '#a5b4fc',
	cyan: '#06b6d4',
	violet: '#8b5cf6',
	pink: '#f472b6',
	green: '#34d399',
	blue: '#60a5fa',
	white: '#ffffff',
	textSecondary: 'rgba(255, 255, 255, 0.6)',
	textMuted: 'rgba(255, 255, 255, 0.45)',
};

export const fullScreen: React.CSSProperties = {
	width: '100%',
	height: '100%',
	display: 'flex',
	flexDirection: 'column',
	alignItems: 'center',
	justifyContent: 'center',
	position: 'absolute',
	top: 0,
	left: 0,
};

export const sectionLabel: React.CSSProperties = {
	fontSize: 16,
	letterSpacing: 4,
	textTransform: 'uppercase' as const,
	color: colors.pink,
	marginBottom: 16,
	fontWeight: 600,
};

export const heading: React.CSSProperties = {
	fontSize: 64,
	fontWeight: 700,
	color: colors.white,
	textAlign: 'center' as const,
	lineHeight: 1.15,
	marginBottom: 48,
};

export const card: React.CSSProperties = {
	background: colors.bgCard,
	border: `1px solid ${colors.borderCard}`,
	borderRadius: 20,
	padding: 32,
	textAlign: 'center' as const,
};
