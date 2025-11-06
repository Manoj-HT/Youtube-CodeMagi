import { interpolate, Sequence, useCurrentFrame } from "remotion"
import { Opening } from "./Opening"
import { Github } from "./Github"

export const TechStack = () => {
    const frame = useCurrentFrame()
    return <>
        <Sequence durationInFrames={1817} >
            <Opening />
        </Sequence>
        <Sequence from={1817} style={{
            opacity: interpolate(frame, [0, 1817, 1877], [0, 0, 1])
        }} >
            <Github />
        </Sequence>
    </>
}