// 9:16 reels for Instagram, TikTok and Shorts, cut from real phone-width
// recordings of the app (capture/phone-shots.mjs -> public/phone/*.mp4).
// Silent masters: the music is added in each app at upload.
import React from "react";
import {
  AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile,
  useCurrentFrame,
} from "remotion";
import { fontFamilyBody, fontFamilyDisplay } from "../brand/fonts";

export const REEL_FPS = 30;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const TEAL = "#2dd4bf";
const MUTED = "#aab4c3";

// The screen sits in a phone-shaped frame below the label zone. Instagram's
// own UI covers roughly the top 220 px and the bottom 30%, so labels live in
// y 230-420 and the action in the frame's upper two-thirds.
const SCREEN = { x: 112, y: 430, w: 856, h: 1522 }; // 1080x1920 at 0.793

type Seg = { clip: string; from: number; to: number; rate: number };
const segFrames = (s: Seg) => Math.round(((s.to - s.from) / s.rate) * REEL_FPS);

type Beat = {
  label?: string; // "1. find out where you stand"
  note?: string; // small line under the label
  big?: string; // a hook-sized line instead of a label
  color?: string; // for a short `big` (a score)
  segs: Seg[];
  card?: { title: string; lines: string[]; source: string; seconds: number }; // a text card instead of footage
};
const beatFrames = (b: Beat) => b.card ? b.card.seconds * REEL_FPS : b.segs.reduce((n, s) => n + segFrames(s), 0);

const TextCard: React.FC<{ card: NonNullable<Beat["card"]> }> = ({ card }) => {
  const frame = useCurrentFrame();
  const pop = (i: number) => interpolate(frame, [i * 7, i * 7 + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(900px 900px at 50% 42%, #0b1a1c 0%, #05080b 60%, #000 100%)" }}>
      <div style={{ position: "absolute", left: 96, right: 96, top: 330 }}>
        <div style={{ fontFamily: fontFamilyDisplay, fontWeight: 800, fontSize: 72, color: TEAL, letterSpacing: "-0.015em" }}>{card.title}</div>
        {card.lines.map((l, i) => (
          <div key={l} style={{ opacity: pop(i + 1), transform: `translateY(${(1 - pop(i + 1)) * 18}px)`,
            fontFamily: fontFamilyDisplay, fontWeight: 700, fontSize: 52, lineHeight: 1.2, color: "#fff", marginTop: 44 }}>{l}</div>
        ))}
        <div style={{ opacity: pop(card.lines.length + 1), fontFamily: fontFamilyBody, fontSize: 30, color: MUTED, marginTop: 56 }}>{card.source}</div>
      </div>
    </AbsoluteFill>
  );
};

const Screen: React.FC<{ segs: Seg[] }> = ({ segs }) => {
  const frame = useCurrentFrame();
  const total = segs.reduce((n, s) => n + segFrames(s), 0);
  // A slow push-in over the beat keeps the picture moving between cuts.
  const zoom = interpolate(frame, [0, total], [1, 1.045], clamp);
  let at = 0;
  return (
    <div style={{
      position: "absolute", left: SCREEN.x, top: SCREEN.y, width: SCREEN.w, height: SCREEN.h,
      borderRadius: 44, overflow: "hidden", border: "2px solid rgba(255,255,255,0.14)",
      boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 60px rgba(45,212,191,0.10)", background: "#000",
    }}>
      <div style={{ width: "100%", height: "100%", transform: `scale(${zoom})`, transformOrigin: "50% 30%" }}>
        {segs.map((s, i) => {
          const start = at; at += segFrames(s);
          return (
            <Sequence key={i} from={start} durationInFrames={segFrames(s)} layout="none">
              <OffthreadVideo src={staticFile(`phone/${s.clip}.mp4`)} muted playbackRate={s.rate}
                trimBefore={Math.round(s.from * REEL_FPS)}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            </Sequence>
          );
        })}
      </div>
    </div>
  );
};

const Label: React.FC<{ beat: Beat }> = ({ beat }) => {
  const frame = useCurrentFrame();
  // Labels snap in (no fade on frame 0 of the reel): a 4-frame rise.
  const y = interpolate(frame, [0, 4], [16, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (beat.big) {
    return (
      <div style={{ position: "absolute", left: 70, right: 70, top: 150, transform: `translateY(${y}px)` }}>
        <div style={{
          fontFamily: fontFamilyDisplay, fontWeight: 800, lineHeight: 1.12, color: beat.big.length < 6 ? beat.color ?? TEAL : "#fff",
          fontSize: beat.big.length < 6 ? 150 : 66, textAlign: beat.big.length < 6 ? "center" : "left",
          letterSpacing: "-0.015em", textShadow: "0 4px 24px rgba(0,0,0,0.8)",
          background: "rgba(5,8,11,0.82)", padding: "26px 30px", borderRadius: 26,
        }}>{beat.big}</div>
      </div>
    );
  }
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: 236, transform: `translateY(${y}px)` }}>
      <div style={{ fontFamily: fontFamilyDisplay, fontWeight: 800, fontSize: 58, lineHeight: 1.1, color: "#fff", letterSpacing: "-0.015em" }}>
        {beat.label}
      </div>
      {beat.note && (
        <div style={{ fontFamily: fontFamilyBody, fontWeight: 600, fontSize: 34, color: TEAL, marginTop: 12 }}>{beat.note}</div>
      )}
    </div>
  );
};

const EndCard: React.FC<{ lines: string[]; fine: string }> = ({ lines, fine }) => {
  const frame = useCurrentFrame();
  const pop = (i: number) => interpolate(frame, [i * 6, i * 6 + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(900px 900px at 50% 42%, #0b1a1c 0%, #05080b 60%, #000 100%)" }}>
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
        <div style={{ opacity: pop(0), transform: `scale(${0.9 + 0.1 * pop(0)})` }}>
          <Img src={staticFile("logo.webp")} style={{ width: 150, height: 150 }} />
        </div>
        {lines.map((l, i) => (
          <div key={l} style={{
            opacity: pop(i + 1), transform: `translateY(${(1 - pop(i + 1)) * 20}px)`,
            fontFamily: fontFamilyDisplay, fontWeight: i === lines.length - 1 ? 800 : 700,
            fontSize: i === lines.length - 1 ? 78 : 56, color: i === lines.length - 1 ? TEAL : "#fff",
            letterSpacing: "-0.01em", textAlign: "center",
          }}>{l}</div>
        ))}
        <div style={{ opacity: pop(lines.length + 1), fontFamily: fontFamilyBody, fontSize: 27, color: MUTED, textAlign: "center", maxWidth: 820, lineHeight: 1.35, marginTop: 18 }}>
          {fine}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const FINE = "AI scores are practice estimates. AP® is a registered trademark of the College Board, which is not affiliated with and does not endorse Apex Scholar.";

type ReelSpec = { beats: Beat[]; end: { lines: string[]; seconds: number }; loop?: boolean };

const reelFrames = (r: ReelSpec) => r.beats.reduce((n, b) => n + beatFrames(b), 0) + r.end.seconds * REEL_FPS;

const Reel: React.FC<{ spec: ReelSpec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const total = reelFrames(spec);
  const endAt = total - spec.end.seconds * REEL_FPS;
  let at = 0;
  // The last 12 frames fade the opening back in so the reel loops cleanly.
  const loopIn = spec.loop ? interpolate(frame, [total - 12, total - 1], [0, 1], clamp) : 0;
  const first = spec.beats[0];
  return (
    <AbsoluteFill style={{ background: "#05080b" }}>
      {spec.beats.map((b, i) => {
        const start = at; at += beatFrames(b);
        return (
          <Sequence key={i} from={start} durationInFrames={beatFrames(b)}>
            {b.card ? <TextCard card={b.card} /> : <><Screen segs={b.segs} /><Label beat={b} /></>}
          </Sequence>
        );
      })}
      <Sequence from={endAt}>
        <EndCard lines={spec.end.lines} fine={FINE} />
      </Sequence>
      {loopIn > 0 && (
        <AbsoluteFill style={{ opacity: loopIn, background: "#05080b" }}>
          <Screen segs={[{ ...first.segs[0], to: first.segs[0].from + 0.05 }]} />
          <Label beat={first} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ---- the pinned launch video (hook A): the whole study loop in ~29 s -------

const PINNED: ReelSpec = {
  loop: true,
  beats: [
    { big: "I built a free app for my AP classes. here's everything\u00a0it\u00a0does",
      segs: [{ clip: "p-start", from: 0.6, to: 2.8, rate: 1.5 }] },
    { label: "1. find out where you stand", note: "10 questions · predicted score · no account needed",
      segs: [{ clip: "p-start", from: 3.6, to: 7.6, rate: 2.5 }, { clip: "p-start", from: 34.8, to: 38.6, rate: 2 }] },
    { label: "2. learn your weakest unit", note: "lessons with simulations you can play with",
      segs: [{ clip: "p-sim", from: 1.2, to: 10.0, rate: 2.5 }] },
    { label: "3. ask a tutor anything", note: "one for every AP class",
      segs: [{ clip: "p-tutor", from: 1.4, to: 5.4, rate: 4 }, { clip: "p-tutor", from: 9.7, to: 10.4, rate: 1 },
        { clip: "p-tutor", from: 19.0, to: 22.6, rate: 3 }] },
    { label: "4. take timed practice tests", note: "in the digital exam's layout, full length",
      segs: [{ clip: "p-test", from: 1.4, to: 9.4, rate: 4 }, { clip: "p-test", from: 40.4, to: 44.6, rate: 2.8 }] },
    { label: "5. get FRQs graded point by point", note: "against past exams' published scoring guidelines",
      segs: [{ clip: "p-grade-2", from: 0.6, to: 6.4, rate: 4 }, { clip: "p-grade-2", from: 24.4, to: 32.0, rate: 1.8 }] },
    { label: "6. flashcards that space themselves",
      segs: [{ clip: "p-flash", from: 1.3, to: 9.8, rate: 3.4 }] },
    { label: "7. and a plan for today",
      segs: [{ clip: "p-start", from: 38.6, to: 42.2, rate: 1.4 }] },
  ],
  end: { lines: ["free · no ads", "no account to start", "apex-scholar.com"], seconds: 4 },
};

// ---- hook B: the Grader comeback, 4/7 -> 6/7 (both real gradings) -----------

const COMEBACK: ReelSpec = {
  beats: [
    { big: "this APUSH DBQ got a 4/7",
      segs: [{ clip: "p-grade-1", from: 20.6, to: 23.0, rate: 1 }] },
    { label: "no thesis. didn't source the documents.", note: "graded with the 2025 scoring guidelines",
      segs: [{ clip: "p-grade-1", from: 23.0, to: 31.0, rate: 2.4 }] },
    { label: "rewrote my opening + explained 2 sources",
      segs: [{ clip: "p-grade-2", from: 0.6, to: 6.4, rate: 2.9 }] },
    { big: "6/7",
      segs: [{ clip: "p-grade-2", from: 24.4, to: 33.0, rate: 2 }] },
  ],
  end: { lines: ["free FRQ grading", "apex-scholar.com"], seconds: 3 },
};

// ---- concept #1: the worst possible thesis, then a real one (Row A only) ----

const RED = "#f87171";
const THESIS: ReelSpec = {
  beats: [
    { big: "I wrote the worst possible APUSH thesis to see what the AI would give it",
      segs: [{ clip: "p-thesis-bad", from: 1.4, to: 5.2, rate: 1.6 }] },
    { label: "graded with the real 2025 DBQ scoring guidelines",
      segs: [{ clip: "p-thesis-bad", from: 6.6, to: 8.2, rate: 1.2 }] },
    { big: "0/1", color: RED,
      segs: [{ clip: "p-thesis-bad", from: 14.6, to: 19.9, rate: 1.3 }] },
    { label: "ok. a real one:",
      segs: [{ clip: "p-thesis-good", from: 1.4, to: 10.2, rate: 3.6 }] },
    { big: "1/1",
      segs: [{ clip: "p-thesis-good", from: 21.2, to: 26.6, rate: 1.3 }] },
    { segs: [], card: {
      title: "the 1-point thesis",
      lines: ["1. take a position on the prompt (don't restate it)", "2. give your reasons, or name your categories", "3. keep it in one place: intro or conclusion"],
      source: "from the 2025 APUSH DBQ scoring guidelines",
      seconds: 4 } },
  ],
  end: { lines: ["free FRQ grading", "apex-scholar.com"], seconds: 3 },
};

export const PINNED_FRAMES = reelFrames(PINNED);
export const COMEBACK_FRAMES = reelFrames(COMEBACK);
export const PinnedReel: React.FC = () => <Reel spec={PINNED} />;
export const THESIS_FRAMES = reelFrames(THESIS);
export const ThesisReel: React.FC = () => <Reel spec={THESIS} />;
export const ComebackReel: React.FC = () => <Reel spec={COMEBACK} />;
