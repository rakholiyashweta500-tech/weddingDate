"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music, VolumeX } from "lucide-react";
import { wedding } from "@/data/wedding";

/**
 * Background-music toggle (bottom-right, mirrors the reference `bg-music`).
 *
 * Primary: loops the track configured at `wedding.music.src`
 * (e.g. /public/music/wedding-song.mp3 — drop your own licensed file there).
 * Fallback: if no src is set, plays a self-contained Web Audio ambient pad.
 */
export default function MusicPlayer({ start }: { start?: boolean }) {
  const { music } = wedding;
  const hasFile = Boolean(music.src);

  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // --- Web Audio fallback (no file configured / file failed to load) ---
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const oscRef = useRef<OscillatorNode[]>([]);

  const buildSynth = useCallback(() => {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AC();
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1100;
    filter.connect(master);

    [146.83, 185.0, 220.0, 277.18].forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i % 2 ? "triangle" : "sine";
      osc.frequency.value = f;
      osc.detune.value = (i - 1.5) * 4;
      const g = ctx.createGain();
      g.gain.value = 0.03;
      osc.connect(g);
      g.connect(filter);

      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.05 + i * 0.02;
      const lg = ctx.createGain();
      lg.gain.value = 0.02;
      lfo.connect(lg);
      lg.connect(g.gain);
      lfo.start();
      osc.start();
      oscRef.current.push(osc);
    });

    ctxRef.current = ctx;
    masterRef.current = master;
  }, []);

  const fadeSynth = useCallback(
    (on: boolean) => {
      if (!ctxRef.current) buildSynth();
      const ctx = ctxRef.current!;
      const master = masterRef.current!;
      if (ctx.state === "suspended") ctx.resume();
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(on ? 0.5 : 0, now, on ? 1.1 : 0.5);
    },
    [buildSynth]
  );

  const toggle = useCallback(() => {
    const next = !playing;

    if (hasFile && !failed) {
      const el = audioRef.current;
      if (!el) return;
      if (next) {
        el.volume = music.volume ?? 0.55;
        el.play()
          .then(() => setPlaying(true))
          .catch(() => {
            // File missing / blocked → fall back to synth.
            setFailed(true);
            fadeSynth(true);
            setPlaying(true);
          });
      } else {
        el.pause();
        setPlaying(false);
      }
      return;
    }

    // Synth path
    fadeSynth(next);
    setPlaying(next);
  }, [playing, hasFile, failed, music.volume, fadeSynth]);

  // Nudge autoplay once the invitation opens (browsers may block without a
  // gesture; the button stays the reliable control).
  useEffect(() => {
    if (start && !playing) {
      const id = setTimeout(() => toggle(), 400);
      return () => clearTimeout(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start]);

  useEffect(() => {
    const oscs = oscRef.current;
    const ctx = ctxRef.current;
    return () => {
      oscs.forEach((o) => {
        try {
          o.stop();
        } catch {
          /* noop */
        }
      });
      ctx?.close();
    };
  }, []);

  return (
    <>
      {hasFile && (
        <audio
          ref={audioRef}
          src={music.src}
          loop
          preload="auto"
          onError={() => setFailed(true)}
        />
      )}

      <motion.button
        onClick={toggle}
        aria-label={playing ? `Pause ${music.title}` : `Play ${music.title}`}
        title={music.title}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, duration: 0.5 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-7 right-7 z-[60] flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-white/80 text-rose-deep shadow-md backdrop-blur"
      >
        {playing && (
          <>
            <motion.span
              className="absolute inset-0 rounded-full border border-gold"
              animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            />
            {/* tiny equaliser bars */}
            <span className="absolute -right-1 -top-1 flex h-4 items-end gap-[2px] rounded bg-rose-deep px-[3px] py-[2px]">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="w-[2px] rounded-full bg-gold-light"
                  animate={{ height: [3, 9, 4, 8, 3] }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.15,
                  }}
                />
              ))}
            </span>
          </>
        )}
        {playing ? (
          <Music className="h-5 w-5" />
        ) : (
          <VolumeX className="h-5 w-5" />
        )}
      </motion.button>
    </>
  );
}
