import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';

const VideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [posterUrl, setPosterUrl] = useState('');
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');

      const captureFirstFrame = () => {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const frameUrl = canvas.toDataURL('image/jpeg', 0.8);
        setPosterUrl(frameUrl);
        video.poster = frameUrl;
      };

      video.addEventListener('loadeddata', captureFirstFrame);
      
      return () => {
        video.removeEventListener('loadeddata', captureFirstFrame);
      };
    }
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  return (
    <section className="video-section">
      <div className="video-container">
        <canvas ref={canvasRef} style={{ display: 'none' }} />
        <video 
          ref={videoRef}
          className="hotel-video"
          muted 
          loop 
          playsInline
          poster={posterUrl}
        >
          <source src="https://www.shutterstock.com/shutterstock/videos/3784657523/preview/stock-footage-aerial-luxury-resort-holiday-landscape-resort-hotel-pool-holiday-background-summer-vacation-at.webm" type="video/webm" />
          Your browser does not support the video tag.
        </video>
        <div className="video-overlay">
          <div className="video-content">
            <div className="play-button" onClick={togglePlay}>
              {isPlaying ? <Pause size={30} /> : <Play size={30} />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
