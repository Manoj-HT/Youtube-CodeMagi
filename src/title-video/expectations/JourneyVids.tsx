import { CSSProperties } from 'react'
import { Html5Audio, Html5Video, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'

const JourneyVids = () => {
    const frame = useCurrentFrame()
    const {durationInFrames: last} = useVideoConfig()
    const imgStyle = (params: { vals: number[]; frames: number[] }) => ({
        width: '1000px',
        borderRadius: '50px',
        overflow: 'hidden',
        opacity: `${interpolate(frame, params.frames, params.vals, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}`
    } as CSSProperties)
    return (<div
        style={{
            backgroundColor: 'white', height: '100%',
            width: '100%',
        }}
    >
        <div style={{
            height: '100%',
            width: '100%',
            opacity: `${interpolate(frame, [0, 1, 591, 591 + 30], [1, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}`,
            display: frame>620 ? 'none' : 'block'
        }} >
            <Html5Audio trimBefore={310} trimAfter={970 + 310} src={staticFile('title-video/expectations/4-expectations.m4a')} />
            <Sequence from={100} style={{
                display: 'flex',
                justifyContent: 'center',
                alignContent: 'center',
                gap: '10%',
                marginTop: '5%',
                height: 'max-content',
            }}  >
                <Img style={imgStyle({ vals: [0, 1], frames: [100, 160] })} src={staticFile('title-video/expectations/inkscape.png')} />
                <Img style={imgStyle({ vals: [0, 0, 1], frames: [0, 216, 276] })} src={staticFile('title-video/expectations/error.png')} />
            </Sequence>
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignContent: 'center',
                    gap: '10%',
                    // border: '20px solid red',
                    position: 'relative',
                    height: '100%'
                }}
            >
                <Sequence from={300} style={{
                    height: '800px',
                    borderRadius: '50px',
                    overflow: 'hidden',
                    width: 'max-content',
                    top: '50%',
                    left: '100px'
                }} name='ink-design-vid'>
                    <Html5Video playbackRate={4} muted={true} src={staticFile('title-video/expectations/ink_vid.mp4')} />
                    {/* <Html5Video playbackRate={4} muted={true} src={staticFile('title-video/expectations/code_vid.mp4')} /> */}
                </Sequence>
                <Sequence from={466} style={{
                    height: '800px',
                    borderRadius: '50px',
                    overflow: 'hidden',
                    width: 'max-content',
                    top: '50%',
                    left: 'calc(100% - 1570px )'
                }} name='ink-design-vid'>
                    {/* <Html5Video playbackRate={4} muted={true} src={staticFile('title-video/expectations/ink_vid.mp4')} /> */}
                    <Html5Video playbackRate={4} muted={true} src={staticFile('title-video/expectations/code_vid.mp4')} />
                </Sequence>
            </div>
        </div>
        <Img style={{
            opacity: interpolate(frame, [0, 621, 651, last-30, last], [0, 0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            width: '100%',
            height: '100%'
        }} src={staticFile('title-video/expectations/coding.png')} />
    </div>
    )
}

export default JourneyVids