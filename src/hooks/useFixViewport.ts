import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// ビューポートを固定
export const useFixViewport = (breakpoint: number = 390) => {
  const pathname = usePathname();

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${breakpoint + 1}px)`);

    const getViewportMeta = (): HTMLMetaElement => {
      let meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'viewport';
        document.head.appendChild(meta);
      }
      return meta;
    };

    const apply = (match: boolean) => {
      const meta = getViewportMeta();
      const content = match ? 'width=device-width, initial-scale=1.0' : `width=${breakpoint}`;
      meta.setAttribute('content', content);
    };

    const getOrientation = () =>
      screen.orientation?.type ?? (window.innerWidth > window.innerHeight ? 'landscape' : 'portrait');

    const onMqChange = () => apply(mq.matches);

    const onOrientationChange = () => {
      const orientation = getOrientation();
      if (orientation.includes('landscape')) apply(true);
      else if (mq.matches) apply(true);
      else apply(false);
    };

    // 初回 & ルート遷移ごとに再適用
    apply(mq.matches);

    mq.addEventListener('change', onMqChange);
    window.addEventListener('orientationchange', onOrientationChange);

    return () => {
      mq.removeEventListener('change', onMqChange);
      window.removeEventListener('orientationchange', onOrientationChange);
    };
  }, [pathname, breakpoint]);
};
