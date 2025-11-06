import { CSSProperties, useEffect, useState } from 'react';
import {
	interpolate,
	useCurrentFrame,
	InterpolateOptions,
} from 'remotion';

const Typewriter = (typeWriterProps: TypeWriterProps) => {
	const { text, fromToFrame, height, width, color, size: fontSize, font: fontFamily } = typeWriterProps;
	// Styles =============================================>
	const styles: { [key: string]: CSSProperties } = {
		container: {
			width,
			height,
			color,
			fontSize,
			display: 'flex',
			justifyContent: 'center',
			alignItems: 'center',
			fontFamily,
		},
	};
	// JS =============================================>
	const textArray = text.split('');
	const frame = useCurrentFrame();
	const interpolateOptions: InterpolateOptions = {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	};
	const index = Math.floor(
		interpolate(frame, fromToFrame, [0, textArray.length], interpolateOptions)
	);
	const [typeWriterText, setTypeWriterText] = useState('');
	useEffect(() => {
		setTypeWriterText(text.slice(0, index));
	}, [index, text]);

	return <div style={styles.container}>{typeWriterText}</div>;
};

export default Typewriter;

type TypeWriterProps = {
	text: string;
	fromToFrame: [number, number];
	font?: string;
	width?: string;
	size?: string;
	height?: string;
	color?: string;
};
