import { Html5Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion"

export const Thumbnails = () => {
    const [frame, { durationInFrames: last }] = [useCurrentFrame(), useVideoConfig()]
    const images = ['deciding', 'painting', 'working', 'think']
    return <>
        <Html5Audio trimBefore={1340} trimAfter={645 + 1340} src={staticFile('title-video/expectations/4-expectations.m4a')} />
        <div style={{
            width: '100%',
            height: '100%',
            backgroundColor: 'white',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gridAutoRows: '1fr'
        }} >
            {images.map((img, index) => {
                return <Img src={staticFile(`title-video/expectations/${img}.png`)} style={{
                    width: '100%',
                    opacity: interpolate(frame, 
                        [0, (index + 1) * 60, ((index + 1) * 60) + 30,  last - 60, last], 
                        [0, 0, 1, 1, 0], 
                        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
                    borderRadius: {
                        0: '0 0 150px 0',
                        1: '0 0 0 150px',
                        2: '0 150px 0 0',
                        3: '150px 0 0 0'
                    }[index]
                }} />
            })}
        </div>
    </>
}