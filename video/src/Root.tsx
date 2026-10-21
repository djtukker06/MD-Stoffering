import { Composition } from "remotion";
import { HeroClip, TOTAL } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Hero"
      component={HeroClip}
      durationInFrames={TOTAL}
      fps={30}
      width={1600}
      height={1000}
    />
  );
};
