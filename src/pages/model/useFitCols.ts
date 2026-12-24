import type { RefObject } from 'react';
import { useEffect, useState } from 'react';

/* 舒适宽度：优先保证卡片至少有这么宽，标题才不会被截断 */
export const CARD_COMFORT_WIDTH = 250;
/* 极限宽度：极窄容器下宁可略挤，也不要掉到单列 */
export const CARD_MIN_WIDTH = 200;
/* 卡片之间的间距，与 style.ts 中 cardGrid 的 gap 保持一致 */
export const CARD_GAP = 10;
/* 常规桌面下最多 6 列，作为兜底上限 */
const FALLBACK_COLS = 6;
/* 首帧还没量到宽度时按默认宫格 4 列渲染，避免先排 6 列再跳回 4 列 */
const INITIAL_COLS = 4;

export const fitColsOf = (width: number) => {
  if (!Number.isFinite(width) || width <= 0) return FALLBACK_COLS;
  const byComfort = Math.floor(
    (width + CARD_GAP) / (CARD_COMFORT_WIDTH + CARD_GAP),
  );
  const byMinimum = Math.floor(
    (width + CARD_GAP) / (CARD_MIN_WIDTH + CARD_GAP),
  );
  // 舒适列数不足 2 列时，只要放得下两张极限宽度卡片就保底 2 列
  return Math.max(1, Math.max(byComfort, Math.min(2, byMinimum)));
};

/**
 * 观察卡片区宽度，算出当前窗口真正放得下的列数。
 * 用户设置的列数超过可用宽度时自动降列，避免卡片内部被挤压。
 */
export const useFitCols = (ref: RefObject<HTMLElement | null>) => {
  const [fitCols, setFitCols] = useState(INITIAL_COLS);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = (width: number) => {
      const next = fitColsOf(width);
      setFitCols((prev) => (prev === next ? prev : next));
    };

    measure(el.getBoundingClientRect().width);
    if (typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0;
      measure(width);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return fitCols;
};
