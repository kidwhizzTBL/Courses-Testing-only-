import React from 'react';
import {Composition} from 'remotion';
import {HRVoiceBotVideo} from './HRVoiceBotVideo';

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="HRVoiceBotVideo"
				component={HRVoiceBotVideo}
				durationInFrames={900}
				fps={30}
				width={1920}
				height={1080}
			/>
		</>
	);
};
