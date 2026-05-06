import "./index.css";
import { Composition } from "remotion";
import { ChartAnimation } from "./ChartAnimation";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ChartAnimation"
        component={ChartAnimation}
        durationInFrames={150}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
