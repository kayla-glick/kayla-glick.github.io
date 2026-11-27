import { CSSProperties, HTMLAttributes, useEffect, useRef, useState } from "react";

// Flips to true the first time the element scrolls into view, then stops observing.
export function useReveal<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [isVisible, setVisible] = useState(false);

  useEffect(() => {
    const { current } = ref;
    if (current === null) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(current);

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

interface FadeInContainerProps extends HTMLAttributes<HTMLDivElement> {
  delay?: number;
}

function FadeInContainer({ className, delay, style, children, ...props }: FadeInContainerProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <div
      {...props}
      className={`fade-in-section ${className ?? ''} ${isVisible ? 'is-visible' : ''}`}
      style={delay ? { ...style, '--reveal-delay': `${delay}ms` } as CSSProperties : style}
      ref={ref}
    >
      {children}
    </div>
  );
}

export default FadeInContainer;
