import { useEffect, useRef, useState } from 'react';

let stopOther = null; // whichever sim is playing now: only one sounds at a time

/**
 * Plays notes with Web Audio: `play([{ m, t, d, g, type, id }])`, where m is the MIDI pitch, t and d are seconds,
 * g is loudness (0 to 1) and `id` becomes `now` while the note sounds. Playing again or leaving the page stops the old notes.
 */
export function useTones() {
  const [now, setNow] = useState(null);
  const ref = useRef({ ac: null, live: [], timers: [] });
  const quiet = () => {
    const r = ref.current;
    r.timers.forEach(clearTimeout);
    r.live.forEach((o) => { try { o.stop(); } catch { /* already stopped */ } });
    r.timers = [];
    r.live = [];
  };
  useEffect(() => () => { quiet(); stopOther = null; }, []);
  const stop = () => { quiet(); setNow(null); };
  const play = (notes) => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    stopOther?.();
    stopOther = stop;
    stop();
    const r = ref.current;
    r.ac = r.ac || new AC();
    r.ac.resume?.();
    const t0 = r.ac.currentTime + 0.05;
    notes.forEach(({ m, t, d, g = 0.22, type = 'triangle', id }) => {
      const osc = r.ac.createOscillator();
      const gain = r.ac.createGain();
      osc.type = type;
      osc.frequency.value = 440 * 2 ** ((m - 69) / 12);
      gain.gain.setValueAtTime(0, t0 + t);
      gain.gain.linearRampToValueAtTime(g, t0 + t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + t + d);
      osc.connect(gain).connect(r.ac.destination);
      osc.start(t0 + t);
      osc.stop(t0 + t + d + 0.02);
      r.live.push(osc);
      if (id !== undefined) r.timers.push(setTimeout(() => setNow(id), (0.05 + t) * 1000));
    });
    r.timers.push(setTimeout(stop, (0.1 + Math.max(...notes.map((n) => n.t + n.d))) * 1000));
  };
  return { now, play, stop, playing: now !== null };
}

export const PLAY = 'px-3 py-1.5 rounded-md bg-primary-500 text-base-950 font-medium text-body-sm';
