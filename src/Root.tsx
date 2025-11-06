import { Composition } from 'remotion';
import Intro from './Intro/Intro';
import './index.css';
import { Shape } from './Shape';
import { Opening } from './title-video/tech-stack/Opening';
import { Github } from './title-video/tech-stack/Github';
import { TechStack } from './title-video/tech-stack/Full';
import { Expectations } from './title-video/expectations/Expectations';
import { BuildJourney } from './title-video/expectations/BuildJourney';
import JourneyVids from './title-video/expectations/JourneyVids';
import { Thumbnails } from './title-video/expectations/Thumbnails';
import { OutroVid } from './title-video/outro/Outro';
export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="Intro"
				component={Intro}
				durationInFrames={600}
				fps={120}
				width={3840}
				height={2160}
			/>
			<Composition
				id="Shape"
				component={Shape}
				durationInFrames={40}
				fps={30}
				width={3840}
				height={2160}
			/>
			<Composition
				id="Opening"
				component={Opening}
				durationInFrames={1817}
				fps={60}
				width={3840}
				height={2160}
			/>
			<Composition
				id="Github"
				component={Github}
				durationInFrames={1315}
				fps={60}
				width={3840}
				height={2160}
			/>
			<Composition
				id="TechStack"
				component={TechStack}
				durationInFrames={1315 + 1817}
				fps={60}
				width={3840}
				height={2160}
			/>
			<Composition
				id="Expectations"
				component={Expectations}
				durationInFrames={1795}
				fps={60}
				width={3840}
				height={2160}
			/>
			<Composition
				id="BuildJourney"
				component={BuildJourney}
				durationInFrames={180}
				fps={60}
				width={3840}
				height={2160}
			/>
			<Composition
				id="JourneyVids"
				component={JourneyVids}
				durationInFrames={970}
				fps={60}
				width={3840}
				height={2160}
			/>
			<Composition
				id="Thumbnails"
				component={Thumbnails}
				durationInFrames={645}
				fps={60}
				width={3840}
				height={2160}
			/>
			<Composition
				id="Outro"
				component={OutroVid}
				durationInFrames={1450}
				fps={60}
				width={3840}
				height={2160}
			/>
		</>
	);
};
