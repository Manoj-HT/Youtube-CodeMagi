import { interpolate, useCurrentFrame } from "remotion"

export const Shape = () => {
    const frame = useCurrentFrame()
    return <div style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgb(225, 235, 225)'
    }} >
        <div className="vertical" style={{
            position: 'absolute',
            top: '10%', left: 'calc(50% - 10px)',
            width: '20px',
            borderRadius: '20px',
            backgroundColor: 'black',
            height: `${interpolate(frame, [0, 10], [0, 80], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}%`
        }} >
        </div>
        <div className="horizontal"
            style={{
                position: 'absolute',
                top: '20%', left: '20%',
                height: '20px',
                borderRadius: '20px',
                backgroundColor: 'red',
                width: `${interpolate(frame, [10, 20], [0, 60], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}%`,
                zIndex: 5
            }}
        ></div>
    </div >
}