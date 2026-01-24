import { useState } from 'react';

export const AnimationWrapper = ({
  children,
  isVisible,
}: {
  isVisible: boolean;
  children: React.ReactNode;
}) => {
  const [shouldRender, setShouldRender] = useState(isVisible);

  const onAnimation = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (!isVisible && e.propertyName === 'height') {
      setShouldRender(false);
    }
  };

  return (
    shouldRender && (
      <div
        onTransitionEndCapture={onAnimation}
        className={'w-full transition-all duration-1000 fixed top-0 '.concat(
          isVisible ? 'h-screen' : 'h-0 overflow-hidden'
        )}
      >
        {children}
      </div>
    )
  );
};
