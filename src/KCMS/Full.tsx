import {
	TransitionSeries,
	linearTiming,
	TransitionPresentation,
} from '@remotion/transitions';
import {wipe, WipeProps} from '@remotion/transitions/wipe';
import {fade, FadeProps} from '@remotion/transitions/fade';
import {flip, FlipProps} from '@remotion/transitions/flip';
import {slide, SlideProps} from '@remotion/transitions/slide';
import {iris, IrisProps} from '@remotion/transitions/iris';
import {Easing, staticFile, Html5Audio as Audio} from 'remotion';
import Intro from '../Intro/Intro';

import {
	Namskara,
	LastVideo,
	HKLogo,
	BuildApp,
	BridgeLanguage,
	TwistNoBackend,
	BrainHk,
	FreeMoney,
	PowerfulArchitecture,
} from './Scenes';

const file = (fileName: string) => staticFile('kcms/' + fileName);

export const AudioOnly = () => <Audio src={file('kcms-blueprint.m4a')} />;

type AnimationProps = FadeProps | WipeProps | FlipProps | SlideProps | IrisProps;

type StoryBoardType = {
	component: JSX.Element;
	composition: () => JSX.Element;
	name: string;
	durationInframes: number;
	transitionDurationInFrames: number;
	transitionEasing: (t: number) => number;
	transitionType: TransitionPresentation<AnimationProps>;
}[];

export const StoryBoard: StoryBoardType = [
	{
		component: <Intro />,
		composition: Intro,
		name: 'Intro',
		durationInframes: 496,
		transitionDurationInFrames: 30,
		transitionEasing: Easing.out(Easing.ease),
		transitionType: fade() as TransitionPresentation<AnimationProps>,
	},
	{
		component: <Namskara />,
		composition: Namskara,
		name: 'Namaskara',
		durationInframes: 111,
		transitionDurationInFrames: 20,
		transitionEasing: Easing.out(Easing.ease),
		transitionType: fade() as TransitionPresentation<AnimationProps>,
	},
	{
		component: <LastVideo />,
		composition: LastVideo,
		name: 'Last-Video',
		durationInframes: 90,
		transitionDurationInFrames: 20,
		transitionEasing: Easing.out(Easing.ease),
		transitionType: fade() as TransitionPresentation<AnimationProps>,
	},
	{
		component: <HKLogo />,
		composition: HKLogo,
		name: 'Hello-Kannada-Logo',
		durationInframes: 225,
		transitionDurationInFrames: 15,
		transitionEasing: Easing.out(Easing.ease),
		transitionType: wipe({
			direction: 'from-bottom',
		}) as TransitionPresentation<AnimationProps>,
	},
	{
		component: <BuildApp />,
		composition: BuildApp,
		name: 'Bridge-App',
		durationInframes: 243,
		transitionDurationInFrames: 30,
		transitionEasing: Easing.out(Easing.ease),
		transitionType: fade() as TransitionPresentation<AnimationProps>,
	},
	{
		component: <BridgeLanguage />,
		composition: BridgeLanguage,
		name: 'Bridge-Language',
		durationInframes: 270,
		transitionDurationInFrames: 30,
		transitionEasing: Easing.out(Easing.ease),
		transitionType: flip() as TransitionPresentation<AnimationProps>,
	},
	{
		component: <TwistNoBackend />,
		composition: TwistNoBackend,
		name: 'Twist-No-Backend',
		durationInframes: 630,
		transitionDurationInFrames: 15,
		transitionEasing: Easing.out(Easing.ease),
		transitionType: wipe({
			direction: 'from-top',
		}) as TransitionPresentation<AnimationProps>,
	},
	{
		component: <BrainHk />,
		composition: BrainHk,
		name: 'Brain-HK',
		durationInframes: 530,
		transitionDurationInFrames: 20,
		transitionEasing: Easing.out(Easing.ease),
		transitionType: fade() as TransitionPresentation<AnimationProps>,
	},
	{
		component: <FreeMoney />,
		composition: FreeMoney,
		name: 'Free-Money',
		durationInframes: 120,
		transitionDurationInFrames: 25,
		transitionEasing: Easing.out(Easing.ease),
		transitionType: slide({
			direction: 'from-right'
		}) as TransitionPresentation<AnimationProps>,
	},
	{
		component: <PowerfulArchitecture />,
		composition: PowerfulArchitecture,
		name: 'Powerful-Architecture',
		durationInframes: 201,
		transitionDurationInFrames: 15,
		transitionEasing: Easing.out(Easing.ease),
		transitionType: iris({
			width: 3840,
			height: 2160
		}) as TransitionPresentation<AnimationProps>,
	},
];

export const Full = () => {
	return (
		<>
			<TransitionSeries>
				{StoryBoard.map((item) => {
					return (
						<>
							<TransitionSeries.Sequence
								name={item.name}
								durationInFrames={item.durationInframes}
							>
								{item.component}
							</TransitionSeries.Sequence>
							{item.transitionDurationInFrames && (
								<TransitionSeries.Transition
									presentation={item.transitionType}
									timing={linearTiming({
										durationInFrames: item.transitionDurationInFrames,
										easing: item.transitionEasing,
									})}
								/>
							)}
						</>
					);
				})}
			</TransitionSeries>
		</>
	);
};

/**
 * Story board
  1. Namskara - magi namaste ✅
  2. Last video - screen record youtube ✅
  3. Hello Kannada introduction - slide hk logo ✅
  4. build app - app building itself ✅
  5. bridge - smooth bridge ✅
  6. twist - transition ✅
  7. No backend - shoot down ✅
  8. Code community clever architecture - fade in logos ✅
  9. Brain - hk logo brain ✅
  10. CMS - big bold text, scale, translucency ✅
  11. Free forever - money falling ✅
  12. Core - iron man core, shining
  13. pyramid - turn to triangle
  14. topics - text triangle base
  15. chapters - topics on grid
  16. books  - falling
  17. Model heart - *topics
  18. text - throw at  user logo 
  19. topics - classification
  20. Descriptive - why, Interactive - How
  21. Playful mini - MIB dance
  22. gear wheel - spinning
  23. quizzes - reverse grid
  24. generates octopus building block
  25. clocking run speed
  26. exam logo
  27. test on fly
  28. script - loading animation
  29. logo converation mobile
  30. pokemon evolve
  31. hk logo evolve
  32. version on book
  33. move up  to question with question
 * 
 */
