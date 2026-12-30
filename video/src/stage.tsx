import type { CSSProperties } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { Cam } from "./timeline";

/** Motion shared by every film: easing, the camera and the caption reveal. */
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const out = Easing.bezier(0.16, 1, 0.3, 1);
export const inOut = Easing.bezier(0.65, 0, 0.2, 1);

export const cameraAt = (moves: Cam[], f: number): Omit<Cam, "at"> => {
  const next = moves.findIndex((c) => c.at > f);
  if (next === -1) return moves[moves.length - 1];
  if (next === 0) return moves[0];
  const a = moves[next - 1];
  const b = moves[next];
  const t = interpolate(f, [a.at, b.at], [0, 1], { easing: next === 1 ? out : inOut });
  const mix = (k: keyof Cam) => a[k] + (b[k] - a[k]) * t;
  return { px: mix("px"), py: mix("py"), fx: mix("fx"), fy: mix("fy"), s: mix("s"), tilt: mix("tilt") };
};

/** One line sliding up out of its own mask. */
export const Rise = ({ delay, style, children }: { delay: number; style?: CSSProperties; children: string }) => {
  const f = useCurrentFrame();
  const y = interpolate(f, [delay, delay + 20], [115, 0], { ...clamp, easing: out });
  return (
    // Padding keeps Bangla vowel signs and descenders inside the mask.
    <span style={{ display: "block", overflow: "hidden", padding: "0.12em 0 0.2em", margin: "-0.12em 0 -0.2em" }}>
      <span style={{ display: "block", transform: `translateY(${y}%)`, ...style }}>{children}</span>
    </span>
  );
};
