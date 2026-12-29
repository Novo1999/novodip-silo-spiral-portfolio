import type { CSSProperties } from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Bezel, H, PhoneScreens, W } from "./Phone";
import { CAMERA, CAPTIONS, FPS, OUTRO, SELL, type Cam } from "./timeline";

// Brand colours from Paata's own design tokens.
const GREEN = "#38601a";
const DEEP = "#1f360e";
const GOLD = "#beb864";
const CREAM = "#f6f8ee";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const out = Easing.bezier(0.16, 1, 0.3, 1);
const inOut = Easing.bezier(0.65, 0, 0.2, 1);

const LEAF = "M0 100 C 10 30, 70 -10, 200 0 C 190 110, 110 170, 30 150 C 60 110, 100 80, 140 55 C 90 72, 45 100, 18 142 C 8 130, 2 116, 0 100 Z";

const Leaves = ({ color }: { color: string }) => {
  const f = useCurrentFrame();
  return (
    <>
      {[
        { x: -160, y: 640, s: 4.2, r: -8, p: 0 },
        { x: 1260, y: -330, s: 4.6, r: 24, p: 2 }
      ].map((l) => (
        <svg
          key={l.x}
          viewBox="0 0 200 160"
          width={200 * l.s}
          height={160 * l.s}
          style={{
            position: "absolute",
            left: l.x,
            top: l.y,
            transformOrigin: "10% 90%",
            transform: `rotate(${l.r + Math.sin(f / 55 + l.p) * 3}deg)`
          }}
        >
          <path d={LEAF} fill={color} />
        </svg>
      ))}
    </>
  );
};

const Light = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #e9f0de 0%, #c6dcae 100%)" }}>
    <Leaves color="rgba(56,96,26,0.07)" />
  </AbsoluteFill>
);

/** Deep green floods out of the phone for the selling chapter, then drains back. */
const Dark = () => {
  const f = useCurrentFrame();
  const r =
    interpolate(f, [SELL.from - 4, SELL.from + 26], [0, 100], { ...clamp, easing: inOut }) -
    interpolate(f, [SELL.to - 4, SELL.to + 26], [0, 100], { ...clamp, easing: inOut });
  if (r <= 0) return null;
  const x = interpolate(f, [SELL.from, SELL.to], [1390, 530], clamp);
  return (
    <AbsoluteFill
      style={{ backgroundColor: DEEP, clipPath: `circle(${r * 18}px at ${x}px 540px)` }}
    >
      <Leaves color="rgba(190,184,100,0.08)" />
    </AbsoluteFill>
  );
};

const camera = (f: number): Omit<Cam, "at"> => {
  const next = CAMERA.findIndex((c) => c.at > f);
  if (next === -1) return CAMERA[CAMERA.length - 1];
  if (next === 0) return CAMERA[0];
  const a = CAMERA[next - 1];
  const b = CAMERA[next];
  const t = interpolate(f, [a.at, b.at], [0, 1], { easing: next === 1 ? out : inOut });
  const mix = (k: keyof Cam) => a[k] + (b[k] - a[k]) * t;
  return { px: mix("px"), py: mix("py"), fx: mix("fx"), fy: mix("fy"), s: mix("s"), tilt: mix("tilt") };
};

const Phone = () => {
  const c = camera(useCurrentFrame());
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
        <PhoneScreens />
      </div>
    </div>
  );
};

/** One line sliding up out of its own mask. */
const Rise = ({ delay, style, children }: { delay: number; style?: CSSProperties; children: string }) => {
  const f = useCurrentFrame();
  const y = interpolate(f, [delay, delay + 20], [115, 0], { ...clamp, easing: out });
  return (
    // Padding keeps Bangla vowel signs and descenders inside the mask.
    <span style={{ display: "block", overflow: "hidden", padding: "0.12em 0 0.2em", margin: "-0.12em 0 -0.2em" }}>
      <span style={{ display: "block", transform: `translateY(${y}%)`, ...style }}>{children}</span>
    </span>
  );
};

const Captions = () => {
  const f = useCurrentFrame();
  return (
    <>
      {CAPTIONS.map((c) => {
        if (f < c.from || f > c.to) return null;
        const dark = c.from >= SELL.from && c.to <= SELL.to;
        const leave = interpolate(f, [c.to - 8, c.to], [1, 0], clamp);
        const lines = c.en.split("\n");
        return (
          <div
            key={c.en}
            style={{
              position: "absolute",
              left: dark ? 1010 : 130,
              top: 0,
              height: 1080,
              width: 860,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              opacity: leave
            }}
          >
            <div
              style={{
                fontFamily: "Jakarta",
                fontWeight: 800,
                fontSize: 112,
                lineHeight: 1.06,
                letterSpacing: "-0.035em",
                color: dark ? CREAM : DEEP
              }}
            >
              {lines.map((l, i) => (
                <Rise key={l} delay={c.from + i * 4}>
                  {l}
                </Rise>
              ))}
            </div>
            <div
              style={{
                marginTop: 34,
                fontFamily: "Bengali",
                fontWeight: 500,
                fontSize: 46,
                lineHeight: 1.4,
                color: dark ? GOLD : GREEN
              }}
            >
              <Rise delay={c.from + 4 + lines.length * 4}>{c.bn}</Rise>
            </div>
          </div>
        );
      })}
    </>
  );
};

const Lockup = ({ start, dark, children }: { start: number; dark?: boolean; children?: React.ReactNode }) => {
  const f = useCurrentFrame();
  const pop = spring({ frame: f - start, fps: FPS, config: { damping: 14, stiffness: 120 } });
  return (
    <div
      style={{
        position: "absolute",
        left: 130,
        top: 0,
        height: 1080,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center"
      }}
    >
      <div
        style={{
          width: 190,
          height: 190,
          marginLeft: dark ? 0 : -14,
          marginBottom: 26,
          borderRadius: 44,
          backgroundColor: dark ? CREAM : undefined,
          transform: `scale(${pop})`,
          transformOrigin: "50% 100%"
        }}
      >
        <Img src={staticFile("logo.png")} style={{ width: 190, height: 190 }} />
      </div>
      <div
        style={{
          fontFamily: "Jakarta",
          fontWeight: 800,
          fontSize: 190,
          lineHeight: 1,
          letterSpacing: "-0.045em",
          color: dark ? CREAM : DEEP
        }}
      >
        <Rise delay={start + 6}>Paata</Rise>
      </div>
      <div
        style={{
          marginTop: 26,
          fontFamily: "Bengali",
          fontWeight: 700,
          fontSize: 58,
          lineHeight: 1.4,
          color: dark ? GOLD : GREEN
        }}
      >
        <Rise delay={start + 12}>পাতা · গাছের মার্কেটপ্লেস</Rise>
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
  ["01-feed", "10-ai-identification", "06-seller-gallery", "12-filters"],
  ["02-post-details", "07-cart", "05-marketplace", "11-care-reminder", "03-post-specs"],
  ["09-add-item-photos", "01b-feed-pots", "04-post-seller", "06a-seller-page-top"]
];

/** Every screen in the film, drifting past while the name comes back. */
const Outro = () => {
  const f = useCurrentFrame();
  if (f < OUTRO) return null;
  const d = f - OUTRO;
  const s = 0.3;
  const step = H * s + 60;
  const open = interpolate(d, [0, 28], [0, 2300], { ...clamp, easing: inOut });
  return (
    <AbsoluteFill style={{ backgroundColor: DEEP, clipPath: `circle(${open}px at 1390px 1080px)` }}>
      <Leaves color="rgba(190,184,100,0.07)" />
      <div style={{ position: "absolute", left: 960, top: -500, width: 1200, height: 2100, transform: "rotate(9deg)" }}>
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
                      <Img src={staticFile(`screens/${n}.webp`)} style={{ width: W, height: H }} />
                    </Bezel>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
      <Lockup start={OUTRO + 22} dark>
        <div
          style={{
            marginTop: 40,
            fontFamily: "Jakarta",
            fontWeight: 500,
            fontSize: 34,
            lineHeight: 1.5,
            color: "rgba(246,248,238,0.86)"
          }}
        >
          <Rise delay={OUTRO + 42}>Expo and React Native</Rise>
          <Rise delay={OUTRO + 46}>Strapi 5, PostgreSQL, Gemini AI</Rise>
        </div>
      </Lockup>
    </AbsoluteFill>
  );
};

export const Paata = () => (
  <AbsoluteFill>
    <Light />
    <Dark />
    <Intro />
    <Captions />
    <Phone />
    <Outro />
  </AbsoluteFill>
);
