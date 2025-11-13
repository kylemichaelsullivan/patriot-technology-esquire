'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/utilities/ui';
import { getMediaUrl } from '@/utilities/getMediaUrl';

import type { Props as MediaProps } from '../types';

export const VideoMedia = (props: MediaProps) => {
	const { onClick, resource, videoClassName } = props;

	const videoRef = useRef<HTMLVideoElement>(null);
	// const [showFallback] = useState<boolean>()

	useEffect(() => {
		const { current: video } = videoRef;
		if (video) {
			video.addEventListener('suspend', () => {
				// setShowFallback(true);
				// console.warn('Video was suspended, rendering fallback image.')
			});
		}
	}, []);

	if (resource && typeof resource === 'object') {
		const { filename } = resource;

		return (
			<video
				className={cn(videoClassName)}
				controls={false}
				autoPlay
				loop
				muted
				playsInline
				onClick={onClick}
				ref={videoRef}
			>
				<source src={getMediaUrl(`/media/${filename}`)} />
			</video>
		);
	}

	return null;
};
