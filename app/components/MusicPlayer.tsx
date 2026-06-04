"use client";

import { useEffect, useRef, useState } from "react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [hovered, setHovered] = useState(false);
  const autoplayAttemptedRef = useRef(false);

  useEffect(() => {
    const audio = new Audio("/music/background.mp3");
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;

    const tryAutoplay = () => {
      if (autoplayAttemptedRef.current) return;
      autoplayAttemptedRef.current = true;
      audio.play()
        .then(() => setPlaying(true))
        .catch(() => {
          // Autoplay blocked by browser — wait for first user interaction
          const playOnInteraction = () => {
            audio.play()
              .then(() => setPlaying(true))
              .catch(() => {});
            document.removeEventListener("click", playOnInteraction);
            document.removeEventListener("touchstart", playOnInteraction);
            document.removeEventListener("keydown", playOnInteraction);
          };
          document.addEventListener("click", playOnInteraction, { once: true });
          document.addEventListener("touchstart", playOnInteraction, { once: true });
          document.addEventListener("keydown", playOnInteraction, { once: true });
        });
    };

    const handleCanPlay = () => {
      setReady(true);
      tryAutoplay();
    };
    audio.addEventListener("canplaythrough", handleCanPlay);
    audio.addEventListener("error", () => setReady(false));

    return () => {
      audio.removeEventListener("canplaythrough", handleCanPlay);
      audio.pause();
      audio.src = "";
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  /* Animated bars SVG */
  const Bars = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
      <rect x="1"  y="6"  width="3" height="12" rx="1.5"
        style={{ animation: playing ? "bar1 0.8s ease-in-out infinite alternate" : "none", transformOrigin: "bottom" }} />
      <rect x="6"  y="3"  width="3" height="15" rx="1.5"
        style={{ animation: playing ? "bar2 0.8s 0.15s ease-in-out infinite alternate" : "none", transformOrigin: "bottom" }} />
      <rect x="11" y="8"  width="3" height="10" rx="1.5"
        style={{ animation: playing ? "bar3 0.8s 0.3s ease-in-out infinite alternate" : "none", transformOrigin: "bottom" }} />
    </svg>
  );

  return (
    <>
      <style>{`
        @keyframes bar1 { from { transform: scaleY(0.3); } to { transform: scaleY(1); } }
        @keyframes bar2 { from { transform: scaleY(0.5); } to { transform: scaleY(1); } }
        @keyframes bar3 { from { transform: scaleY(0.2); } to { transform: scaleY(0.85); } }
        @keyframes musicPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(196,164,90,0.5); }
          50%       { box-shadow: 0 0 0 8px rgba(196,164,90,0); }
        }
        .music-btn {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          z-index: 9999;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.65rem 1.1rem 0.65rem 0.9rem;
          background: var(--charcoal);
          color: var(--cream-light);
          border: 1px solid rgba(196,164,90,0.3);
          border-radius: 2rem;
          cursor: pointer;
          font-family: var(--font-body), sans-serif;
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          transition: all 0.3s ease;
          backdrop-filter: blur(8px);
          overflow: hidden;
        }
        .music-btn.playing {
          animation: musicPulse 2s ease-in-out infinite;
          border-color: rgba(196,164,90,0.7);
        }
        .music-btn:hover {
          background: var(--gold-dark);
          border-color: var(--gold);
          transform: translateY(-2px);
        }
        .music-btn-label {
          max-width: 0;
          overflow: hidden;
          white-space: nowrap;
          transition: max-width 0.35s ease, opacity 0.3s ease;
          opacity: 0;
        }
        .music-btn:hover .music-btn-label {
          max-width: 120px;
          opacity: 1;
        }
        .music-gold-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--gold);
          flex-shrink: 0;
          transition: transform 0.3s ease;
        }
        .music-btn.playing .music-gold-dot {
          animation: bar1 0.6s ease-in-out infinite alternate;
        }
      `}</style>

      <button
        onClick={toggle}
        className={`music-btn${playing ? " playing" : ""}`}
        title={playing ? "Pause musik" : "Putar musik"}
        aria-label={playing ? "Pause musik latar" : "Putar musik latar"}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <span className="music-gold-dot" />
        <Bars />
        <span className="music-btn-label">
          {playing ? "Pause" : "Music"}
        </span>
      </button>
    </>
  );
}
