import { useEffect, useRef, useState } from 'react';

// Reads lines aloud with the browser's own speech engine (ListenLab, ChartMatchLab, QuestionLab), so there are no audio files.

/** The best voice for a language code: the exact region first, then the same language. zh never falls back to Cantonese. Exported for tests. */
export const pickVoice = (voices, code) => {
  const norm = (v) => v.lang.replace('_', '-');
  return voices.find((v) => norm(v) === code) || (code === 'zh-CN' ? null : voices.find((v) => norm(v).startsWith(code.slice(0, 2)))) || null;
};

const synth = () => (typeof window !== 'undefined' && window.speechSynthesis) || null;

/** `voice` is null when the device has none; `at` is the line being read, −1 when silent. play(lines, { rate, two, done }). */
export default function useReader(code) {
  const [voice, setVoice] = useState(null);
  const [at, setAt] = useState(-1);
  const run = useRef(0); // a stopped or replaced reading must not start its next line

  useEffect(() => {
    const s = synth();
    if (!s) return undefined;
    const load = () => setVoice(pickVoice(s.getVoices(), code));
    load();
    s.addEventListener?.('voiceschanged', load);
    return () => { run.current += 1; s.removeEventListener?.('voiceschanged', load); s.cancel(); };
  }, [code]);

  const stop = () => { run.current += 1; synth()?.cancel(); setAt(-1); };
  const play = (lines, { rate = 1, two = false, done } = {}) => {
    stop();
    const id = run.current;
    const say = (i) => {
      if (id !== run.current) return;
      if (i >= lines.length) { setAt(-1); done?.(); return; }
      setAt(i);
      const u = new SpeechSynthesisUtterance(lines[i]); // one line at a time: Chrome cuts long readings off
      u.voice = voice; u.lang = code; u.rate = rate;
      if (two) u.pitch = i % 2 ? 0.8 : 1.15; // one device voice plays both speakers
      u.onend = () => say(i + 1);
      u.onerror = () => { if (id === run.current) { setAt(-1); done?.(); } };
      synth().speak(u);
    };
    say(0);
  };
  return { voice, at, playing: at >= 0, play, stop };
}
