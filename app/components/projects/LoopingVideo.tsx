'use client';

import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type LoopingVideoProps = {
    src: string;
    /** Shown until the video plays, and instead of it with reduced motion. */
    poster: string;
    /** What the video shows. */
    label: string;
};

// A short silent recording that loops while it is on screen. It never starts
// by itself for visitors who ask for less motion, and the button lets anyone
// pause or play it.
export default function LoopingVideo({
    src,
    poster,
    label,
}: LoopingVideoProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    // Set when the visitor pauses, so scrolling back doesn't start it again.
    const pausedByVisitor = useRef(false);
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        const reduceMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) video.pause();
                else if (!reduceMotion && !pausedByVisitor.current)
                    // Autoplay can be refused, e.g. in low power mode. The
                    // poster and the play button are still there then.
                    video.play().catch(() => {});
            },
            { threshold: 0.5 }
        );
        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    const toggle = () => {
        const video = videoRef.current;
        if (!video) return;
        pausedByVisitor.current = !video.paused;
        if (video.paused) video.play().catch(() => {});
        else video.pause();
    };

    const Icon = playing ? Pause : Play;

    return (
        <div className="relative w-full h-full">
            <video
                ref={videoRef}
                src={src}
                poster={poster}
                aria-label={label}
                muted
                loop
                playsInline
                preload="metadata"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                className="w-full h-full object-cover"
            />
            <button
                type="button"
                onClick={toggle}
                aria-label={playing ? 'Pause the video' : 'Play the video'}
                className="absolute bottom-1 right-1 flex items-center justify-center size-11 cursor-pointer group"
            >
                <span className="flex items-center justify-center size-8 rounded-full bg-black/60 text-white transition-colors duration-300 group-hover:bg-black">
                    <Icon size={14} fill="currentColor" aria-hidden="true" />
                </span>
            </button>
        </div>
    );
}
