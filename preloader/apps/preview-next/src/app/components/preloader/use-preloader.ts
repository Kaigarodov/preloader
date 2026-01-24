import { PreloaderViewModel, PreloaderManager } from '@org/preloader';
import { useEffect, useState } from 'react';

export const usePreloader = () => {
  const [model, setModel] = useState<PreloaderViewModel | null>(null);

  useEffect(() => {
    const preloader = new PreloaderManager({
      minShowTime: 2000,
      maxShowTime: 5000,
      update: setModel,
      tick: 300,
    });

    preloader.start();

    return () => preloader.compleat();
  }, []);

  const progress = Math.round(model?.progress ?? 0);
  const isVisible = progress < 100;

  return {
    progress,
    isVisible,
  };
};
