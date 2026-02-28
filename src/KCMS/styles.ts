import {CSSProperties} from 'react';

export const styles = {
	namskara: {
		container: {
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			width: '100%',
			backgroundColor: 'white',
			height: '100%',
		},
		video: {
			width: '30%',
		},
	},
	lastVideo: {
		container: {
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			width: '100%',
			backgroundColor: 'black',
			position: 'relative',
		},
		video: {
			width: '100%',
		},
		overlay: {
			position: 'absolute',
			width: '100%',
			height: '100%',
			top: 0,
			zIndex: 5,
			backgroundColor: 'wheat',
		},
	},
	hkLogo: {
		container: {
			width: '100%',
			height: '100%',
			backgroundColor: 'wheat',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			position: 'relative',
		},
		rocket: {
			position: 'absolute',
			left: '38%',
			transform: '0 -50%',
			zIndex: 5,
			width: '25%',
		},
		texts: {
			position: 'absolute',
		},
	},
	buildApp: {
		container: {
			backgroundColor: 'white',
			width: '100%',
			height: '100%',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
		},
	},
	twistBackend: {
		container: {
			width: '100%',
			height: '100%',
			background:
				'linear-gradient(135deg,rgba(255, 248, 153, 1) 0%, rgba(255, 124, 92, 1) 100%)',
			transitionDuration: '0.3s',
			display: 'flex',
			flexWrap: 'wrap',
			justifyContent: 'center',
			alignItems: 'center',
			gap: '150px',
		},
		wrapper: {
			transition: 'width',
			transitionDuration: '0.5s',
			display: 'flex',
			flexWrap: 'wrap',
			justifyContent: 'center',
			alignItems: 'center',
			gap: '150px',
		},
	},
	brainHK: {
		container: {
			width: '100%',
			height: '100%',
			backgroundColor: 'white',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
		},
		wrapper: {
			position: 'relative',
			width: '30%',
		},
		brain: {
			position: 'absolute',
			top: '25%', 
			left: '37%',
			width: '25%',
		},
		textContainer: {
			position: 'absolute',
			top: '20%',
			left: '36%'
		},
		textWrapper: {
			backgroundColor: 'rebeccapurple',
			padding: '150px',
			width: 'max-content',
		}
	},
} satisfies Record<string, Record<string, CSSProperties>>;
