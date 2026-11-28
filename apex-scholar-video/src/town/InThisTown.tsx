// "In this town" story: one standalone blocky 3D story, one shot per voiced line.
// Voice: scripts/town-tts.py writes public/town/<id>.wav + manifest.json, and
// calculateMetadata turns those durations into shot lengths. Captions come from
// story.json `text`, timed across each line's audio.
import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { fontFamilyDisplay, waitForFonts } from "../brand/fonts";
import S1 from "./s1.json";
import S2 from "./s2.json";
import {
  Block, Card, Clouds, HERO, Kid, Lights, ROOM, Room, ShotCamera, Town, canvasTex, extraLook, font, qTex, scoreTex, Expr,
} from "./kit";

export const TOWN_FPS = 30;
const END_CARD = Math.round(2.6 * TOWN_FPS);
const PAD = 0.25; // seconds of air after each line
const MIN_SHOT = 1.4;

type Line = {
  id: string; scene: string; text: string; say?: string; day?: string; score?: string; mood?: string;
  beats?: string[]; gap?: number;
  screen?: "grader" | "cards"; from?: number; // the laptop screen, and how far along it starts
};
// Each story stands alone: its script (src/town/<id>.json), its voice
// (public/town/<id>/), and the feature its end card names.
const STORIES = { s1: S1 as Line[], s2: S2 as Line[] };
export type StoryId = keyof typeof STORIES;
const END: Record<StoryId, { title: string; note: string }> = {
  s1: { title: "Free AP FRQ grader", note: "AI estimate based on past exams' published scoring guidelines" },
  s2: { title: "Free AP flashcards + a daily plan", note: "Spaced repetition: each card comes back before you forget it" },
};

export type TownProps = { story: StoryId; shots: number[]; music: boolean };

export const townMetadata = async ({ props }: { props: TownProps }) => {
  await waitForFonts();
  const res = await fetch(staticFile(`town/${props.story}/manifest.json`));
  const { durations } = (await res.json()) as { durations: Record<string, number> };
  const shots = STORIES[props.story].map((l) => Math.ceil(Math.max(MIN_SHOT, (durations[l.id] ?? 2) + PAD) * TOWN_FPS));
  return { durationInFrames: shots.reduce((a, b) => a + b, 0) + END_CARD, props: { ...props, shots } };
};

const starts = (shots: number[]) => shots.reduce<number[]>((acc, _, i) => [...acc, i ? acc[i - 1] + shots[i - 1] : 0], []);

// ---- crowd placements (fixed, so every render is identical) -------------------

// The line runs from the hero's door down the path toward the street (camera
// side), then bends along the road: depth reads well in a vertical frame.
const QUEUE = Array.from({ length: 11 }, (_, i) => {
  const onPath = i < 4;
  const x = onPath ? 0.8 + ((i * 7) % 3 - 1) * 0.12 : 1.9 + (i - 4) * 1.25;
  const z = onPath ? 2.4 + i * 1.15 : 6.6 + ((i * 5) % 3) * 0.15;
  return { x, z, rotY: onPath ? Math.PI : -Math.PI / 2 - 0.35, look: extraLook(i + 2), seed: i * 3 };
});
const CROWD = Array.from({ length: 7 }, (_, i) => ({ x: -6 + i * 2, z: 4.6 + ((i * 5) % 3) * 0.35, look: extraLook(i + 9), seed: i * 5 }));
const WALKERS = Array.from({ length: 8 }, (_, i) => ({ x: -34 + i * 8.5, z: 4 + (i % 2) * 0.7, look: extraLook(i + 20), seed: i * 7 }));

const sheetTex = () => canvasTex("blank-dbq", 400, 520, (g) => {
  g.fillStyle = "#fbfaf6"; g.fillRect(0, 0, 400, 520);
  g.fillStyle = "#111827"; g.font = font(800, 54); g.fillText("DBQ", 30, 70);
  g.fillStyle = "#9ca3af"; g.font = font(800, 120); g.textAlign = "center"; g.fillText("?/7", 200, 230);
  g.strokeStyle = "#374151"; g.lineWidth = 5;
  for (let y = 310; y < 500; y += 36) { g.beginPath(); g.moveTo(40, y); g.lineTo(330, y - 4); g.stroke(); }
});
const phoneTex = () => canvasTex("phone", 300, 560, (g) => {
  g.fillStyle = "#0f172a"; g.fillRect(0, 0, 300, 560);
  g.fillStyle = "#14b8a6"; g.beginPath(); g.roundRect(22, 300, 256, 120, 22); g.fill();
  g.fillStyle = "#ffffff"; g.font = font(800, 30); g.fillText("apex-scholar", 40, 350); g.fillText(".com/grader", 40, 392);
  g.fillStyle = "#94a3b8"; g.font = font(600, 22); g.fillText("Sent to 10 people ✓", 40, 456);
});

// ---- scenes -------------------------------------------------------------------

type SceneProps = { line: Line; t: number; dur: number; frame: number };

const Queue: React.FC<SceneProps & { reverse?: boolean; phone?: boolean }> = ({ t, dur, frame, reverse, phone }) => {
  const happy = reverse || phone;
  return (
    <>
      <Lights night />
      <Town night lit={(i) => (i === 2 ? 1 : 0.35)} />
      <Kid p={[-0.4, 0, 1.2]} rotY={phone ? -0.85 : 0} look={HERO} frame={frame} seed={1}
        face={phone ? "smug" : "neutral"} hold={phone ? phoneTex() : null} holdSize={[0.5, 0.9]} />
      {QUEUE.map((k, i) => (
        <Kid key={i} p={[k.x, 0, k.z]} rotY={k.rotY + ((i % 3) - 1) * 0.12} look={k.look} frame={frame} seed={k.seed}
          face={happy ? (i % 2 ? "happy" : "shock") : i % 3 === 0 ? "worried" : "neutral"}
          hold={i % 2 ? sheetTex() : null} headYaw={((i % 3) - 1) * 0.2} />
      ))}
      {phone ? (
        <ShotCamera t={t} dur={dur} from={[-5.2, 2.0, 3.4]} to={[-4.4, 1.9, 3.0]} look={[-0.4, 1.05, 1.3]} fov={40} />
      ) : reverse ? (
        <ShotCamera t={t} dur={dur} from={[16, 5.2, 12.5]} to={[12.5, 4, 10.5]} look={[1, 1.3, 3]} fov={40} />
      ) : (
        <ShotCamera t={t} dur={dur} from={[2, 9, 26]} to={[-3, 7, 16]} look={[0, 1.2, 3]} lookTo={[0, 1.3, 2.4]} fov={40} />
      )}
    </>
  );
};

const TownDay: React.FC<SceneProps> = ({ t, dur, frame }) => (
  <>
    <Lights night={false} />
    <Clouds t={t} />
    <Town night={false} />
    {WALKERS.map((k, i) => {
      const phase = (frame / TOWN_FPS) * 7 + i;
      return <Kid key={i} p={[k.x + (frame / TOWN_FPS) * 1.4, 0, k.z]} rotY={Math.PI / 2} look={k.look} frame={frame} seed={k.seed} walk={phase} face="neutral" />;
    })}
    <ShotCamera t={t} dur={dur} from={[-34, 24, 42]} to={[-14, 13, 27]} look={[0, 2, -8]} lookTo={[2, 2, -4]} fov={42} />
  </>
);

// `july`: the same crowd once scores are out, every sheet a 5-7 and nobody worried.
// `tired`: test morning after a night of cramming, nothing in hand, heads down.
const Crowd: React.FC<SceneProps & { july?: boolean; tired?: boolean }> = ({ t, dur, frame, july, tired }) => (
  <>
    <Lights night={false} />
    <Clouds t={t} />
    <Town night={false} />
    {CROWD.map((k, i) => (
      <group key={i}>
        <Kid p={[k.x, 0, k.z]} rotY={((i % 3) - 1) * 0.2} look={k.look} frame={frame} seed={k.seed}
          face={july ? (i % 3 ? "happy" : "smug") : i % 2 ? "worried" : "sad"}
          hold={july ? scoreTex(`${5 + (i % 3)}/7`) : tired ? null : sheetTex()} headPitch={july ? 0 : tired ? 0.3 : 0.15}
          jump={july && i % 2 ? Math.abs(Math.sin(frame / 5 + i)) * 0.25 : 0} />
        {!july && <Card p={[k.x, 3.05 + Math.sin(frame / 8 + i) * 0.08, k.z]} size={[0.6, 0.6]} map={qTex()} glow transparent />}
      </group>
    ))}
    <ShotCamera t={t} dur={dur} from={[-7, 3, 14.5]} to={[3, 2.8, 13.5]} look={[-2, 1.7, 4.6]} lookTo={[2, 1.7, 4.6]} fov={36} />
  </>
);

// `heroOff`: the reverse, every house cramming while the hero's light goes out.
// `allNight`: every window on, seen from the street.
const TownNight: React.FC<SceneProps & { lightsOut?: boolean; heroOff?: boolean; allNight?: boolean }> = ({ t, dur, lightsOut, heroOff, allNight }) => {
  // Windows switch off one by one (outer houses first); the hero's stays on.
  const order = [0, 4, 1, 3];
  const lit = (i: number) => {
    if (heroOff) return i === 2 ? (t > dur * 0.4 ? 0 : 1) : 0.9 + Math.sin(t / 4 + i) * 0.08;
    if (i === 2) return 1;
    if (!lightsOut) return 0.85 + Math.sin(t / 5 + i) * 0.1;
    const k = order.indexOf(i);
    return t > (dur * 0.55 * (k + 1)) / order.length ? 0 : 0.9;
  };
  return (
    <>
      <Lights night />
      <Town night lit={lit} />
      {heroOff ? (
        // Down the street, so the neighbours' lit windows line up around his as it goes dark.
        <ShotCamera t={t} dur={dur} from={[36, 5.5, 15]} to={[33, 5.2, 13.5]} look={[-2, 2.4, -2]} fov={30} />
      ) : lightsOut || allNight ? (
        <ShotCamera t={t} dur={dur} from={[-30, 11, 18]} to={[-11, 5.5, 10]} look={[2, 2.2, -2]} lookTo={[0, 2.4, -2]} fov={40} />
      ) : (
        <ShotCamera t={t} dur={dur} from={[30, 13, 26]} to={[12, 9, 22]} look={[2, 2, -2]} fov={42} />
      )}
    </>
  );
};

// The "huss" beat: 0..1, peaking on each voiced beat and decaying fast.
const beatPulse = (line: Line, t: number) => (line.beats ?? []).reduce((m, _, j) => {
  const since = t / TOWN_FPS - j * (line.gap ?? 0.5);
  return since < 0 ? m : Math.max(m, Math.exp(-since * 9));
}, 0);

// `huss`: the same desk, punching in on every "Huss!" while the rubric rows fill.
const Laptop: React.FC<SceneProps & { huss?: boolean }> = ({ line, t, dur, frame, huss }) => {
  const punch = huss ? beatPulse(line, t) : 0;
  const passed = (line.beats ?? []).filter((_, j) => t / TOWN_FPS >= j * (line.gap ?? 0.5)).length;
  const cards = line.screen === "cards";
  const step = huss ? passed : Math.floor((t / dur) * (cards ? 4.5 : 6.5));
  const rows = Math.min(cards ? 12 : 5, (line.from ?? (huss ? 2 : 0)) + step);
  const [rx] = ROOM;
  return (
    <>
      <Lights night />
      <Room screenRows={rows} screen={line.screen} />
      <Block p={[rx, 0.95, -0.7]} s={[1.3, 0.14, 1.2]} c="#1f2937" radius={0.05} />
      <Kid p={[rx, 0.62 + punch * 0.06, -1.25]} rotY={Math.PI} look={HERO} frame={frame} seed={1} sit face={huss ? "smug" : "neutral"} headPitch={punch * 0.2} />
      {huss ? (
        // Past his shoulder onto the screen: a rubric row ticks on every "Huss!".
        <ShotCamera t={t} dur={dur} from={[rx + 0.5, 2.55, -1.3]} to={[rx + 0.4, 2.5, -1.45]} look={[rx - 0.1, 2.1, -2.9]} fov={50 - punch * 7} shake={0.02 + punch * 0.06} />
      ) : (
        <ShotCamera t={t} dur={dur} from={[rx + 1.9, 3.3, 0.9]} to={[rx + 0.8, 2.75, -0.7]} look={[rx, 2.0, -2.9]} lookTo={[rx, 2.1, -2.9]} fov={38} shake={0.02} />
      )}
    </>
  );
};

const CONFETTI = Array.from({ length: 46 }, (_, i) => ({
  x: (((i * 37) % 23) / 23) * 4 - 2, z: (((i * 53) % 17) / 17) * 2 - 0.4, d: ((i * 29) % 13) / 13,
  c: ["#14b8a6", "#facc15", "#ef4444", "#3b82f6", "#ec4899"][i % 5],
}));

const Score: React.FC<SceneProps> = ({ line, t, dur, frame }) => {
  const [rx] = ROOM;
  const mood = (line.mood ?? "neutral") as Expr;
  const party = mood === "happy" && t > dur * 0.3;
  const k = party ? (t - dur * 0.3) / TOWN_FPS : 0;
  const jump = party ? Math.abs(Math.sin(k * Math.PI * 2.2)) * 0.45 : 0;
  const sheet = scoreTex(line.score ?? "?/7");
  return (
    <>
      <Lights night />
      <Room day={line.day} />
      <Kid p={[rx, 0, -0.5]} look={HERO} frame={frame} seed={1} face={party ? "happy" : mood}
        hold={party ? null : sheet} armsUp={party ? 1 : 0} jump={jump} headPitch={mood === "sad" ? 0.2 : 0} />
      {party && <Card p={[rx, 3.0 + jump, -0.3]} size={[0.62, 0.8]} map={sheet} r={[0, 0, 0.06]} />}
      {party && CONFETTI.map((p, i) => {
        const y = 5 - ((k * (1.6 + p.d) + p.d * 3) % 5);
        return <Block key={i} p={[rx + p.x, y, p.z]} s={[0.12, 0.12, 0.03]} c={p.c} r={[k * 4 + i, k * 3, i]} radius={0.01} shadow={false} />;
      })}
      <ShotCamera t={t} dur={dur} from={[rx + 0.7, 2.3, 6.4]} to={[rx + 0.25, 2.1, 5.2]} look={[rx, 1.75, -1]} fov={38} shake={0.025} />
    </>
  );
};

const Scene: React.FC<SceneProps> = (p) => {
  switch (p.line.scene) {
    case "queue": return <Queue {...p} />;
    case "queue2": return <Queue {...p} reverse />;
    case "door": return <Queue {...p} phone />;
    case "townDay": return <TownDay {...p} />;
    case "crowd": return <Crowd {...p} />;
    case "july": return <Crowd {...p} july />;
    case "townNight": return <TownNight {...p} />;
    case "allNight": return <TownNight {...p} allNight />;
    case "heroOff": return <TownNight {...p} heroOff />;
    case "tired": return <Crowd {...p} tired />;
    case "lightsOut": return <TownNight {...p} lightsOut />;
    case "laptop": return <Laptop {...p} />;
    case "huss": return <Laptop {...p} huss />;
    case "score": return <Score {...p} />;
    default: return null;
  }
};

// ---- captions -----------------------------------------------------------------

const HIGHLIGHT = /^(july|one|kid|dbqs|two|four|six|seven|thesis|documents|line|link|nobody|surprised|huss|ten|twenty|three|forget|every|all)$/i;

/** Splits a line into chunks of up to 3 words, each timed by its share of characters. */
const chunks = (text: string, frames: number) => {
  const words = text.split(" ");
  const groups: string[][] = [];
  for (let i = 0; i < words.length; ) {
    const n = words.length - i === 4 ? 2 : Math.min(3, words.length - i);
    groups.push(words.slice(i, i + n));
    i += n;
  }
  const total = groups.reduce((a, g) => a + g.join(" ").length, 0);
  let at = 0;
  return groups.map((g) => {
    const len = (g.join(" ").length / total) * frames;
    const c = { words: g, from: Math.round(at), to: Math.round(at + len) };
    at += len;
    return c;
  });
};

const Caption: React.FC<{ text: string; frames: number; line?: Line }> = ({ text, frames, line }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  // A beat line shows one word per beat, landing with its voice.
  const parts = useMemo(() => (line?.beats
    ? text.split(" ").map((w, j) => ({ words: [w], from: Math.round(j * (line.gap ?? 0.5) * fps), to: Math.round((j + 1) * (line.gap ?? 0.5) * fps) }))
    : chunks(text, frames)), [text, frames, line, fps]);
  const cur = parts.find((c) => f >= c.from && f < c.to) ?? parts[parts.length - 1];
  const pop = spring({ frame: f - cur.from, fps, config: { damping: 11, mass: 0.45 } });
  return (
    <AbsoluteFill style={{ top: 1180, height: 420, bottom: "auto", alignItems: "center", justifyContent: "center", padding: "0 70px" }}>
      <div style={{
        fontFamily: fontFamilyDisplay, fontWeight: 800, fontSize: 96, lineHeight: 1.05, textAlign: "center", textTransform: "uppercase",
        color: "#ffffff", WebkitTextStroke: "14px #0b0b0f", paintOrder: "stroke fill", letterSpacing: 1,
        transform: `scale(${0.7 + 0.3 * pop}) rotate(${(1 - pop) * -3}deg)`, filter: "drop-shadow(0 8px 0 rgba(0,0,0,.35))",
      }}>
        {cur.words.map((w, i) => (
          <span key={i} style={{ color: HIGHLIGHT.test(w.replace(/[^a-z]/gi, "")) ? "#facc15" : "#ffffff" }}>{w}{i < cur.words.length - 1 ? " " : ""}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC<{ story: StoryId }> = ({ story }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = spring({ frame: f, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill style={{ background: `rgba(6,10,20,${0.82 * Math.min(1, f / 8)})`, alignItems: "center", justifyContent: "center", gap: 28 }}>
      <Img src={staticFile("logo.webp")} style={{ width: 200, transform: `scale(${k})` }} />
      <div style={{ fontFamily: fontFamilyDisplay, fontWeight: 800, fontSize: 84, color: "#ffffff", transform: `translateY(${(1 - k) * 40}px)` }}>
        apex-scholar.com
      </div>
      <div style={{ fontFamily: fontFamilyDisplay, fontWeight: 700, fontSize: 48, color: "#2dd4bf", textAlign: "center", padding: "0 60px" }}>{END[story].title}</div>
      <div style={{ fontFamily: fontFamilyDisplay, fontWeight: 500, fontSize: 30, color: "#94a3b8", marginTop: 30, maxWidth: 800, textAlign: "center" }}>
        {END[story].note}
      </div>
    </AbsoluteFill>
  );
};

// ---- composition ----------------------------------------------------------------

const SET = (scene: string) => (["laptop", "huss", "score"].includes(scene) ? "room" : ["queue", "queue2", "door"].includes(scene) ? "queue" : "town");

export const InThisTown: React.FC<TownProps> = ({ story, shots, music }) => {
  const LINES = STORIES[story];
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const at = starts(shots);
  const endAt = at[at.length - 1] + shots[shots.length - 1];
  const found = at.findIndex((s, j) => frame >= s && frame < s + shots[j]);
  const idx = found < 0 ? LINES.length - 1 : found;
  const t = frame - at[idx];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <ThreeCanvas width={width} height={height} shadows="soft" camera={{ fov: 40, near: 0.1, far: 400 }}>
        <Scene line={LINES[idx]} t={t} dur={shots[idx]} frame={frame} />
      </ThreeCanvas>
      {LINES.map((l, j) => (
        <Sequence key={l.id} from={at[j]} durationInFrames={shots[j]}>
          <Audio src={staticFile(`town/${story}/${l.id}.wav`)} />
          <Caption text={l.text} frames={Math.max(1, shots[j] - Math.round(PAD * TOWN_FPS))} line={l} />
        </Sequence>
      ))}
      {LINES.map((l, j) => j > 0 && SET(l.scene) !== SET(LINES[j - 1].scene) && (
        <Sequence key={`w${j}`} from={Math.max(0, at[j] - 6)} durationInFrames={20}>
          <Audio src={staticFile("sfx/whoosh.wav")} volume={0.35} />
        </Sequence>
      ))}
      {LINES.map((l, j) => l.scene === "score" && (
        <Sequence key={`c${j}`} from={at[j] + 2} durationInFrames={15}>
          <Audio src={staticFile("sfx/click.wav")} volume={0.6} />
        </Sequence>
      ))}
      {music && (
        <Audio src={staticFile("music/close-up.mp3")}
          volume={(f) => interpolate(f, [0, 15, durationInFrames - 30, durationInFrames], [0, 0.09, 0.09, 0], { extrapolateRight: "clamp" })} />
      )}
      <Sequence from={endAt}>
        <EndCard story={story} />
      </Sequence>
    </AbsoluteFill>
  );
};
