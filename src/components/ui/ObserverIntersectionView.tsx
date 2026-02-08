import { useEffect, useRef, useState, type ReactNode, type ElementType, type CSSProperties } from "react";

type ObserverIntersectionViewProps = {
  id?: string;
  className?: string;
  style?: CSSProperties;
  as?: ElementType;
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
  onChange?: (isVisible: boolean) => void;
  children: ReactNode | ((isVisible: boolean) => ReactNode);
};

const ObserverIntersectionView = ({
  id,
  className,
  style,
  as = "section",
  threshold = 0.25,
  rootMargin,
  once = true,
  onChange,
  children,
}: ObserverIntersectionViewProps) => {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = entry.isIntersecting;
        if (nextVisible) {
          setIsVisible(true);
          onChange?.(true);
          if (once) {
            observer.disconnect();
          }
        } else if (!once) {
          setIsVisible(false);
          onChange?.(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once, onChange]);

  const Component = as as ElementType;

  return (
    <Component ref={ref as never} id={id} className={className} style={style} data-inview={isVisible ? "true" : "false"}>
      {typeof children === "function" ? children(isVisible) : children}
    </Component>
  );
};

export default ObserverIntersectionView;
