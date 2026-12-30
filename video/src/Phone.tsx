import type { ReactNode } from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { LAYERS, SCROLL, TAPS, type LayerId } from "./timeline";

export type Layer<Id extends string> = { id: Id; at: number; enter: "none" | "fade" | "push" | "pop" };
export type Tap = { at: number; x: number; y: number };

export const W = 1080;
export const H = 2408;
const PUSH = 14;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const out = Easing.bezier(0.2, 0.8, 0.2, 1);
const inOut = Easing.bezier(0.6, 0, 0.2, 1);

const shot = (name: string) => staticFile(`screens/${name}.webp`);

export const Shot = ({ name, y = 0, opacity = 1 }: { name: string; y?: number; opacity?: number }) => (
  <Img src={shot(name)} style={{ position: "absolute", left: 0, top: y, width: W, height: H, opacity }} />
);

/** The strip of a screenshot between two rows, pinned in place (headers, action bars). */
export const Pinned = ({ name, top, bottom }: { name: string; top: number; bottom: number }) => (
  <Img
    src={shot(name)}
    style={{
      position: "absolute",
      inset: 0,
      width: W,
      height: H,
      clipPath: `inset(${top}px 0 ${H - bottom}px 0)`
    }}
  />
);

/** Shows children only between two rows; children keep full-screen coordinates. */
export const Region = ({ top, bottom, children }: { top: number; bottom: number; children: ReactNode }) => (
  <div style={{ position: "absolute", inset: 0, clipPath: `inset(${top}px 0 ${H - bottom}px 0)` }}>{children}</div>
);

const Nursery = () => {
  const f = useCurrentFrame();
  const { from, to, px } = SCROLL.nursery;
  const y = interpolate(f, [from, to], [0, px], { ...clamp, easing: inOut });
  return (
    <>
      <Region top={230} bottom={2273}>
        <AbsoluteFill style={{ backgroundColor: "#fafdf9" }} />
        <Region top={230} bottom={2273}>
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${-y}px)` }}>
            <Pinned name="06a-seller-page-top" top={230} bottom={2200} />
            <div style={{ position: "absolute", left: 0, top: px, width: W, height: H }}>
              <Pinned name="06-seller-gallery" top={314} bottom={2273} />
            </div>
          </div>
        </Region>
      </Region>
      <Pinned name="06a-seller-page-top" top={0} bottom={230} />
      <Pinned name="06a-seller-page-top" top={2273} bottom={H} />
    </>
  );
};

const Post = () => {
  const f = useCurrentFrame();
  const { specs, sellerTab } = SCROLL;
  const y =
    interpolate(f, [specs.from, specs.to], [0, specs.px], { ...clamp, easing: inOut }) +
    interpolate(f, [sellerTab.from, sellerTab.to], [0, sellerTab.px - specs.px], { ...clamp, easing: inOut });
  const seller = interpolate(f, [sellerTab.from, sellerTab.from + 6], [0, 1], clamp);
  return (
    <>
      <Region top={230} bottom={1924}>
        <Shot name="02-post-details" y={-y} />
        {/* Lower part of the page, from the row where the first capture ends */}
        <div style={{ position: "absolute", left: 0, top: specs.px - y, width: W, height: H }}>
          <Pinned name="03-post-specs" top={230} bottom={1924} />
        </div>
        <div style={{ position: "absolute", left: 0, top: sellerTab.px - y, width: W, height: H, opacity: seller }}>
          {/* The seller tab is shorter: blank out the summary rows below it */}
          <div style={{ position: "absolute", left: 0, top: 1900, width: W, height: 500, backgroundColor: "#fafdf9" }} />
          <Pinned name="04-post-seller" top={230} bottom={1924} />
        </div>
      </Region>
      <Pinned name="02-post-details" top={0} bottom={230} />
      <Pinned name="02-post-details" top={1924} bottom={H} />
    </>
  );
};

/** Input interiors on the AI screen; they fill in one after another. */
const FIELDS = [
  { x: 70, y: 942, w: 940, h: 104 },
  { x: 70, y: 1592, w: 940, h: 104 },
  { x: 70, y: 1850, w: 436, h: 104 },
  { x: 574, y: 1850, w: 436, h: 104 }
];

const Ai = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Shot name="10-ai-identification" />
      {FIELDS.map((b, i) => {
        const p = interpolate(f, [958 + i * 9, 974 + i * 9], [0, 100], { ...clamp, easing: out });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: b.x,
              top: b.y,
              width: b.w,
              height: b.h,
              backgroundColor: "#fff",
              clipPath: `inset(0 0 0 ${p}%)`
            }}
          />
        );
      })}
    </>
  );
};

const SCREENS: Record<LayerId, ReactNode> = {
  feed: <Shot name="01-feed" />,
  pots: <Shot name="01b-feed-pots" />,
  filters: <Shot name="12-filters" />,
  feedBack: <Shot name="01b-feed-pots" />,
  marketplace: <Shot name="05-marketplace" />,
  nursery: <Nursery />,
  post: <Post />,
  cart: <Shot name="07-cart" />,
  photos: <Shot name="09-add-item-photos" />,
  ai: <Ai />,
  care: <Shot name="11-care-reminder" />
};

const Taps = ({ taps, color }: { taps: Tap[]; color: string }) => {
  const f = useCurrentFrame();
  return (
    <>
      {taps.map((t) => {
        const d = f - t.at;
        if (d < -8 || d > 14) return null;
        const scale = interpolate(d, [-8, 0, 14], [1.5, 0.8, 1.7], clamp);
        const opacity = interpolate(d, [-8, -2, 2, 14], [0, 1, 1, 0], clamp);
        return (
          <div
            key={t.at}
            style={{
              position: "absolute",
              left: t.x - 62,
              top: t.y - 62,
              width: 124,
              height: 124,
              borderRadius: "50%",
              backgroundColor: color,
              border: "6px solid #fff",
              boxShadow: "0 6px 26px rgba(20,36,8,0.45)",
              opacity,
              transform: `scale(${scale})`
            }}
          />
        );
      })}
    </>
  );
};

/** Black bezel around anything drawn in 1080 x 2408 screenshot space. */
export const Bezel = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      position: "absolute",
      inset: -34,
      borderRadius: 150,
      backgroundColor: "#0d110a",
      border: "4px solid #3b4334",
      boxShadow: "0 90px 180px -40px rgba(20,36,8,0.55), 0 30px 60px -20px rgba(20,36,8,0.3)"
    }}
  >
    <div style={{ position: "absolute", inset: 30, borderRadius: 116, overflow: "hidden", backgroundColor: "#fafdf9" }}>
      {children}
    </div>
  </div>
);

type PlayerProps<Id extends string> = {
  layers: Layer<Id>[];
  screens: Record<Id, ReactNode>;
  taps: Tap[];
  tapColor: string;
};

/** Plays a list of layers inside the bezel, with the taps that trigger them. */
export const PhonePlayer = <Id extends string>({ layers, screens, taps, tapColor }: PlayerProps<Id>) => {
  const f = useCurrentFrame();
  const current = layers.reduce((n, l, i) => (f >= l.at ? i : n), 0);
  const { id, at, enter } = layers[current];
  const p = enter === "none" ? 1 : interpolate(f, [at, at + PUSH], [0, 1], { ...clamp, easing: out });
  const previous = current > 0 && p < 1 ? layers[current - 1].id : null;
  const slide = { position: "absolute", inset: 0 } as const;

  // "pop" is a push in reverse: the old screen leaves, uncovering the new one.
  if (enter === "pop" && previous) {
    return (
      <Bezel>
        <div style={{ ...slide, transform: `translateX(${(1 - p) * -260}px)` }}>{screens[id]}</div>
        <div style={{ ...slide, transform: `translateX(${p * W}px)` }}>{screens[previous]}</div>
      </Bezel>
    );
  }
  return (
    <Bezel>
      {previous && (
        <div style={{ ...slide, transform: enter === "push" ? `translateX(${p * -260}px)` : undefined }}>
          {screens[previous]}
        </div>
      )}
      <div
        style={{
          ...slide,
          transform: enter === "push" ? `translateX(${(1 - p) * W}px)` : undefined,
          opacity: enter === "fade" ? p : 1
        }}
      >
        {screens[id]}
      </div>
      <Taps taps={taps} color={tapColor} />
    </Bezel>
  );
};

export const PhoneScreens = () => (
  <PhonePlayer layers={LAYERS} screens={SCREENS} taps={TAPS} tapColor="rgba(190,184,100,0.5)" />
);
