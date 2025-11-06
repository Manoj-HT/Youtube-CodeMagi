import { Html5Audio, staticFile } from "remotion"

export const OutroVid = () => {
    return <>
    <div>
    <Html5Audio trimBefore={55} src={staticFile("title-video/outro/5-outro.m4a")} />
    </div>
    </>
}