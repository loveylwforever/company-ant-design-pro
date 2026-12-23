import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, renderHook } from 'vitest-browser-react';
import {
  DEFAULT_GRID_LAYOUT,
  GRID_LIMITS,
  normalizeGrid,
  useModelView,
} from './useModelView';

const VIEW_KEY = 'model-view-mode';
const GRID_KEY = 'model-grid-layout';

const setup = () => renderHook(() => useModelView());

beforeEach(() => {
  window.localStorage.removeItem(VIEW_KEY);
  window.localStorage.removeItem(GRID_KEY);
});

afterEach(async () => {
  await cleanup();
  window.localStorage.removeItem(VIEW_KEY);
  window.localStorage.removeItem(GRID_KEY);
});

describe('normalizeGrid', () => {
  it('clamps out-of-range values and rounds decimals', () => {
    expect(normalizeGrid({ cols: 9, rows: 1 })).toEqual({
      cols: GRID_LIMITS.maxCols,
      rows: GRID_LIMITS.minRows,
    });
    expect(normalizeGrid({ cols: 0, rows: 10 })).toEqual({
      cols: GRID_LIMITS.minCols,
      rows: GRID_LIMITS.maxRows,
    });
    expect(normalizeGrid({ cols: 4.6, rows: 2.4 })).toEqual({
      cols: 5,
      rows: 2,
    });
  });

  it('falls back to defaults for invalid values', () => {
    expect(
      normalizeGrid({ cols: Number.NaN, rows: Number.POSITIVE_INFINITY }),
    ).toEqual(DEFAULT_GRID_LAYOUT);
    expect(normalizeGrid({})).toEqual(DEFAULT_GRID_LAYOUT);
  });
});

describe('useModelView', () => {
  it('defaults to card view with a 4x3 grid and 12 rows per list page', async () => {
    const { result } = await setup();

    expect(result.current.view).toBe('card');
    expect(result.current.grid).toEqual({ cols: 4, rows: 3 });
    expect(result.current.listPageSize).toBe(12);
  });

  it('normalizes and persists grid changes', async () => {
    const { result, act } = await setup();

    await act(() => result.current.setGrid({ cols: 8, rows: 0 }));
    expect(result.current.grid).toEqual({
      cols: GRID_LIMITS.maxCols,
      rows: GRID_LIMITS.minRows,
    });
    expect(JSON.parse(window.localStorage.getItem(GRID_KEY) ?? '')).toEqual({
      cols: GRID_LIMITS.maxCols,
      rows: GRID_LIMITS.minRows,
    });

    await act(() => result.current.resetGrid());
    expect(result.current.grid).toEqual(DEFAULT_GRID_LAYOUT);
    expect(JSON.parse(window.localStorage.getItem(GRID_KEY) ?? '')).toEqual(
      DEFAULT_GRID_LAYOUT,
    );
  });

  it('persists view mode changes', async () => {
    const { result, act } = await setup();

    await act(() => result.current.setView('list'));
    expect(result.current.view).toBe('list');
    expect(window.localStorage.getItem(VIEW_KEY)).toBe('list');

    await act(() => result.current.setView('card'));
    expect(window.localStorage.getItem(VIEW_KEY)).toBe('card');
  });

  it('restores saved state and ignores invalid stored values', async () => {
    window.localStorage.setItem(VIEW_KEY, 'list');
    window.localStorage.setItem(GRID_KEY, JSON.stringify({ cols: 5, rows: 4 }));

    const first = await setup();
    expect(first.result.current.view).toBe('list');
    expect(first.result.current.grid).toEqual({ cols: 5, rows: 4 });
    await cleanup();

    window.localStorage.setItem(VIEW_KEY, 'unknown');
    window.localStorage.setItem(GRID_KEY, 'not-json');
    const second = await setup();
    expect(second.result.current.view).toBe('card');
    expect(second.result.current.grid).toEqual(DEFAULT_GRID_LAYOUT);
  });
});
