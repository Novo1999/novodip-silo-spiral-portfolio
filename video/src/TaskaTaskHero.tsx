import { AbsoluteFill, Img, staticFile } from "remotion";
import { Bezel, H, W } from "./Phone";

const PHONES = [
  { name: "02-calendar", x: 1000, y: 690, s: 0.355 },
  { name: "14-crew-chat", x: 1690, y: 690, s: 0.355 },
  { name: "07a-execution", x: 1345, y: 600, s: 0.4 }
];

/** The still at the top of the case study page and its share image. */
export const TaskaTaskHero = () => (
  <AbsoluteFill style={{ background: "linear-gradient(165deg, #f8f8ff 0%, #e0e0ff 58%, #c0c0e0 100%)", fontFamily: "Inter" }}>
    <svg width={1920} height={1200} style={{ position: "absolute", inset: 0 }} fill="none" strokeLinecap="round">
      <circle cx={1345} cy={600} r={690} stroke="rgba(0,0,96,0.09)" strokeWidth={3} />
      <circle cx={1345} cy={600} r={690} stroke="rgba(0,0,204,0.10)" strokeWidth={26} strokeDasharray="1100 4336" transform="rotate(150 1345 600)" />
    </svg>
    {PHONES.map(({ name, x, y, s }) => (
      <div
        key={name}
        style={{ position: "absolute", left: x - (W * s) / 2, top: y - (H * s) / 2, width: W, height: H, transform: `scale(${s})`, transformOrigin: "0 0" }}
      >
        <Bezel>
          <Img src={staticFile(`screens/taskatask/${name}.webp`)} style={{ width: W, height: H }} />
        </Bezel>
      </div>
    ))}
    <div style={{ position: "absolute", left: 110, top: 0, height: 1200, width: 660, display: "flex", flexDirection: "column", justifyContent: "center", color: "#000060" }}>
      <Img src={staticFile("taskatask/logo.png")} style={{ width: 120, height: 120, marginBottom: 34 }} />
      <div style={{ fontWeight: 800, fontSize: 116, lineHeight: 1, letterSpacing: "-0.055em" }}>TaskaTask</div>
      <div style={{ marginTop: 24, fontWeight: 700, fontSize: 40, letterSpacing: "-0.025em", color: "#0000cc" }}>Field work, start to finish</div>
      <div style={{ marginTop: 40, fontWeight: 500, fontSize: 32, lineHeight: 1.5 }}>
        Tasks, steps, places, costs
        <br />
        and crew chat in one app.
      </div>
    </div>
  </AbsoluteFill>
);
