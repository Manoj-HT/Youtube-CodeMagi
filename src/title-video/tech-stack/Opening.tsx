import { CSSProperties } from "react"
import Typewriter from "../../Shared/Effects/Typewriter"
import { Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion"
export const Opening = () => {
    const frame = useCurrentFrame()
    const style = (params: { vals: number[]; frames: number[] }) => ({
        width: '1500px',
        height: '400px',
        backgroundColor: 'rebeccapurple',
        borderRadius: '150px',
        color: "#feb225",
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '200px',
        fontFamily: 'Grand Hotel',
        opacity: interpolate(frame, params.frames, params.vals, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    } as CSSProperties)
    const text = (params: { vals: number[]; frames: number[] }) => ({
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
        {/* <Html5Audio src={staticFile("title-video/tech-stack/3-tech-stack.m4a")} /> */}
        <Sequence durationInFrames={917}>
            <Html5Audio trimBefore={100} trimAfter={1017} src={staticFile("title-video/tech-stack/3-tech-stack.m4a")} />
        </Sequence>
        <Sequence from={917} durationInFrames={900} >
            <Html5Audio trimBefore={1220} src={staticFile("title-video/tech-stack/3-tech-stack.m4a")} />
        </Sequence>
        <Sequence from={1817} durationInFrames={900} >
            <Html5Audio trimBefore={2100} src={staticFile("title-video/tech-stack/3-tech-stack.m4a")} />
        </Sequence>
        <p className="grand-hotel" style={{
            fontSize: '200px',
            fontWeight: '1000',
            display: 'flex',
            gap: '100px'
        }}>
            <Typewriter text="Hello" fromToFrame={[0, 60]} color="#d84827" />
            <Typewriter text="ಕನ್ನಡ" fromToFrame={[60, 120]} color="#feb225" />
        </p>
        <div style={style({
            vals: [0, 0, 1],
            frames: [0, 240, 300]
        })}>
            <p style={text({
                vals: [0, 0, 1],
                frames: [0, 530, 590]
            })} >Inkscape</p>
        </div>
        <div style={style({
            vals: [0, 0, 1],
            frames: [0, 300, 360]
        })} >
            <p style={text({
                vals: [0, 0, 1],
                frames: [0, 920, 980]
            })} >Angular</p>
        </div>
        <div style={style({
            vals: [0, 0, 1],
            frames: [0, 360, 420]
        })} >
            <p style={text({
                vals: [0, 0, 1],
                frames: [0, 1440, 1500]
            })} >A.I</p>
        </div>
    </div>
}