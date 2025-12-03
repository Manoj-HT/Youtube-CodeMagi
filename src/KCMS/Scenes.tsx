import {
	Img,
	interpolate,
	Easing,
	Sequence,
	staticFile,
	Html5Audio,
	Html5Video as Video,
	useCurrentFrame,
	EasingFunction,
} from 'remotion';
import {Gif} from '@remotion/gif';
import Typewriter from '../Shared/Effects/Typewriter';
import {styles} from './styles';

const {lastVideo, namskara, hkLogo, buildApp, twistBackend, brainHK} = styles;
const file = (fileName: string) => staticFile('kcms/' + fileName);
const animation = (
	frame: number,
	values: {
		frameFromTo: number[];
		values: number[];
	},
	easing?: EasingFunction
) =>
	interpolate(frame, values.frameFromTo, values.values, {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: easing,
	});

type AudioProps = {
	from?: number;
	till?: number;
};

export const Audio = (props: AudioProps) => (
	<Html5Audio
		src={file('kcms-blueprint.m4a')}
		trimBefore={props.from}
		trimAfter={props.till}
	/>
);

export const Namskara = () => {
	return (
		<div style={namskara.container}>
			<Audio till={101} />
			<Video
				src={file('namskara.mp4')}
				trimAfter={101}
				style={namskara.video}
			/>
		</div>
	);
};

export const LastVideo = () => {
	const frame = useCurrentFrame();
	return (
		<div style={lastVideo.container}>
			<div
				data-element="overlay"
				style={{
					...lastVideo.overlay,
					right: `${animation(
						frame,
						{
							frameFromTo: [75, 85],
							values: [-100, 0],
						},
						Easing.out(Easing.ease)
					)}%`,
				}}
			/>
			<Audio from={140} till={225} />
			<Video
				muted
				playbackRate={7}
				src={file('last-video.mp4')}
				trimAfter={3300}
				trimBefore={3200}
				style={lastVideo.video}
			/>
		</div>
	);
};

export const HKLogo = () => {
	const frame = useCurrentFrame();
	return (
		<div style={hkLogo.container}>
			<Audio from={225} till={500} />
			<Img
				src={file('app-icon.svg')}
				style={{
					width: `${animation(
						frame,
						{
							frameFromTo: [10, 40],
							values: [0, 20],
						},
						Easing.in(Easing.bounce)
					)}%`,
				}}
			/>
			<Typewriter
				styles={{
					...styles.hkLogo.texts,
					width: 'max-content',
					color: '#e42323',
					top: '40%',
					left: '45.5%',
					fontSize: '125px',
				}}
				text="Hello"
				fromToFrame={[80, 90]}
			/>
			<Typewriter
				styles={{
					...styles.hkLogo.texts,
					width: 'max-content',
					color: '#ddff59',
					top: '53%',
					left: '46.5%',
					fontSize: '155px',
				}}
				text="ಕನ್ನಡ"
				fromToFrame={[111, 120]}
			/>
			<Img
				src={file('rocket.webp')}
				style={{
					...hkLogo.rocket,
					top: `${animation(
						frame,
						{
							frameFromTo: [185, 220],
							values: [100, -30],
						},
						Easing.out(Easing.ease)
					)}%`,
				}}
			/>
		</div>
	);
};

export const BuildApp = () => {
	const frame = useCurrentFrame();
	return (
		<div style={buildApp.container}>
			<Sequence from={20}>
				<Audio from={470} till={680} />
				<div
					style={{
						...buildApp.container,
						opacity: animation(frame, {
							frameFromTo: [20, 35],
							values: [0, 1],
						}),
					}}
				>
					<Gif src={file('build-app.gif')} width={2700} height={2160} />
				</div>
			</Sequence>
		</div>
	);
};

export const BridgeLanguage = () => {
	const frame = useCurrentFrame();
	return (
		<div style={buildApp.container}>
			<Audio from={685} till={888} />
			<Sequence from={193}>
				<Audio from={920} till={1020} />
			</Sequence>
			<div
				style={{
					...buildApp.container,
					opacity: animation(frame, {
						frameFromTo: [20, 35],
						values: [0, 1],
					}),
				}}
			>
				<Gif src={file('kannada-flag.gif')} width={2700} height={2160} />
			</div>
		</div>
	);
};

export const TwistNoBackend = () => {
	const frame = useCurrentFrame();
	const openTillStyle = (fromTo: [number, number, number, number]) => ({
		opacity: animation(frame, {
			frameFromTo: fromTo,
			values: [0, 1, 1, 0],
		}),
	});
	const openFromStyle = (fromTo: [number, number, number]) => ({
		opacity: animation(frame, {
			frameFromTo: fromTo,
			values: [0, 0, 1],
		}),
		display: frame <= fromTo[1] ? 'none' : 'block',
	});

	return (
		<div style={twistBackend.container}>
			<Audio from={997} till={997 + 615} />
			<div style={twistBackend.wrapper}>
				{frame < 131 && (
					<Img
						src={file('backend-logo.svg')}
						style={openTillStyle([0, 1, 100, 130])}
					/>
				)}
				{frame < 230 && (
					<Img
						src={file('server-logo.svg')}
						style={openTillStyle([0, 1, 200, 230])}
					/>
				)}
				{frame < 350 && (
					<Img
						src={file('database-logo.svg')}
						style={openTillStyle([0, 1, 320, 350])}
					/>
				)}
				<Img
					src={file('frontend-logo.svg')}
					style={{
						opacity: 1,
					}}
				/>
				<Img
					src={file('community-logo.svg')}
					style={openFromStyle([0, 442, 472])}
				/>
				<Img
					src={file('architecture-logo.svg')}
					style={openFromStyle([0, 530, 560])}
				/>
			</div>
		</div>
	);
};

export const BrainHk = () => {
	const frame = useCurrentFrame();
	const transform = `scaleX(${animation(
		frame,
		{
			frameFromTo: [400, 415],
			values: [1, 2],
		},
		Easing.out(Easing.ease)
	)})`;
	const opacity = `${animation(
		frame,
		{
			frameFromTo: [460, 485],
			values: [1, 0.4],
		},
		Easing.out(Easing.ease)
	)}`;
	return (
		<>
			<Audio from={1610} till={2120} />
			<div style={brainHK.container}>
				<div
					style={{
						...brainHK.wrapper,
						scale: `${animation(
							frame,
							{
								frameFromTo: [0, 170, 180],
								values: [5.5, 5.5, 1],
							},
							Easing.in(Easing.ease)
						)}`,
						translate: `${animation(
							frame,
							{
								frameFromTo: [0, 260, 265],
								values: [0, 0, -100],
							},
							Easing.in(Easing.ease)
						)}% ${animation(
							frame,
							{
								frameFromTo: [0, 170, 180],
								values: [100, 100, 0],
							},
							Easing.in(Easing.ease)
						)}%`,
					}}
				>
					<Img src={file('app-icon.svg')} />
					<Img
						src={file('brain-clipart.png')}
						style={{
							...brainHK.brain,
							opacity: animation(frame, {
								frameFromTo: [0, 100, 130, 170, 180],
								values: [0, 0, 1, 1, 0],
							}),
						}}
					/>
				</div>
				<div
					style={{
						...brainHK.textContainer,
						transform,
						opacity,
					}}
				>
					<div
						style={{
							...brainHK.textWrapper,
							display: frame < 264 ? 'none' : 'block',
							transform: ``,
						}}
					>
						<Typewriter
							text="Content"
							styles={{
								color: 'white',
								fontSize: '300px',
								width: 'max-content',
							}}
							fromToFrame={[265, 275]}
						/>
					</div>
					<div
						style={{
							...brainHK.textWrapper,
							display: frame < 284 ? 'none' : 'block',
						}}
					>
						<Typewriter
							text="Management"
							styles={{
								color: 'white',
								fontSize: '300px',
								width: 'max-content',
							}}
							fromToFrame={[285, 295]}
						/>
					</div>
					<div
						style={{
							...brainHK.textWrapper,
							display: frame < 310 ? 'none' : 'block',
						}}
					>
						<Typewriter
							text="System"
							styles={{
								color: 'white',
								fontSize: '300px',
								width: 'max-content',
							}}
							fromToFrame={[310, 320]}
						/>
					</div>
				</div>
			</div>
		</>
	);
};

export const FreeMoney = () => {
  return <>
  <Audio from={2135} />
  <Video muted src={file('Free_Money_Rain.mp4')} />
  </>
}

export const PowerfulArchitecture = () => {
  return <>
  <Audio from={2241} />
  <Video style={{width:'100%'}} muted trimBefore={60} src={file('powerful_architecture.mp4')} />
  </>
}

export const PyramidLike = () => {
  
}