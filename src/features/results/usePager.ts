import { useEffect, useRef, useState } from "react";

export function usePager() {
  const feedRef = useRef<HTMLOListElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const goTo = (index: number) => {
    setCurrentIndex(index);
    feedRef.current?.children[index]?.scrollIntoView();
  };

  useEffect(() => {
    const feed = feedRef.current;
    if (!feed) return;

    const pages = Array.from(feed.children);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setCurrentIndex(pages.indexOf(visible.target));
      },
      { root: feed, threshold: 0.6 },
    );
    for (const page of pages) observer.observe(page);
    return () => observer.disconnect();
  }, []);

  return { feedRef, currentIndex, goTo };
}
