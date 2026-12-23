import { describe, expect, it } from 'vitest';
import {
  CARD_COMFORT_WIDTH,
  CARD_GAP,
  CARD_MIN_WIDTH,
  fitColsOf,
} from './useFitCols';

/* 由宽度反推卡片的实际列数，用于验证窄屏自动降列的边界 */
const widthFor = (cols: number, card: number) =>
  cols * card + (cols - 1) * CARD_GAP;

describe('fitColsOf', () => {
  it('宽屏按舒适宽度排满列数', () => {
    expect(fitColsOf(widthFor(4, CARD_COMFORT_WIDTH))).toBe(4);
    expect(fitColsOf(widthFor(5, CARD_COMFORT_WIDTH))).toBe(5);
  });

  it('窗口变窄时逐级降列', () => {
    expect(fitColsOf(widthFor(3, CARD_COMFORT_WIDTH) + 40)).toBe(3);
    expect(fitColsOf(widthFor(2, CARD_COMFORT_WIDTH) + 120)).toBe(2);
  });

  it('舒适宽度不足时保留两列，避免掉到单列', () => {
    const narrow = widthFor(2, CARD_MIN_WIDTH);
    expect(narrow).toBeLessThan(widthFor(2, CARD_COMFORT_WIDTH));
    expect(fitColsOf(narrow)).toBe(2);
  });

  it('极窄容器退化为单列', () => {
    expect(fitColsOf(CARD_MIN_WIDTH)).toBe(1);
    expect(fitColsOf(120)).toBe(1);
  });

  it('宽度未知时回退到桌面默认列数', () => {
    expect(fitColsOf(0)).toBe(6);
    expect(fitColsOf(Number.NaN)).toBe(6);
  });
});
