"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { siteConfig } from "@/data/site";

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [ready, setReady] = useState(false);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const audio = new Audio(siteConfig.music.src);
    audio.loop = true;
    audio.preload = "metadata";
    audio.volume = 0.45;

    const onCanPlay = () => setReady(true);
    const onError = () => setMissing(true);

    audio.addEventListener("canplaythrough", onCanPlay);
    audio.addEventListener("error", onError);
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeEventListener("canplaythrough", onCanPlay);
      audio.removeEventListener("error", onError);
      audioRef.current = null;
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || missing) {
      setExpanded(true);
      return;
    }

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setExpanded(true);
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setMuted(audio.muted);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[55] section-padding !px-0">
      <AnimatePresence>
        {expanded ? (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            className="glass glow-ring mb-3 w-[min(18rem,calc(100vw-2.5rem))] rounded-3xl p-4"
          >
            <p className="text-xs uppercase tracking-[0.28em] text-gold/75">Now playing</p>
            <p className="mt-2 font-serif text-xl text-warm-white">{siteConfig.music.title}</p>
            <p className="mt-1 text-sm text-beige/65">{siteConfig.music.artist}</p>
            {missing ? (
              <p className="mt-3 text-xs leading-relaxed text-blush/90">
                Add your track at <code className="text-warm-white/80">public/audio/our-song.mp3</code>
              </p>
            ) : null}
            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/15 text-warm-white"
                aria-label={playing ? "Pause music" : "Play music"}
              >
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-warm-white"
                aria-label={muted ? "Unmute" : "Mute"}
                disabled={missing}
              >
                {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="ml-auto text-xs uppercase tracking-[0.22em] text-beige/60"
              >
                Hide
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => {
          if (!expanded) {
            setExpanded(true);
            if (!playing && ready && !missing) void togglePlay();
            return;
          }
          void togglePlay();
        }}
        className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-gold/35 bg-charcoal/80 text-gold-soft shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        aria-label="Open music player"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
      >
        <Music2 size={18} className={playing ? "animate-pulse" : ""} />
      </motion.button>
    </div>
  );
}
