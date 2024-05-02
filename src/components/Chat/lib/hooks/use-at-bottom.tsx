import { useState, useEffect } from "react";

export function useAtBottom(offset = 0) {
  const [isAtBottom, setIsAtBottom] = useState(false);

  useEffect(() => {
    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsAtBottom(true);
        } else {
          setIsAtBottom(false);
        }
      });
    };

    const options = {
      root: null,
      rootMargin: `0px 0px -${offset}px 0px`,
      threshold: 0,
    };

    const observer = new IntersectionObserver(handleIntersection, options);

    observer.observe(document.documentElement);

    return () => {
      observer.disconnect();
    };
  }, [offset]);

  return isAtBottom;
}
