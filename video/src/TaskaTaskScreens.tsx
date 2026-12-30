import type { ReactNode } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, PhonePlayer, Pinned, Region, Shot, W } from "./Phone";
import { clamp, inOut, out } from "./stage";
import { LAYERS, REPLY, SCROLL, SHEET, STEP, TAPS, type LayerId } from "./taskatask-timeline";

const S = ({ name }: { name: string }) => <Shot name={`taskatask/${name}`} />;

/** Android's navigation bar starts here; everything above it can scroll. */
const NAV = 2273;

const Details = () => {
  const y = interpolate(useCurrentFrame(), [SCROLL.from, SCROLL.to], [0, SCROLL.px], { ...clamp, easing: inOut });
  return (
    <>
      <S name="05-task-details" />
      <Region top={509} bottom={NAV}>
        <div style={{ position: "absolute", inset: 0, backgroundColor: "#fff" }} />
        <div style={{ position: "absolute", left: 0, top: -y, width: W, height: H }}>
          <Pinned name="taskatask/05-task-details" top={509} bottom={NAV} />
        </div>
        <div style={{ position: "absolute", left: 0, top: SCROLL.px - y, width: W, height: H }}>
          <Pinned name="taskatask/05b-task-details-bottom" top={600} bottom={NAV} />
        </div>
      </Region>
    </>
  );
};

/** The green header stays; the step below it is swiped. */
const Execution = () => {
  const x = interpolate(useCurrentFrame(), [STEP.from, STEP.to], [0, W], { ...clamp, easing: out });
  return (
    <>
      <S name="07a-execution" />
      <Region top={520} bottom={NAV}>
        <div style={{ position: "absolute", left: -x, top: 0, width: W, height: H }}>
          <S name="07a-execution" />
        </div>
        <div style={{ position: "absolute", left: W - x, top: 0, width: W, height: H }}>
          <S name="07b-execution" />
        </div>
      </Region>
    </>
  );
};

const Assistant = () => {
  const p = interpolate(useCurrentFrame(), [SHEET.from, SHEET.to], [0, 1], { ...clamp, easing: out });
  return (
    <>
      <S name="01-dashboard" />
      <div style={{ position: "absolute", inset: 0, opacity: p }}>
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.5)" }} />
        <Pinned name="taskatask/16-assistant" top={0} bottom={432} />
      </div>
      <div style={{ position: "absolute", left: 0, top: (1 - p) * 1980, width: W, height: H }}>
        <div style={{ position: "absolute", inset: 0, clipPath: "inset(432px 0 0 0 round 56px 56px 0 0)" }}>
          <S name="16-assistant" />
        </div>
      </div>
    </>
  );
};

const Answer = () => {
  const cover = interpolate(useCurrentFrame(), [REPLY, REPLY + 8], [1, 0], clamp);
  return (
    <>
      <S name="17-assistant-projects" />
      <div style={{ position: "absolute", left: 0, top: 802, width: W, height: 340, backgroundColor: "#fff", opacity: cover }} />
    </>
  );
};

const SCREENS: Record<LayerId, ReactNode> = {
  dashboard: <S name="01-dashboard" />,
  calendar: <S name="02-calendar" />,
  dashboardBack: <S name="01-dashboard" />,
  tasks: <S name="04-task-list" />,
  details: <S name="05-task-details" />,
  cost: <S name="06b-cost-card" />,
  detailsBack: <Details />,
  execution: <Execution />,
  location: <S name="08-location" />,
  parking: <S name="09-parking" />,
  templates: <S name="11-templates" />,
  template: <S name="12-template" />,
  chats: <S name="13-chats" />,
  chat: <S name="14-crew-chat" />,
  assistant: <Assistant />,
  answer: <Answer />
};

export const TaskaTaskScreens = () => (
  <PhonePlayer layers={LAYERS} screens={SCREENS} taps={TAPS} tapColor="rgba(37,175,243,0.5)" />
);
