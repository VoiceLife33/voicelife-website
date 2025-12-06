import { useEffect, useRef, useState, memo } from "react";

interface LazyVideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src: string;
  poster?: string;
  threshold?: number;
}

const LazyVideo = memo(({ src, poster, threshold = 0.1, ...props }: LazyVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isLoaded) {
            setIsLoaded(true);
            observer.disconnect();
          }
        });
      },
      { threshold }
    );

    observer.observe(videoElement);

    return () => {
      observer.disconnect();
    };
  }, [threshold, isLoaded]);

  return (
    <video ref={videoRef} poster={poster} {...props}>
      {isLoaded && <source src={src} type="video/mp4" />}
      Your browser does not support the video tag.
    </video>
  );
});

LazyVideo.displayName = "LazyVideo";

export default LazyVideo;
