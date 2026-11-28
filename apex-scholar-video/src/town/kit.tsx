// Building blocks for the "In this town" stories: toy-style blocky characters
// (original, not Roblox assets), a small town, a bedroom set and props.
// Everything is driven by the current frame; nothing uses useFrame.
import React, { useLayoutEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { CanvasTexture, SRGBColorSpace, Texture } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { fontFamilyDisplay } from "../brand/fonts";

export type V3 = [number, number, number];

// ---- primitives -----------------------------------------------------------

const geoCache = new Map<string, RoundedBoxGeometry>();
const rounded = (s: V3, r: number) => {
  const key = `${s.join(",")}|${r}`;
  let g = geoCache.get(key);
  if (!g) {
    g = new RoundedBoxGeometry(s[0], s[1], s[2], 3, Math.min(r, ...s.map((v) => v / 2 - 0.001)));
    geoCache.set(key, g);
  }
  return g;
};

export const Block: React.FC<{
  p?: V3; s: V3; c: string; r?: V3; radius?: number; emissive?: string; emissiveIntensity?: number;
  rough?: number; shadow?: boolean;
}> = ({ p = [0, 0, 0], s, c, r, radius = 0.06, emissive, emissiveIntensity = 1, rough = 0.75, shadow = true }) => (
  <mesh position={p} rotation={r} geometry={rounded(s, radius)} castShadow={shadow} receiveShadow>
    <meshStandardMaterial color={c} roughness={rough} emissive={emissive ?? "#000000"} emissiveIntensity={emissive ? emissiveIntensity : 0} />
  </mesh>
);

/** A flat textured card (faces, paper, screens). */
export const Card: React.FC<{ p: V3; size: [number, number]; map: Texture; r?: V3; glow?: boolean; transparent?: boolean }> = ({
  p, size, map, r, glow, transparent,
}) => (
  <mesh position={p} rotation={r}>
    <planeGeometry args={size} />
    {glow ? (
      <meshBasicMaterial map={map} toneMapped={false} transparent={transparent} />
    ) : (
      <meshStandardMaterial map={map} roughness={0.9} transparent={transparent} />
    )}
  </mesh>
);

// ---- canvas textures ------------------------------------------------------

const texCache = new Map<string, CanvasTexture>();
export const canvasTex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  let t = texCache.get(key);
  if (!t) {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    draw(c.getContext("2d")!);
    t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    texCache.set(key, t);
  }
  return t;
};

export const font = (weight: number, px: number) => `${weight} ${px}px ${fontFamilyDisplay}`;

export type Expr = "neutral" | "happy" | "sad" | "shock" | "blink" | "smug" | "worried";

/** Cartoon face on a transparent texture: eyes, brows, mouth. */
export const faceTex = (e: Expr) => canvasTex(`face:${e}`, 256, 256, (g) => {
  g.fillStyle = "#14110f"; g.strokeStyle = "#14110f"; g.lineCap = "round"; g.lineWidth = 12;
  const eye = (x: number) => {
    if (e === "blink") { g.beginPath(); g.moveTo(x - 18, 108); g.lineTo(x + 18, 108); g.stroke(); return; }
    if (e === "happy") { g.beginPath(); g.arc(x, 116, 20, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); return; }
    const r = e === "shock" ? 22 : 16;
    g.beginPath(); g.ellipse(x, 104, r * 0.8, r * 1.25, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x + 5, 96, 5, 0, Math.PI * 2); g.fill(); g.fillStyle = "#14110f";
  };
  eye(86); eye(170);
  g.lineWidth = 9;
  if (e === "sad" || e === "worried") {
    g.beginPath(); g.moveTo(62, 66); g.lineTo(104, 76); g.stroke();
    g.beginPath(); g.moveTo(194, 66); g.lineTo(152, 76); g.stroke();
  }
  if (e === "smug") { g.beginPath(); g.moveTo(150, 72); g.lineTo(194, 64); g.stroke(); }
  g.lineWidth = 11;
  g.beginPath();
  if (e === "happy") { g.arc(128, 160, 38, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); }
  else if (e === "sad") { g.arc(128, 206, 30, 1.2 * Math.PI, 1.8 * Math.PI); g.stroke(); }
  else if (e === "worried") { g.moveTo(100, 186); g.quadraticCurveTo(116, 176, 128, 186); g.quadraticCurveTo(140, 196, 156, 186); g.stroke(); }
  else if (e === "shock") { g.ellipse(128, 186, 16, 22, 0, 0, Math.PI * 2); g.fill(); }
  else if (e === "smug") { g.moveTo(104, 184); g.quadraticCurveTo(140, 196, 160, 172); g.stroke(); }
  else { g.moveTo(106, 184); g.lineTo(150, 184); g.stroke(); }
});

/** A graded sheet: big score, a few lines of "handwriting". */
export const scoreTex = (score: string) => canvasTex(`score:${score}`, 400, 520, (g) => {
  g.fillStyle = "#fbfaf6"; g.fillRect(0, 0, 400, 520);
  g.fillStyle = "#c7d2fe"; for (let y = 300; y < 500; y += 36) g.fillRect(28, y, 344, 4);
  g.strokeStyle = "#1f2937"; g.lineWidth = 5; g.lineCap = "round";
  for (let y = 290; y < 490; y += 36) { g.beginPath(); g.moveTo(40, y); for (let x = 40; x < 330; x += 18) g.lineTo(x + 9, y - 6 + ((x * 7) % 11)); g.stroke(); }
  const good = parseInt(score, 10) >= 5;
  g.strokeStyle = good ? "#0d9488" : "#dc2626"; g.lineWidth = 10;
  g.beginPath(); g.ellipse(200, 150, 150, 100, -0.05, 0, Math.PI * 2); g.stroke();
  g.fillStyle = good ? "#0d9488" : "#dc2626"; g.font = font(800, 150); g.textAlign = "center"; g.textBaseline = "middle";
  // Longer marks ("20 min", "100%") shrink to fit inside the circle.
  const w = g.measureText(score).width;
  if (w > 270) g.font = font(800, Math.floor(150 * (270 / w)));
  g.fillText(score, 200, 156);
});

/** Wall calendar page with a weekday. */
export const dayTex = (day: string) => canvasTex(`day:${day}`, 360, 400, (g) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 360, 400);
  g.fillStyle = "#dc2626"; g.fillRect(0, 0, 360, 110);
  g.fillStyle = "#ffffff"; g.font = font(800, day.length > 7 ? 54 : 64); g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(day, 180, 58);
  g.fillStyle = "#111827"; g.font = font(800, 190);
  const date: Record<string, string> = { MONDAY: "8", TUESDAY: "9", WEDNESDAY: "10", THURSDAY: "11", FRIDAY: "12", "TEST DAY": "13" };
  g.fillText(date[day] ?? "12", 180, 262);
});

/** Floating question mark above a worried head. */
export const qTex = () => canvasTex("q", 128, 128, (g) => {
  g.fillStyle = "#ffffff"; g.strokeStyle = "#111827"; g.lineWidth = 12; g.font = font(800, 120);
  g.textAlign = "center"; g.textBaseline = "middle"; g.strokeText("?", 64, 70); g.fillText("?", 64, 70);
});

// ---- characters -------------------------------------------------------------

export type KidLook = { skin: string; shirt: string; pants: string; hair: string | null; hairStyle: 0 | 1 | 2; shoes?: string };

export const HERO: KidLook = { skin: "#c98f63", shirt: "#14b8a6", pants: "#1e293b", hair: "#2a1a12", hairStyle: 1, shoes: "#f8fafc" };

const SKINS = ["#f1c7a1", "#d9a477", "#a86b45", "#6e4429", "#f5d6b8", "#8d5a3a"];
const SHIRTS = ["#ef4444", "#3b82f6", "#f59e0b", "#8b5cf6", "#22c55e", "#ec4899", "#64748b", "#f97316"];
const PANTS = ["#1e3a8a", "#374151", "#1f2937", "#3f3f46", "#4b5563"];
const HAIRS = ["#2a1a12", "#5b3a1e", "#0f0f0f", "#c08a3e", "#7c2d12", "#111827"];
/** Deterministic "random" extra: same index, same kid, every render. */
export const extraLook = (i: number): KidLook => ({
  skin: SKINS[(i * 7) % SKINS.length],
  shirt: SHIRTS[(i * 5 + 1) % SHIRTS.length],
  pants: PANTS[(i * 3) % PANTS.length],
  hair: i % 5 === 3 ? null : HAIRS[(i * 11) % HAIRS.length],
  hairStyle: (i % 3) as 0 | 1 | 2,
});

export type KidProps = {
  p: V3; rotY?: number; look: KidLook; face?: Expr; frame?: number; seed?: number;
  walk?: number;        // walk phase in radians (0 = standing)
  armsUp?: number;      // 0..1
  hold?: Texture | null; // a sheet/phone held in front of the chest
  holdSize?: [number, number];
  sit?: boolean; jump?: number; headYaw?: number; headPitch?: number;
};

export const Kid: React.FC<KidProps> = ({
  p, rotY = 0, look, face = "neutral", frame = 0, seed = 0, walk = 0, armsUp = 0, hold = null,
  holdSize = [0.62, 0.8], sit, jump = 0, headYaw = 0, headPitch = 0,
}) => {
  const swing = Math.sin(walk) * 0.65;
  const bob = walk ? Math.abs(Math.sin(walk)) * 0.08 : Math.sin(frame / 18 + seed) * 0.012;
  // Blink for 4 frames roughly every 3 s, offset per kid.
  const blinking = face !== "happy" && (frame + seed * 37) % 95 < 4;
  const expr: Expr = blinking ? "blink" : face;
  const holding = !!hold;
  const armX = armsUp > 0 ? -2.7 * armsUp + swing * (1 - armsUp) : holding ? -1.15 : swing;
  const y = p[1] + jump + bob + (sit ? -0.62 : 0);
  return (
    <group position={[p[0], y, p[2]]} rotation={[0, rotY, 0]}>
      {/* head */}
      <group position={[0, 1.98, 0]} rotation={[headPitch, headYaw, 0]}>
        <Block s={[0.74, 0.74, 0.74]} c={look.skin} radius={0.12} />
        <Card p={[0, -0.02, 0.376]} size={[0.62, 0.62]} map={faceTex(expr)} transparent />
        {look.hair && look.hairStyle !== 2 && <Block p={[0, 0.06, -0.36]} s={[0.8, 0.56, 0.12]} c={look.hair} radius={0.05} />}
        {look.hair && look.hairStyle === 0 && <Block p={[0, 0.33, -0.02]} s={[0.8, 0.2, 0.8]} c={look.hair} radius={0.08} />}
        {look.hair && look.hairStyle === 1 && (
          <>
            <Block p={[0, 0.33, -0.04]} s={[0.82, 0.24, 0.82]} c={look.hair} radius={0.1} />
            <Block p={[0.12, 0.28, 0.36]} s={[0.5, 0.14, 0.12]} c={look.hair} radius={0.05} r={[0, 0, -0.12]} />
          </>
        )}
        {look.hair && look.hairStyle === 2 && (
          <>
            <Block p={[0, 0.3, -0.06]} s={[0.84, 0.26, 0.84]} c={look.hair} radius={0.1} />
            <Block p={[0, -0.05, -0.38]} s={[0.82, 0.62, 0.12]} c={look.hair} radius={0.05} />
          </>
        )}
      </group>
      {/* torso */}
      <Block p={[0, 1.18, 0]} s={[0.96, 0.92, 0.48]} c={look.shirt} radius={0.1} />
      {/* arms */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.64, 1.56, 0]} rotation={[side === 1 ? armX : armsUp || holding ? armX : -swing, 0, side * (armsUp ? -0.25 : 0.04)]}>
          <Block p={[0, -0.22, 0]} s={[0.32, 0.46, 0.34]} c={look.shirt} radius={0.08} />
          <Block p={[0, -0.6, 0]} s={[0.3, 0.36, 0.32]} c={look.skin} radius={0.08} />
        </group>
      ))}
      {holding && hold && (
        <Card p={[0, 1.35, 0.72]} size={holdSize} map={hold} r={[-0.12, 0, 0]} />
      )}
      {/* legs */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.24, 0.72, 0]} rotation={[sit ? -Math.PI / 2 : side * swing, 0, 0]}>
          <Block p={[0, -0.32, 0]} s={[0.42, 0.62, 0.42]} c={look.pants} radius={0.08} />
          <Block p={[0, -0.66, 0.06]} s={[0.44, 0.14, 0.54]} c={look.shoes ?? "#111827"} radius={0.05} />
        </group>
      ))}
    </group>
  );
};

// ---- camera -------------------------------------------------------------------

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Moves the camera from `from` to `to` over the shot, looking at `look`, with a little handheld drift. */
export const ShotCamera: React.FC<{ t: number; dur: number; from: V3; to: V3; look: V3; lookTo?: V3; fov?: number; shake?: number }> = ({
  t, dur, from, to, look, lookTo, fov = 40, shake = 0.04,
}) => {
  const { camera } = useThree();
  useLayoutEffect(() => {
    const k = ease(Math.min(1, Math.max(0, t / Math.max(1, dur))));
    const lerp = (a: V3, b: V3) => a.map((v, i) => v + (b[i] - v) * k) as V3;
    const pos = lerp(from, to);
    const tgt = lerp(look, lookTo ?? look);
    camera.position.set(pos[0] + Math.sin(t / 23) * shake, pos[1] + Math.sin(t / 17 + 1) * shake, pos[2]);
    camera.lookAt(tgt[0], tgt[1], tgt[2]);
    if ("fov" in camera && camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
  }, [camera, t, dur, from, to, look, lookTo, fov, shake]);
  return null;
};

// ---- town ---------------------------------------------------------------------

export const HOUSE_XS = [-26, -13, 0, 13, 26];
const HOUSE_COLORS = [["#f4e4c1", "#9a3b3b"], ["#cfe3f0", "#3a4f8b"], ["#f3efe6", "#2f6b5f"], ["#e9d5f0", "#5a3a8b"], ["#f8dcc4", "#7a4a2a"]];

export const House: React.FC<{ x: number; i: number; lit: number; hero?: boolean }> = ({ x, i, lit, hero }) => {
  const [wall, roof] = HOUSE_COLORS[i % HOUSE_COLORS.length];
  // Window: dark frame, glass that glows orange when lit, and a white cross.
  const win = (px: number, py: number) => (
    <group position={[px, py, 2.5]}>
      <Block p={[0, 0, 0.03]} s={[1.45, 1.25, 0.06]} c="#f8fafc" radius={0.03} shadow={false} />
      <Block p={[0, 0, 0.07]} s={[1.25, 1.05, 0.04]} c={lit > 0 ? "#ffb347" : "#9cc3dd"} radius={0.02} rough={0.3}
        emissive={lit > 0 ? "#ff9a1f" : undefined} emissiveIntensity={lit * 1.8} shadow={false} />
      <Block p={[0, 0, 0.1]} s={[0.07, 1.05, 0.02]} c="#f8fafc" radius={0.01} shadow={false} />
      <Block p={[0, 0, 0.1]} s={[1.25, 0.07, 0.02]} c="#f8fafc" radius={0.01} shadow={false} />
    </group>
  );
  return (
    <group position={[x, 0, -2]}>
      <Block p={[0, 2, 0]} s={[7, 4, 5]} c={wall} radius={0.1} />
      <mesh position={[0, 5.1, 0]} rotation={[0, Math.PI / 4, 0]} castShadow receiveShadow>
        <coneGeometry args={[5.4, 2.4, 4]} />
        <meshStandardMaterial color={roof} roughness={0.85} flatShading />
      </mesh>
      <Block p={[-0.2, 1.1, 2.52]} s={[1.2, 2.2, 0.1]} c={hero ? "#0f766e" : "#6b4423"} radius={0.04} />
      <Block p={[0.25, 1.1, 2.6]} s={[0.12, 0.12, 0.1]} c="#e5c07b" radius={0.03} />
      {win(-2.3, 2.4)}{win(2.2, 2.4)}
      {hero && <pointLight position={[-0.2, 3.2, 4.2]} color="#ffcf87" intensity={lit > 0 ? 3.2 : 0} distance={9} />}
    </group>
  );
};

export const School: React.FC = () => (
  <group position={[0, 0, -26]}>
    <Block p={[0, 3.5, 0]} s={[26, 7, 7]} c="#b8513a" radius={0.12} />
    <Block p={[0, 7.3, 0]} s={[26.8, 0.7, 7.8]} c="#e5e7eb" radius={0.1} />
    {[-10, -6, -2, 2, 6, 10].map((x) => <Block key={x} p={[x, 4.4, 3.52]} s={[2, 1.8, 0.08]} c="#bfdbfe" radius={0.03} rough={0.2} />)}
    <Block p={[0, 1.6, 3.52]} s={[3.2, 3.2, 0.1]} c="#1e3a8a" radius={0.04} />
    <Block p={[11, 10, 2]} s={[0.15, 5.2, 0.15]} c="#9ca3af" radius={0.03} />
    <Block p={[11.8, 11.8, 2]} s={[1.5, 1, 0.05]} c="#2563eb" radius={0.02} />
  </group>
);

export const Tree: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={s}>
    <Block p={[0, 1.2, 0]} s={[0.6, 2.4, 0.6]} c="#7c4a2a" radius={0.08} />
    <Block p={[0, 3.2, 0]} s={[2.6, 1.8, 2.6]} c="#3f9d4a" radius={0.4} />
    <Block p={[0, 4.4, 0]} s={[1.8, 1.2, 1.8]} c="#4caf50" radius={0.35} />
  </group>
);

export const Lamp: React.FC<{ x: number; on: boolean; light?: boolean }> = ({ x, on, light }) => (
  <group position={[x, 0, 4.2]}>
    <Block p={[0, 2.2, 0]} s={[0.18, 4.4, 0.18]} c="#374151" radius={0.04} />
    <Block p={[0, 4.45, 0.35]} s={[0.5, 0.25, 0.9]} c={on ? "#fff3c4" : "#4b5563"} radius={0.06}
      emissive={on ? "#ffd27a" : undefined} emissiveIntensity={3} shadow={false} />
    {on && light && <pointLight position={[0, 4, 0.5]} color="#ffd59a" intensity={14} distance={11} decay={1.6} />}
  </group>
);

/** Ground, road, sidewalks, houses, trees, lamps and the school. */
export const Town: React.FC<{ night: boolean; lit?: (i: number) => number }> = ({ night, lit = () => 0 }) => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[400, 400]} />
      <meshStandardMaterial color={night ? "#2f5530" : "#78bf54"} roughness={1} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 8]} receiveShadow>
      <planeGeometry args={[200, 6]} />
      <meshStandardMaterial color="#4b5563" roughness={0.95} />
    </mesh>
    {Array.from({ length: 24 }, (_, i) => (
      <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-66 + i * 6, 0.03, 8]}>
        <planeGeometry args={[2.4, 0.22]} />
        <meshStandardMaterial color="#f5d76e" roughness={0.8} />
      </mesh>
    ))}
    <Block p={[0, 0.06, 4.3]} s={[200, 0.12, 2.6]} c="#c9c4b8" radius={0.03} />
    {HOUSE_XS.map((x, i) => <House key={x} x={x} i={i} lit={lit(i)} hero={x === 0} />)}
    {/* path to the hero's door */}
    <Block p={[-0.2, 0.05, 1.6]} s={[1.6, 0.08, 1.8]} c="#d6d0c2" radius={0.02} />
    <School />
    {[-33, -19.5, -6.5, 6.5, 19.5, 33].map((x, i) => <Tree key={x} p={[x, 0, -1.5]} s={0.9 + (i % 3) * 0.12} />)}
    {[-30, -12, 6, 22, 40].map((x, i) => <Tree key={`b${x}`} p={[x, 0, -14 - (i % 2) * 4]} s={1.2} />)}
    {[-19.5, 19.5].map((x) => <Lamp key={x} x={x} on={night} light />)}
  </group>
);

export const Clouds: React.FC<{ t: number }> = ({ t }) => (
  <group>
    {[[-30, 26, -60], [10, 30, -70], [40, 24, -55], [-5, 22, -45]].map(([x, y, z], i) => (
      <group key={i} position={[x + t * 0.01 * (i + 1), y, z]}>
        <Block s={[8, 2.4, 3]} c="#ffffff" radius={1} shadow={false} />
        <Block p={[1.5, 1.2, 0]} s={[4, 2, 2.6]} c="#ffffff" radius={0.9} shadow={false} />
      </group>
    ))}
  </group>
);

export const Lights: React.FC<{ night: boolean }> = ({ night }) => (
  <>
    <color attach="background" args={[night ? "#0b1430" : "#8fd0f7"]} />
    <fog attach="fog" args={[night ? "#0b1430" : "#a9dcf8", night ? 25 : 45, night ? 80 : 130]} />
    <hemisphereLight args={[night ? "#3b4a7a" : "#ffffff", night ? "#10151f" : "#6b8f5a", night ? 0.8 : 1.15]} />
    <directionalLight
      position={night ? [-12, 20, 10] : [14, 22, 12]} color={night ? "#9db4ff" : "#fff1d6"} intensity={night ? 1.0 : 2.4}
      castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.04}
      shadow-camera-left={-30} shadow-camera-right={30} shadow-camera-top={30} shadow-camera-bottom={-30}
    />
  </>
);

// ---- the hero's bedroom (a separate set, away from the town) ------------------

export const ROOM: V3 = [200, 0, 0];

export const laptopTex = (rows: number) => canvasTex(`laptop:${rows}`, 640, 400, (g) => {
  g.fillStyle = "#0f172a"; g.fillRect(0, 0, 640, 400);
  g.fillStyle = "#14b8a6"; g.font = font(800, 34); g.fillText("Grader · DBQ", 30, 54);
  g.fillStyle = "#94a3b8"; g.font = font(600, 22); g.fillText("Published scoring guidelines", 30, 88);
  const items: [string, string, boolean][] = [["Thesis", "1/1", true], ["Contextualization", "1/1", true], ["Evidence from documents", "2/3", true], ["Sourcing", "1/1", true], ["Complexity", "0/1", false]];
  items.slice(0, rows).forEach(([name, pts, ok], i) => {
    const y = 140 + i * 50;
    g.fillStyle = "#1e293b"; g.fillRect(24, y - 30, 592, 42);
    g.fillStyle = ok ? "#2dd4bf" : "#f87171"; g.font = font(800, 26); g.fillText(ok ? "✓" : "✗", 40, y);
    g.fillStyle = "#e2e8f0"; g.font = font(600, 24); g.fillText(name, 80, y);
    g.textAlign = "right"; g.fillStyle = ok ? "#2dd4bf" : "#f87171"; g.font = font(800, 26); g.fillText(pts, 600, y); g.textAlign = "left";
  });
});

// The flashcards screen: `done` cards reviewed of today's 12, the current one face up.
const CARDS = ["Mitosis", "Osmosis", "ATP synthase", "Krebs cycle", "Allele", "Ribosome", "Enzyme", "Homeostasis", "Meiosis", "Codon", "Natural selection", "Diffusion"];
export const cardsTex = (done: number) => canvasTex(`cards:${done}`, 640, 400, (g) => {
  g.fillStyle = "#0f172a"; g.fillRect(0, 0, 640, 400);
  g.fillStyle = "#14b8a6"; g.font = font(800, 34); g.fillText("Flashcards · AP Bio", 30, 54);
  g.fillStyle = "#94a3b8"; g.font = font(600, 22); g.fillText(`Due today: ${12 - Math.min(12, done)} of 12`, 30, 88);
  g.fillStyle = "#1e293b"; g.fillRect(30, 108, 580, 8);
  g.fillStyle = "#2dd4bf"; g.fillRect(30, 108, 580 * Math.min(1, done / 12), 8);
  g.fillStyle = "#f8fafc"; g.beginPath(); g.roundRect(90, 140, 460, 170, 18); g.fill();
  g.fillStyle = "#0f172a"; g.font = font(800, 46); g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(CARDS[done % CARDS.length], 320, 225);
  g.fillStyle = "#2dd4bf"; g.font = font(700, 22); g.fillText("✓ Got it · next review in 3 days", 320, 350);
  g.textAlign = "left"; g.textBaseline = "alphabetic";
});

export const Room: React.FC<{ day?: string; screenRows?: number; screen?: "grader" | "cards" }> = ({ day, screenRows = 0, screen: mode = "grader" }) => {
  const [rx, , rz] = ROOM;
  const screen = useMemo(() => (mode === "cards" ? cardsTex(screenRows) : laptopTex(screenRows)), [screenRows, mode]);
  return (
    <group position={[rx, 0, rz]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 12]} />
        <meshStandardMaterial color="#b98a5e" roughness={0.8} />
      </mesh>
      <Block p={[0, 3, -4]} s={[14, 6, 0.3]} c="#dfe7ef" radius={0.02} />
      <Block p={[-5, 3, 0]} s={[0.3, 6, 12]} c="#e8eef3" radius={0.02} />
      {/* window to the night */}
      <Block p={[2.8, 3.4, -3.82]} s={[2.6, 2, 0.08]} c="#1b2a55" emissive="#22346b" emissiveIntensity={0.6} radius={0.03} shadow={false} />
      <Block p={[2.8, 3.4, -3.78]} s={[0.1, 2, 0.06]} c="#f8fafc" radius={0.02} />
      {/* desk, laptop, lamp, chair */}
      <Block p={[0, 1.5, -2.6]} s={[4.2, 0.18, 1.8]} c="#7c5634" radius={0.05} />
      {[[-1.9, -3.3], [1.9, -3.3], [-1.9, -1.9], [1.9, -1.9]].map(([x, z]) => <Block key={`${x}${z}`} p={[x, 0.72, z]} s={[0.16, 1.44, 0.16]} c="#5b3d22" radius={0.03} />)}
      <Block p={[0, 1.63, -2.4]} s={[1.6, 0.06, 1.05]} c="#cbd5e1" radius={0.03} />
      <group position={[0, 1.66, -2.95]} rotation={[-0.25, 0, 0]}>
        <Block p={[0, 0.5, 0]} s={[1.6, 1.0, 0.05]} c="#cbd5e1" radius={0.03} />
        <Card p={[0, 0.5, 0.03]} size={[1.48, 0.9]} map={screen} glow />
      </group>
      <pointLight position={[0, 2.4, -1.8]} color="#7fe3d6" intensity={2.5} distance={4} />
      <Block p={[1.6, 1.62, -3.1]} s={[0.3, 0.06, 0.3]} c="#334155" radius={0.03} />
      <Block p={[1.6, 2.1, -3.1]} s={[0.06, 0.9, 0.06]} c="#334155" radius={0.02} />
      <Block p={[1.45, 2.55, -3]} s={[0.5, 0.25, 0.35]} c="#fde68a" emissive="#fbbf24" emissiveIntensity={1.5} radius={0.06} shadow={false} />
      <pointLight position={[1.4, 2.4, -2.6]} color="#ffcf87" intensity={10} distance={9} decay={1.5} castShadow shadow-mapSize={[1024, 1024]} />
      {/* bed and poster */}
      <Block p={[-3.3, 0.5, 1.5]} s={[2.6, 1, 4.4]} c="#3b82f6" radius={0.12} />
      <Block p={[-3.3, 1.1, -0.2]} s={[2.2, 0.4, 0.9]} c="#f8fafc" radius={0.15} />
      <Block p={[-2.2, 3.6, -3.82]} s={[1.6, 2.1, 0.04]} c="#f59e0b" radius={0.02} />
      {day && <Card p={[-0.3, 3.9, -3.83]} size={[1.25, 1.4]} map={dayTex(day)} />}
      <hemisphereLight args={["#fff4e0", "#5b4634", 0.55]} />
    </group>
  );
};
