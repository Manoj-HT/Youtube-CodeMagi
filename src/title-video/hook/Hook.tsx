import { AbsoluteFill, Sequence, staticFile, Html5Audio, Html5Video as Video, Img, useCurrentFrame, interpolate } from 'remotion';
import { CSSProperties } from 'react';

const centerStyle: CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
};

export const HookVideo = () => {
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill style={{ backgroundColor: 'black' }}>
            <Html5Audio src={staticFile('title-video/hook/1-hook.m4a')} />

            {/* Part 1: The Misunderstanding (0-7 seconds) */}
            <Sequence durationInFrames={210}>
                <AbsoluteFill style={centerStyle}>
                    <Img 
                        src={staticFile('title-video/hook/map_of_karnataka.jpeg')} 
                        style={{ 
                            opacity: interpolate(frame, [0, 30, 180, 210], [0, 1, 1, 0]),
                            height: '80%',
                        }}
                    />
                </AbsoluteFill>
                <AbsoluteFill style={centerStyle}>
                    <Img 
                        src={staticFile('title-video/hook/people_of_karnataka.png')} 
                        style={{ 
                            opacity: interpolate(frame, [60, 90, 150, 180], [0, 1, 1, 0]),
                            height: '80%',
                        }}
                    />
                </AbsoluteFill>
                 <AbsoluteFill style={centerStyle}>
                    <Img 
                        src={staticFile('title-video/hook/people_looking_at_foreigner.png')} 
                        style={{ 
                            opacity: interpolate(frame, [120, 150, 200, 210], [0, 1, 1, 0]),
                            height: '80%',
                        }}
                    />
                </AbsoluteFill>
            </Sequence>

            {/* Part 2: The Problem (7-15 seconds) */}
            <Sequence from={210} durationInFrames={240}>
                <AbsoluteFill style={centerStyle}>
                    <Img 
                        src={staticFile('title-video/hook/grammar_book.png')} 
                        style={{ 
                            opacity: interpolate(frame, [210, 240, 300, 330], [0, 1, 1, 0]),
                            height: '80%',
                        }}
                    />
                </AbsoluteFill>
                <AbsoluteFill style={centerStyle}>
                    <Img 
                        src={staticFile('title-video/hook/broken_language_app.png')} 
                        style={{ 
                            opacity: interpolate(frame, [330, 360, 380, 400], [0, 1, 1, 0]),
                            height: '80%',
                        }}
                    />
                     <Img 
                        src={staticFile('title-video/hook/broken_language_app_2.png')} 
                        style={{ 
                            opacity: interpolate(frame, [380, 400, 420, 440], [0, 1, 1, 0]),
                            height: '80%',
                        }}
                    />
                     <Img 
                        src={staticFile('title-video/hook/broken_language_app_3.png')} 
                        style={{ 
                            opacity: interpolate(frame, [420, 440, 445, 450], [0, 1, 1, 0]),
                            height: '80%',
                        }}
                    />
                </AbsoluteFill>
            </Sequence>

            {/* Part 3: The Frustration (15-25 seconds) */}
            <Sequence from={450} durationInFrames={300}>
                <AbsoluteFill style={centerStyle}>
                    <Video src={staticFile('title-video/hook/people_using_mobile.mp4')} />
                </AbsoluteFill>
            </Sequence>

            {/* Part 4: The Solution (25-38 seconds) */}
            <Sequence from={750} durationInFrames={390}>
                <AbsoluteFill style={centerStyle}>
                    <Img 
                        src={staticFile('title-video/hook/hello_kannada_logo.png')}
                        style={{
                            opacity: interpolate(frame, [750, 800], [0, 1]),
                            transform: `scale(${interpolate(frame, [750, 1140], [1, 1.2])})`,
                            height: '50%',
                        }}
                    />
                </AbsoluteFill>
            </Sequence>
        </AbsoluteFill>
    );
};