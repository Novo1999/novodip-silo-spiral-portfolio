import { Composition } from "remotion";
import { Paata } from "./Paata";
import { DURATION, FPS } from "./timeline";
import "./fonts";

export const Root = () => (
  <Composition
    id="Paata"
    component={Paata}
    durationInFrames={DURATION}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
