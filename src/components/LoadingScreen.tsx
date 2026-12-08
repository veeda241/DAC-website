import React, { useCallback, useEffect, useRef, useState } from 'react';
// @ts-ignore
import loadingVideo from '../assets/video/loading-screen.mp4';

interface LoadingScreenProps {
    onFinished: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onFinished }) => {
    const [isFading, setIsFading] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const hasStartedPlayingRef = useRef(false);
    const finishedRef = useRef(false);

    useEffect(() => {
        videoRef.current?.play().catch(() => {
            // Autoplay blocked or interrupted; safety timer or user click will dismiss
        });
    }, []);

    const handleVideoEnd = useCallback(() => {
        if (finishedRef.current) return;
        finishedRef.current = true;
        setIsFading(true);
        setTimeout(() => {
            onFinished();
        }, 500);
    }, [onFinished]);

    useEffect(() => {
        // If video doesn't begin playing after 5s (e.g. broken network), dismiss so site isn't blocked
        const stallTimer = setTimeout(() => {
            if (!hasStartedPlayingRef.current) {
                handleVideoEnd();
            }
        }, 5000);

        // Hard safety cap
        const maxTimer = setTimeout(() => {
            handleVideoEnd();
        }, 10500);

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' || e.key === ' ') {
                handleVideoEnd();
            }
        };
        window.addEventListener('keydown', onKeyDown);

        return () => {
            clearTimeout(stallTimer);
            clearTimeout(maxTimer);
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [handleVideoEnd]);

    return (
        <div
            onClick={handleVideoEnd}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100dvh',
                zIndex: 99999,
                backgroundColor: '#000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                opacity: isFading ? 0 : 1,
                transition: 'opacity 0.5s ease-in-out',
                pointerEvents: isFading ? 'none' : 'auto',
                cursor: 'pointer',
            }}
        >
            <video
                ref={videoRef}
                src={loadingVideo}
                autoPlay
                muted
                playsInline
                preload="auto"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onPlaying={() => {
                    hasStartedPlayingRef.current = true;
                }}
                onEnded={handleVideoEnd}
                onError={() => {
                    handleVideoEnd();
                }}
            />
            <button
                type="button"
                onClick={(e) => {
                    e.stopPropagation();
                    handleVideoEnd();
                }}
                className="absolute bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] right-5 sm:right-6 px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white text-xs font-semibold tracking-wider uppercase transition-colors"
            >
                Skip Intro
            </button>
        </div>
    );
};

export default LoadingScreen;
