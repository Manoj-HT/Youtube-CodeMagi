import { Html5Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion"

export const BuildJourney = () => {
    const frame = useCurrentFrame();
    const { durationInFrames: last } = useVideoConfig()
    const ip = (params: { vals: number[], frames: number[] }) => interpolate(frame, params.frames, params.vals, {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    })
    return <div style={{
        backgroundColor: 'white',
        display: 'flex',
        alignItems: 'center',
        gap: '400px',
        justifyContent: 'center',
        width: '100%',
        height: '100%'
    }} >
        <Html5Audio trimBefore={75} trimAfter={180 + 75} src={staticFile('title-video/expectations/4-expectations.m4a')} />
        <Img src={staticFile("title-video/expectations/thinking.png")}
            style={{
                aspectRatio: 1,
                objectFit: 'cover',
                width: '900px',
                opacity: `${ip({ vals: [0, 1, 1, 0], frames: [0, 60, last - 60, last] })}`
            }}
        />
        <Img src={staticFile("title-video/expectations/arrow-icon.png")}
            style={{
                opacity: `${ip({ vals: [0, 0, 1, 1, 0], frames: [0, 60, 120, last - 30, last] })}`
            }}
        />
        <Img src={staticFile("title-video/expectations/app.png")}
            style={{
                opacity: `${ip({ vals: [0, 0, 1, 1, 0], frames: [0, 120, 150,last - 29, last] })}`
            }}
        />
    </div>
}