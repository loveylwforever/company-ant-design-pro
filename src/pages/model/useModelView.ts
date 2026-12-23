import { useCallback, useState } from 'react';

export type ModelViewMode = 'card' | 'list';

export interface GridLayout {
  cols: number;
  rows: number;
}

export const DEFAULT_GRID_LAYOUT: GridLayout = { cols: 4, rows: 3 };

export const GRID_LIMITS = {
  minCols: 2,
  maxCols: 6,
  minRows: 2,
  maxRows: 5,
} as const;

const VIEW_STORAGE_KEY = 'model-view-mode';
const GRID_STORAGE_KEY = 'model-grid-layout';

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

export const normalizeGrid = (grid: Partial<GridLayout>): GridLayout => {
  const cols = Number(grid.cols);
  const rows = Number(grid.rows);
  return {
    cols: Number.isFinite(cols)
      ? clamp(Math.round(cols), GRID_LIMITS.minCols, GRID_LIMITS.maxCols)
      : DEFAULT_GRID_LAYOUT.cols,
    rows: Number.isFinite(rows)
      ? clamp(Math.round(rows), GRID_LIMITS.minRows, GRID_LIMITS.maxRows)
      : DEFAULT_GRID_LAYOUT.rows,
  };
};

const readViewMode = (): ModelViewMode => {
  if (typeof window === 'undefined') return 'card';
  try {
    return window.localStorage.getItem(VIEW_STORAGE_KEY) === 'list'
      ? 'list'
      : 'card';
  } catch {
    return 'card';
  }
};

const readGridLayout = (): GridLayout => {
  if (typeof window === 'undefined') return { ...DEFAULT_GRID_LAYOUT };
  try {
    const raw = window.localStorage.getItem(GRID_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_GRID_LAYOUT };
    return normalizeGrid(JSON.parse(raw) as Partial<GridLayout>);
  } catch {
    return { ...DEFAULT_GRID_LAYOUT };
  }
};

const writeStorage = (key: string, value: string) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // 隐私模式等场景下存储不可用时忽略
  }
};

export function useModelView() {
  const [view, setViewState] = useState<ModelViewMode>(readViewMode);
  const [grid, setGridState] = useState<GridLayout>(readGridLayout);
  const [listPageSize, setListPageSize] = useState(12);

  const setView = useCallback((next: ModelViewMode) => {
    setViewState(next);
    writeStorage(VIEW_STORAGE_KEY, next);
  }, []);

  const setGrid = useCallback((next: GridLayout) => {
    const safe = normalizeGrid(next);
    setGridState(safe);
    writeStorage(GRID_STORAGE_KEY, JSON.stringify(safe));
  }, []);

  const resetGrid = useCallback(() => {
    setGrid(DEFAULT_GRID_LAYOUT);
  }, [setGrid]);

  return {
    view,
    setView,
    grid,
    setGrid,
    resetGrid,
    listPageSize,
    setListPageSize,
  };
}
