import { useLayoutEffect, useRef } from "react";

/** Measure only on selection. Disclosures and viewport changes keep native sizing. */
export function usePanelTransition(selection: number) {
  const frame = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);
  const animation = useRef<Animation | null>(null);

  function captureHeight() {
    const element = frame.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    start.current = element.getBoundingClientRect().height;
  }

  useLayoutEffect(() => {
    const element = frame.current;
    const from = start.current;
    start.current = null;
    animation.current?.cancel();
    if (!element || from === null) return;

    const to = element.getBoundingClientRect().height;
    if (Math.abs(to - from) < 1) return;
    const styles = getComputedStyle(element);
    animation.current = element.animate(
      [{ height: from + "px", overflow: "clip" }, { height: to + "px", overflow: "clip" }],
      {
        duration: Number(styles.getPropertyValue("--panel-ms")),
        easing: styles.getPropertyValue("--panel-ease").trim(),
      },
    );
  }, [selection]);

  return { frame, captureHeight };
}
