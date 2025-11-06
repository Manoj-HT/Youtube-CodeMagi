import { CSSProperties } from "react"
import { Html5Audio, Img, interpolate, interpolateColors, staticFile, useCurrentFrame } from "remotion"

export const OutroVid = () => {
  const bg = (col1: string, col2:string) => ({
    width:'100%', 
    height: '50%',
    backgroundColor: `${interpolateColors(frame, [0, 1140], [col1, col2])}`,
  } as CSSProperties)
  const frame = useCurrentFrame()
    return <>
    <Html5Audio trimBefore={55} src={staticFile("title-video/outro/5-outro.m4a")} />
    <div style={{
height: '100%',
zIndex:-1,
position: 'absolute',
top: 0, 
left:0,
width:'100%',
    }} >
    <div style={bg('#e55528', '#ffb225')} ></div>
    <div style={bg('#ffb225', '#e55528')} ></div>
    </div>
<div
style={{
opacity: interpolate(frame, [0, 60, 1080, 1140], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
display: frame > 1140 ? 'none' : 'block',
}}
>
    <Img src={staticFile("title-video/outro/bulb.png")} style={{
      zIndex:5,
      width: '20%',
      marginLeft: '100px',
      marginTop: '100px',
      display: 'inline'
    }} /> 
    <Img src={staticFile("title-video/expectations/arrow-icon.png")} style={{
      zIndex:5,
      width: '20%',
      marginLeft: '100px',
      marginTop: '100px',
      display: 'inline'
    }} />
<Img src={staticFile("title-video/expectations/app.png")} style={{
      zIndex:5,
      width: '20%',
      marginLeft: '100px',
      marginTop: '100px',
      display: 'inline'
    }} /> 
    </div>
<div
style={{
opacity: interpolate(frame, [0, 300, 360, 1080, 1140], [0, 0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
display: frame > 1140 ? 'none' : 'block',
}}
>
   <p style={{
      fontSize: '400px',
      color: 'red',
      marginLeft: '300px',
      marginTop: '500px'
   }} >ಕನ್ನಡ</p>
    </div>
    <div style={{
opacity: interpolate(frame, [0, 1140, 1200, 1260, 1320], [0, 0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
display: 'flex',
justifyContent: 'space-between',
alignItems: 'center',
height: '100%'
    }} >
 <Img src={staticFile("title-video/outro/subscribe.png")} style={{
      zIndex:5,
      width: '40%',
      marginLeft: '100px'
    }} /> 
 <Img src={staticFile("title-video/outro/g22.png")} style={{
      marginTop: `${interpolate(frame, [0, 1200, 1210],[101, 101, 11],{extrapolateRight:'clamp', extrapolateLeft: 'clamp'})}%`,
      height:  '80%',
    }} /> 
    </div>


</>
}
