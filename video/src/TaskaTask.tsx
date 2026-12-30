import type { ReactNode } from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Bezel, H, W } from "./Phone";
import { cameraAt, clamp, inOut, out, Rise } from "./stage";
import { TaskaTaskScreens } from "./TaskaTaskScreens";
import { CAMERA, CAPTIONS, FIELD, FPS, OUTRO } from "./taskatask-timeline";

// The app's own palette (src/constant/PrimitiveColor.ts) and the logo's green ring.
const NAVY = "#000060";
const BLUE = "#0000cc";
const MIST = "#f8f8ff";
const LILAC = "#c0c0e0";
const CYAN = "#25aff3";
const GREEN = "#22c55e";

const FONT = "Inter";

/** The ring from the logo, drawn large: a thin circle with a thicker sweep that travels round it. */
const Ring = ({ x, y, r, sweep, turn, line, accent }: { x: number; y: number; r: number; sweep: number; turn: number; line: string; accent: string }) => {
  const c = 2 * Math.PI * r;
  return (
    <g transform={`rotate(${turn} ${x} ${y})`} fill="none">
      <circle cx={x} cy={y} r={r} stroke={line} strokeWidth={3} />
      <circle cx={x} cy={y} r={r} stroke={accent} strokeWidth={26} strokeLinecap="round" strokeDasharray={`${c * sweep} ${c}`} />
    </g>
  );
};

const Rings = ({ line, accent }: { line: string; accent: string }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <Ring x={120} y={1010} r={470} sweep={0.22} turn={-120 + f * 0.09} line={line} accent={accent} />
      <Ring x={1760} y={40} r={620} sweep={0.16} turn={60 - f * 0.07} line={line} accent={accent} />
    </svg>
  );
};

const Light = () => (
  <AbsoluteFill style={{ background: `linear-gradient(165deg, ${MIST} 0%, #e0e0ff 58%, ${LILAC} 100%)` }}>
    <Rings line="rgba(0,0,96,0.08)" accent="rgba(0,0,204,0.09)" />
  </AbsoluteFill>
);

/** Navy opens from behind the phone for the on-site chapter, then closes again. */
const Dark = () => {
  const f = useCurrentFrame();
  const r =
    interpolate(f, [FIELD.from - 4, FIELD.from + 26], [0, 1], { ...clamp, easing: inOut }) -
    interpolate(f, [FIELD.to - 4, FIELD.to + 26], [0, 1], { ...clamp, easing: inOut });
  if (r <= 0) return null;
  const x = interpolate(f, [FIELD.from, FIELD.to], [1390, 530], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY, clipPath: `circle(${r * 1800}px at ${x}px 540px)` }}>
      <Rings line="rgba(160,160,240,0.16)" accent="rgba(37,175,243,0.20)" />
    </AbsoluteFill>
  );
};

const Phone = () => {
  const c = cameraAt(CAMERA, useCurrentFrame());
  return (
    <div
      style={{
        position: "absolute",
        width: W,
        height: H,
        left: 0,
        top: 0,
        transformOrigin: "0 0",
        transform: `translate(${c.px - c.fx * c.s}px, ${c.py - c.fy * c.s}px) scale(${c.s})`
      }}
    >
      <div style={{ position: "absolute", inset: 0, transform: `perspective(5200px) rotateY(${c.tilt}deg)` }}>
        <TaskaTaskScreens />
      </div>
    </div>
  );
};

const Captions = () => {
  const f = useCurrentFrame();
  return (
    <>
      {CAPTIONS.map((c) => {
        if (f < c.from || f > c.to) return null;
        const dark = c.from >= FIELD.from && c.to <= FIELD.to;
        const lines = c.title.split("\n");
        return (
          <div
            key={c.title}
            style={{
              position: "absolute",
              left: dark ? 1010 : 130,
              top: 0,
              height: 1080,
              width: 820,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              fontFamily: FONT,
              opacity: interpolate(f, [c.to - 8, c.to], [1, 0], clamp)
            }}
          >
            <div style={{ fontWeight: 800, fontSize: 104, lineHeight: 1.08, letterSpacing: "-0.045em", color: dark ? MIST : NAVY }}>
              {lines.map((l, i) => (
                <Rise key={l} delay={c.from + i * 4}>
                  {l}
                </Rise>
              ))}
            </div>
            <div style={{ marginTop: 30, fontWeight: 500, fontSize: 40, lineHeight: 1.4, letterSpacing: "-0.015em", color: dark ? LILAC : BLUE }}>
              {c.note.split("\n").map((l, i) => (
                <Rise key={l} delay={c.from + 4 + (lines.length + i) * 4}>
                  {l}
                </Rise>
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
};

const Lockup = ({ start, dark, children }: { start: number; dark?: boolean; children?: ReactNode }) => {
  const f = useCurrentFrame();
  const pop = spring({ frame: f - start, fps: FPS, config: { damping: 15, stiffness: 120 } });
  const sweep = interpolate(f, [start + 6, start + 46], [0, 1], { ...clamp, easing: out });
  return (
    <div style={{ position: "absolute", left: 130, top: 0, height: 1080, display: "flex", flexDirection: "column", justifyContent: "center", fontFamily: FONT }}>
      <div style={{ position: "relative", width: 200, height: 200, marginBottom: 34, transform: `scale(${pop})` }}>
        <Img src={staticFile("taskatask/logo.png")} style={{ width: 200, height: 200 }} />
        <svg width={248} height={248} style={{ position: "absolute", left: -24, top: -24, transform: "rotate(-90deg)" }}>
          <circle cx={124} cy={124} r={116} fill="none" stroke={dark ? CYAN : GREEN} strokeWidth={7} strokeLinecap="round" strokeDasharray={`${sweep * 729} 729`} />
        </svg>
      </div>
      <div style={{ fontWeight: 800, fontSize: 164, lineHeight: 1, letterSpacing: "-0.06em", color: dark ? MIST : NAVY }}>
        <Rise delay={start + 6}>TaskaTask</Rise>
      </div>
      <div style={{ marginTop: 26, fontWeight: 700, fontSize: 50, lineHeight: 1.35, letterSpacing: "-0.025em", color: dark ? LILAC : BLUE }}>
        <Rise delay={start + 12}>Field work, start to finish</Rise>
      </div>
      {children}
    </div>
  );
};

const Intro = () => {
  const f = useCurrentFrame();
  if (f > 106) return null;
  return (
    <AbsoluteFill style={{ opacity: interpolate(f, [96, 105], [1, 0], clamp) }}>
      <Lockup start={4} />
    </AbsoluteFill>
  );
};

const COLUMNS = [
  ["01-dashboard", "07b-execution", "13-chats", "11-templates", "06b-cost-card"],
  ["08-location", "15-workspaces", "02-calendar", "12-template", "09-parking"],
  ["14-crew-chat", "05-task-details", "10-processes", "17-assistant-projects", "04-task-list"]
];

/** The film's screens drift past while the name comes back. */
const Outro = () => {
  const f = useCurrentFrame();
  if (f < OUTRO) return null;
  const d = f - OUTRO;
  const s = 0.3;
  const step = H * s + 60;
  const open = interpolate(d, [0, 28], [0, 2300], { ...clamp, easing: inOut });
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY, clipPath: `circle(${open}px at 1390px 1080px)` }}>
      <Rings line="rgba(160,160,240,0.14)" accent="rgba(37,175,243,0.16)" />
      <div style={{ position: "absolute", left: 1050, top: -500, width: 1200, height: 2100, transform: "rotate(-9deg)" }}>
        {COLUMNS.map((names, col) => {
          const loop = names.length * step;
          const travel = d * 2.6 + col * 260;
          const y = col % 2 ? travel - loop : -travel;
          return (
            <div key={col} style={{ position: "absolute", left: col * 390, top: 0, transform: `translateY(${y}px)` }}>
              {[...names, ...names, ...names].map((n, i) => (
                <div key={i} style={{ position: "absolute", top: i * step, transform: `scale(${s})`, transformOrigin: "0 0" }}>
                  <div style={{ position: "relative", width: W, height: H }}>
                    <Bezel>
                      <Img src={staticFile(`screens/taskatask/${n}.webp`)} style={{ width: W, height: H }} />
                    </Bezel>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
      <Lockup start={OUTRO + 22} dark>
        <div style={{ marginTop: 36, fontWeight: 500, fontSize: 34, lineHeight: 1.5, color: "rgba(248,248,255,0.86)" }}>
          <Rise delay={OUTRO + 42}>Expo and React Native</Rise>
          <Rise delay={OUTRO + 46}>Redux Toolkit, live chat over SSE</Rise>
        </div>
      </Lockup>
    </AbsoluteFill>
  );
};

export const TaskaTask = () => (
  <AbsoluteFill>
    <Light />
    <Dark />
    <Intro />
    <Captions />
    <Phone />
    <Outro />
  </AbsoluteFill>
);
