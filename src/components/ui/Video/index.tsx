'use client';

import { forwardRef, useEffect, useRef } from 'react';

import type { VideoHTMLAttributes } from 'react';

type VideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, 'poster'> & {
  poster: string;
};

export const Video = forwardRef<HTMLVideoElement, VideoProps>(function Video({ poster, ...props }, forwardedRef) {
  const innerRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const videoElement = innerRef.current;
    if (videoElement === null) return;

    const showPosterOnError = () => {
      const poster = videoElement.dataset.poster;
      if (poster !== undefined) {
        videoElement.setAttribute('poster', poster);
      }
    };

    videoElement.removeAttribute('poster');
    videoElement.addEventListener('error', showPosterOnError);

    return () => {
      videoElement.removeEventListener('error', showPosterOnError);
    };
  }, []);

  return (
    <video
      {...props}
      ref={(node) => {
        innerRef.current = node;

        if (typeof forwardedRef === 'function') {
          forwardedRef(node);
          return;
        }

        if (forwardedRef !== null) {
          forwardedRef.current = node;
        }
      }}
      data-poster={poster}
    />
  );
});
