import { Composition } from "remotion";
import { SetupTest } from "./SetupTest";

export const Root = () => (
  <Composition id="SetupTest" component={SetupTest} width={1920} height={1080} fps={30} durationInFrames={150} />
);
