import { Composition } from 'remotion';
import { BottomSheetShowcase } from './BottomSheetShowcase';
import { FPS, TOTAL_FRAMES } from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BottomSheetShowcase"
      component={BottomSheetShowcase}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
