import { useEffect, useRef, useState, useImperativeHandle, forwardRef, useCallback } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Romantic corner music player.
 * 1. Attempts to play the custom MP3 configured at `musicPath`.
 * 2. If no MP3 file is provided or loading fails, gracefully synthesizes a
 *    soft, dreamy Web Audio music-box waltz (Fmaj7 → Dm7 → Bbmaj7 → C9)
 *    with zero console errors and zero autoplay violations.
 */
const MusicPlayer = forwardRef(function MusicPlayer({ musicPath, title = 'Our Song' }, ref) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState('uninitialized'); // 'audio' | 'synth' | 'uninitialized'
  const [notice, setNotice] = useState(false);

  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const synthTimerRef = useRef(null);
  const masterGainRef = useRef(null);
  const isPlayingRef = useRef(false);

  const stopSynth = useCallback(() => {
    if (synthTimerRef.current) {
      window.clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
    if (masterGainRef.current && audioCtxRef.current) {
      try {
        const now = audioCtxRef.current.currentTime;
        masterGainRef.current.gain.cancelScheduledValues(now);
        masterGainRef.current.gain.setTargetAtTime(0.0001, now, 0.15);
      } catch {
        // Ignore audio context state errors
      }
    }
  }, []);

  const startSynth = useCallback(() => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return false;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      if (!masterGainRef.current) {
        const gain = ctx.createGain();
        gain.gain.value = 0.0001;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 1850;
        gain.connect(filter);
        filter.connect(ctx.destination);
        masterGainRef.current = gain;
      }

      const now = ctx.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.setTargetAtTime(0.16, now, 0.45);

      // Gentle romantic waltz chord progression in F major (Hz)
      const progression = [
        [174.61, 220.0, 261.63, 329.63, 440.0], // Fmaj7
        [146.83, 220.0, 261.63, 349.23, 392.0], // Dm7(11)
        [116.54, 174.61, 220.0, 293.66, 349.23], // Bbmaj7
        [130.81, 196.0, 233.08, 293.66, 329.63], // C9
      ];
      const pattern = [0, 2, 3, 4, 3, 1];
      let step = 0;

      const playNote = (freq, duration = 2.4, volume = 0.22) => {
        if (!audioCtxRef.current || !masterGainRef.current) return;
        const t = audioCtxRef.current.currentTime;
        const osc = audioCtxRef.current.createOscillator();
        const overtone = audioCtxRef.current.createOscillator();
        const env = audioCtxRef.current.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(freq * 2, t);

        const overtoneGain = audioCtxRef.current.createGain();
        overtoneGain.gain.value = 0.08;

        env.gain.setValueAtTime(0.0001, t);
        env.gain.exponentialRampToValueAtTime(volume, t + 0.06);
        env.gain.exponentialRampToValueAtTime(0.0001, t + duration);

        osc.connect(env);
        overtone.connect(overtoneGain);
        overtoneGain.connect(env);
        env.connect(masterGainRef.current);

        osc.start(t);
        overtone.start(t);
        osc.stop(t + duration + 0.05);
        overtone.stop(t + duration + 0.05);
      };

      const tick = () => {
        if (!isPlayingRef.current) return;
        const chordIndex = Math.floor(step / pattern.length) % progression.length;
        const notePos = pattern[step % pattern.length];
        const chord = progression[chordIndex];

        if (notePos === 0) {
          playNote(chord[0], 3.8, 0.24);
        }
        playNote(chord[notePos] * (step % 12 === 9 ? 2 : 1), 2.3, 0.16);
        step += 1;
      };

      if (synthTimerRef.current) window.clearInterval(synthTimerRef.current);
      tick();
      synthTimerRef.current = window.setInterval(tick, 620);
      setMode('synth');
      return true;
    } catch {
      return false;
    }
  }, []);

  const startMusic = useCallback(async () => {
    if (isPlayingRef.current) return;
    isPlayingRef.current = true;
    setIsPlaying(true);

    // First try user's MP3 file if available
    if (musicPath && mode !== 'synth') {
      try {
        if (!audioRef.current) {
          const audio = new Audio(musicPath);
          audio.loop = true;
          audio.volume = 0.42;
          audio.preload = 'metadata';
          audioRef.current = audio;
        }
        await audioRef.current.play();
        setMode('audio');
        return;
      } catch {
        // Missing file or blocked — fall back gracefully to gentle Web Audio music box
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current = null;
        }
      }
    }

    const ok = startSynth();
    if (!ok) {
      isPlayingRef.current = false;
      setIsPlaying(false);
    } else {
      setNotice(true);
      window.setTimeout(() => setNotice(false), 3200);
    }
  }, [musicPath, mode, startSynth]);

  const stopMusic = useCallback(() => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    if (audioRef.current) {
      try {
        audioRef.current.pause();
      } catch {
        // ignore
      }
    }
    stopSynth();
  }, [stopSynth]);

  const toggleMusic = useCallback(() => {
    if (isPlayingRef.current) {
      stopMusic();
    } else {
      startMusic();
    }
  }, [startMusic, stopMusic]);

  useImperativeHandle(ref, () => ({
    start: startMusic,
    stop: stopMusic,
    toggle: toggleMusic,
    isPlaying: () => isPlayingRef.current,
  }));

  useEffect(() => {
    return () => {
      isPlayingRef.current = false;
      stopSynth();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, [stopSynth]);

  return (
    <div className="fixed right-4 top-4 z-40 flex flex-col items-end gap-2 sm:right-6 sm:top-6">
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        aria-pressed={isPlaying}
        className="glass-panel group flex items-center gap-2.5 rounded-full px-3.5 py-2 text-xs font-medium tracking-wide text-cream-100/95 transition hover:border-rosegold-200/50 hover:bg-burgundy-800/45 sm:px-4 sm:py-2.5"
      >
        {isPlaying ? (
          <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
            <span className="h-2 w-[2.5px] animate-pulse rounded-full bg-rosegold-200" />
            <span
              className="h-3.5 w-[2.5px] animate-pulse rounded-full bg-blush-200"
              style={{ animationDelay: '150ms' }}
            />
            <span
              className="h-2.5 w-[2.5px] animate-pulse rounded-full bg-champagne-200"
              style={{ animationDelay: '300ms' }}
            />
          </span>
        ) : (
          <Music className="h-3.5 w-3.5 text-rosegold-200/90" aria-hidden="true" />
        )}

        <span className="hidden sm:inline">{isPlaying ? title : 'Music'}</span>

        {isPlaying ? (
          <Volume2 className="h-4 w-4 text-blush-200" aria-hidden="true" />
        ) : (
          <VolumeX className="h-4 w-4 text-cream-100/70" aria-hidden="true" />
        )}
      </button>

      <AnimatePresence>
        {notice && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="glass-panel rounded-full px-3 py-1 text-[11px] text-blush-100/90"
          >
            Playing romantic music-box melody ✨
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

export default MusicPlayer;
