import {Composition} from 'remotion';
import './index.css';
import { AudioOnly, Full, StoryBoard } from './KCMS/Full';
export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="Full"
				component={Full}
				durationInFrames={3600}
				fps={60}
				width={3840}
				height={2160}
			/>
			<Composition
			id="AudioOnly"
				component={AudioOnly}
				durationInFrames={9620}
				fps={60}
				width={3840}
				height={2160}
			/>
			{StoryBoard.map((item) => {
				return <Composition
				id={item.name}
				component={item.composition}
				durationInFrames={item.durationInframes}
				fps={60}
				width={3840}
				height={2160}
			/>
			})}
		</>
	);
};
