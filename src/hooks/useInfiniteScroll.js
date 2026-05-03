import { useEffect, useRef } from 'react';

export function useInfiniteScroll({ enabled, loading, onLoadMore }) {
  const sentinelRef = useRef(null);

  useEffect(() => {
    if (!enabled || !sentinelRef.current) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !loading) {
          onLoadMore();
        }
      },
      { rootMargin: '420px 0px' },
    );

    observer.observe(sentinelRef.current);

    return () => observer.disconnect();
  }, [enabled, loading, onLoadMore]);

  return sentinelRef;
}
