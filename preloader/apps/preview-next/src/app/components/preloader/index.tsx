'use client';
import { usePreloader } from './use-preloader';
import { AnimationWrapper } from './animation-wrapper';

export default function Preloader() {
  const { isVisible, progress } = usePreloader();

  return (
    <AnimationWrapper isVisible={isVisible}>
      <div className="bg-emerald-800 h-screen w-full flex flex-col text-center justify-between py-2 ">
        <h2>Preloader</h2>
        <p>{progress}</p>
        <div className="w-full h-2.5 bg-red-500">
          <div
            style={{ width: `${progress}vw` }}
            className="h-2.5 bg-blue-500 transition-all duration-300 "
          />
        </div>
      </div>
    </AnimationWrapper>
  );
}
