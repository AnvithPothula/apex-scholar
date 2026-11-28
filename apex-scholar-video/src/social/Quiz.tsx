// Concept #2: "Can you get this in 10 seconds?" One question from Apex's own
// study packs, a 10-second countdown, the answer and why, then a real clip
// of the practice tests. The reel loops back onto the question.
import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { fontFamilyBody, fontFamilyDisplay } from "../brand/fonts";
import { REEL_FPS } from "./Reels";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const TEAL = "#2dd4bf";
const MUTED = "#aab4c3";
const ASK = 11 * REEL_FPS; // 0.5 s to read, 10 s countdown, 0.5 s hold
const REVEAL = 3.5 * REEL_FPS;
const OUTRO = 3 * REEL_FPS;
export const QUIZ_FRAMES = ASK + REVEAL + OUTRO;

// Just enough math typesetting for limits and fractions.
export const Frac: React.FC<{ n: React.ReactNode; d: React.ReactNode }> = ({ n, d }) => (
  <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle", margin: "0 10px" }}>
    <span style={{ padding: "0 8px 6px" }}>{n}</span>
    <span style={{ borderTop: "4px solid currentColor", padding: "6px 8px 0" }}>{d}</span>
  </span>
);
export const Lim: React.FC<{ to: string }> = ({ to }) => (
  <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle", marginRight: 6 }}>
    <span>lim</span><span style={{ fontSize: "0.45em", marginTop: -6 }}>x → {to}</span>
  </span>
);

export type QuizProps = {
  subject: string;
  question: React.ReactNode;
  choices: string[];
  answer: number;
  why: string;
};

export const QuizReel: React.FC<QuizProps> = ({ subject, question, choices, answer, why }) => {
  const frame = useCurrentFrame();
  const left = Math.min(10, Math.max(0, Math.ceil(10 - (frame - 0.5 * REEL_FPS) / REEL_FPS)));
  const progress = interpolate(frame, [0.5 * REEL_FPS, 10.5 * REEL_FPS], [1, 0], clamp);
  const revealed = frame >= ASK;
  const r = interpolate(frame, [ASK, ASK + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const R = 70; const C = 2 * Math.PI * R;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(1000px 1000px at 50% 35%, #0b1a1c 0%, #05080b 60%, #000 100%)" }}>
      <Sequence durationInFrames={ASK + REVEAL}>
        {/* Hook: on screen from frame 0, no fade. */}
        <div style={{ position: "absolute", left: 80, right: 80, top: 200 }}>
          <div style={{ fontFamily: fontFamilyDisplay, fontWeight: 800, fontSize: 70, lineHeight: 1.1, color: "#fff", letterSpacing: "-0.015em" }}>
            Can you get this in 10 seconds?
          </div>
          <div style={{ display: "inline-block", marginTop: 20, fontFamily: fontFamilyBody, fontWeight: 700, fontSize: 34, color: "#05080b", background: TEAL, borderRadius: 999, padding: "6px 22px" }}>
            {subject}
          </div>
        </div>
        {/* Countdown */}
        <div style={{ position: "absolute", right: 90, top: 205, width: 160, height: 160 }}>
          <svg width={160} height={160} style={{ transform: "rotate(-90deg)" }}>
            <circle cx={80} cy={80} r={R} stroke="rgba(255,255,255,0.12)" strokeWidth={12} fill="none" />
            <circle cx={80} cy={80} r={R} stroke={left <= 3 ? "#f87171" : TEAL} strokeWidth={12} fill="none"
              strokeDasharray={C} strokeDashoffset={C * (1 - progress)} strokeLinecap="round" />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: fontFamilyDisplay, fontWeight: 800, fontSize: 64, color: "#fff" }}>{revealed ? "✓" : left}</div>
        </div>
        {/* Question */}
        <div style={{ position: "absolute", left: 80, right: 80, top: 480, padding: "50px 40px", borderRadius: 32,
          background: "rgba(255,255,255,0.05)", border: "2px solid rgba(255,255,255,0.12)",
          fontFamily: fontFamilyDisplay, fontWeight: 600, fontSize: 64, color: "#fff", textAlign: "center" }}>
          {question}
        </div>
        {/* Choices */}
        <div style={{ position: "absolute", left: 80, right: 80, top: 860, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {choices.map((c, i) => {
            const right = i === answer;
            return (
              <div key={c} style={{
                display: "flex", alignItems: "center", gap: 20, padding: "28px 28px", borderRadius: 24,
                fontFamily: fontFamilyDisplay, fontWeight: 700, fontSize: 46, color: "#fff",
                border: `3px solid ${revealed && right ? TEAL : "rgba(255,255,255,0.16)"}`,
                background: revealed && right ? `rgba(45,212,191,${0.18 * r})` : "rgba(255,255,255,0.04)",
                opacity: revealed && !right ? 1 - 0.6 * r : 1,
              }}>
                <span style={{ width: 56, height: 56, borderRadius: 999, border: "3px solid currentColor", display: "flex",
                  alignItems: "center", justifyContent: "center", fontSize: 30, flexShrink: 0 }}>{"ABCD"[i]}</span>
                {c}
              </div>
            );
          })}
        </div>
        {/* During the countdown: the comment prompt. After: why. */}
        <div style={{ position: "absolute", left: 80, right: 80, top: 1180, fontFamily: fontFamilyBody, fontWeight: 600, fontSize: 40,
          color: revealed ? "#fff" : MUTED, lineHeight: 1.3, opacity: revealed ? r : 1 }}>
          {revealed ? <><span style={{ color: TEAL, fontWeight: 700 }}>Answer: {choices[answer]}</span><br />{why}</> : "comment your answer before it shows"}
        </div>
      </Sequence>
      {/* Outro: a real clip of the practice tests, then the link. */}
      <Sequence from={ASK + REVEAL}>
        <div style={{ position: "absolute", left: 80, right: 80, top: 220, fontFamily: fontFamilyDisplay, fontWeight: 800, fontSize: 58, color: "#fff", lineHeight: 1.1 }}>
          more like this, free:
          <div style={{ color: TEAL, fontSize: 70, marginTop: 10 }}>apex-scholar.com</div>
        </div>
        <div style={{ position: "absolute", left: 172, top: 470, width: 736, height: 1308, borderRadius: 40, overflow: "hidden",
          border: "2px solid rgba(255,255,255,0.14)", boxShadow: "0 30px 80px rgba(0,0,0,0.6)" }}>
          <OffthreadVideo src={staticFile("phone/p-test.mp4")} muted playbackRate={1.4} trimBefore={Math.round(40.4 * REEL_FPS)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};

// Two Calc AB checkpoints from apCalculusAbUnit1.js (topics 1.6 and 1.15), answers re-checked.
export const CALC_FACTOR: QuizProps = {
  subject: "AP Calc AB",
  question: <><Lim to="−2" /> <Frac n="x² + 5x + 6" d="x + 2" /></>,
  choices: ["0", "−1", "1", "does not exist"],
  answer: 2,
  why: "Factor: (x + 2)(x + 3) over (x + 2) is x + 3, and −2 + 3 = 1. Plugging in first gives 0/0, which isn't the answer.",
};
export const CALC_INFINITY: QuizProps = {
  subject: "AP Calc AB",
  question: <><Lim to="∞" /> <Frac n="2x³ + x" d="7x³ − 4" /></>,
  choices: ["0", "2/7", "∞", "2"],
  answer: 1,
  why: "Same degree on top and bottom, so the limit is the ratio of the leading coefficients: 2/7.",
};

// Wrappers: question JSX can't be passed as (serialized) composition props.
export const QuizFactor: React.FC = () => <QuizReel {...CALC_FACTOR} />;
export const QuizInfinity: React.FC = () => <QuizReel {...CALC_INFINITY} />;
