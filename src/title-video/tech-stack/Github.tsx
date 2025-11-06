import { CSSProperties } from "react"
import { Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, Img } from "remotion"
export const Github = () => {
    const frame = useCurrentFrame()

    const img = (params: { vals: number[]; frames: number[] }) => ({
        opacity: interpolate(frame, params.frames, params.vals, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    } as CSSProperties)
    return <div style={{
        backgroundColor: 'white',
        width: '100%', height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '150px'
    }} >
        {/* <Html5Audio trimBefore={2950+320 + 85} src={staticFile("title-video/tech-stack/3-tech-stack.m4a")} /> */}
        <Sequence durationInFrames={900} >
            <Html5Audio trimBefore={2100} trimAfter={2100 + 566} src={staticFile("title-video/tech-stack/3-tech-stack.m4a")} />
        </Sequence>
        <Sequence from={566} >
            <Html5Audio trimBefore={2950} trimAfter={2950 + 320} src={staticFile("title-video/tech-stack/3-tech-stack.m4a")} />
        </Sequence>
        <Sequence from={566 + 320} >
            <Html5Audio trimBefore={2950 + 320 + 85} src={staticFile("title-video/tech-stack/3-tech-stack.m4a")} />
        </Sequence>
        <Img src={staticFile("title-video/tech-stack/image.png")} style={img({ vals: [0, 1], frames: [0, 60] })} />
        <p style={{
            position: 'absolute',
            fontSize: '450px',
            top: '10%', left: '10%',
            zIndex: 5,
            rotate: '330deg',
            opacity: interpolate(frame, [0, 250, 251, 566, 600], [0, 0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        }} >ಅ</p>
        <p style={{
            position: 'absolute',
            fontSize: '250px',
            top: '20%', left: '60%',
            zIndex: 5,
            rotate: '30deg',
            opacity: interpolate(frame, [0, 310, 311, 566, 600 ], [0, 0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        }} >ಪದಗಳು</p>
        <p style={{
            position: 'absolute',
            fontSize: '250px',
            top: '60%', left: '10%',
            zIndex: 5,
            rotate: '30deg',
            fontFamily: 'Grand Hotel',
            opacity: interpolate(frame, [0, 320, 321, 566, 600 ], [0, 0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        }} >Grammar</p>
        <p style={{
            position: 'absolute',
            fontSize: '250px',
            top: '60%', left: '65%',
            zIndex: 5,
            rotate: '330deg',
            fontFamily: 'Grand Hotel',
            opacity: interpolate(frame, [0, 360, 361, 566, 600 ], [0, 0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        }} >Content</p>
    </div>
}