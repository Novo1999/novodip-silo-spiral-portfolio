import { Composition, Still } from "remotion";
import { Paata } from "./Paata";
import { TaskaTask } from "./TaskaTask";
import { TaskaTaskHero } from "./TaskaTaskHero";
import * as taskatask from "./taskatask-timeline";
import { DURATION, FPS } from "./timeline";
import "./fonts";

export const Root = () => (
  <>
    <Composition id="Paata" component={Paata} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} />
    <Composition
      id="TaskaTask"
      component={TaskaTask}
      durationInFrames={taskatask.DURATION}
      fps={taskatask.FPS}
      width={1920}
      height={1080}
    />
    <Still id="TaskaTaskHero" component={TaskaTaskHero} width={1920} height={1200} />
  </>
);
