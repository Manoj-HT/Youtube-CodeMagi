import { interpolate, Sequence, useCurrentFrame } from "remotion"
import { BuildJourney } from "./BuildJourney"
import JourneyVids from "./JourneyVids"
import { Thumbnails } from "./Thumbnails"

export const Expectations = () => {
    const frame = useCurrentFrame()
    return <div style={{
        backgroundColor: 'white'
    }} >
        <Sequence durationInFrames={282} >
            {/* <Html5Audio trimBefore={75} trimAfter={180 + 75} src={staticFile('title-video/expectations/4-expectations.m4a')} /> */}
            <BuildJourney />
        </Sequence>
        <Sequence from={180} durationInFrames={970} style={{
            opacity: interpolate(frame, [0, 180, 210], [0, 0, 1])
        }} >
            <JourneyVids />
        </Sequence>
        <Sequence from={970 + 180} durationInFrames={645} style={{
            backgroundColor: 'white'
        }} >
            <Thumbnails />
        </Sequence>
        {/* <Html5Audio trimBefore={310} trimAfter={970 + 310} src={staticFile('title-video/expectations/4-expectations.m4a')} /> */}
        {/* <Html5Audio trimBefore={1340} trimAfter={645 + 1340} src={staticFile('title-video/expectations/4-expectations.m4a')} /> */}
    </div>
}