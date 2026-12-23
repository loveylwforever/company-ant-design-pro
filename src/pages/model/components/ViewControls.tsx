import {
  AppstoreOutlined,
  LayoutOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import { Button, InputNumber, Popover, Tooltip } from 'antd';
import React, { useState } from 'react';
import { useStyles } from '../style';
import type { Translate } from '../types';
import type { GridLayout, ModelViewMode } from '../useModelView';
import {
  DEFAULT_GRID_LAYOUT,
  GRID_LIMITS,
  normalizeGrid,
} from '../useModelView';

interface ViewControlsProps {
  view: ModelViewMode;
  grid: GridLayout;
  fitCols: number;
  translate: Translate;
  onGridChange: (grid: GridLayout) => void;
  onGridReset: () => void;
  onViewChange: (view: ModelViewMode) => void;
}

const toNumber = (value: number | string | null): number | null => {
  if (value === null || value === '') return null;
  const parsed = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(parsed) ? Math.round(parsed) : null;
};

const ViewControls: React.FC<ViewControlsProps> = ({
  view,
  grid,
  fitCols,
  translate,
  onGridChange,
  onGridReset,
  onViewChange,
}) => {
  const { styles } = useStyles();
  const [open, setOpen] = useState(false);

  const gridLabel = translate('pages.model.grid.title', '宫格设置');
  const colsLabel = translate('pages.model.grid.columns', '列数');
  const rowsLabel = translate('pages.model.grid.rows', '行数');
  const disabledLabel = translate(
    'pages.model.grid.disabled',
    '切换到卡片视图后可用',
  );
  const switchToList = translate(
    'pages.model.view.switchToList',
    '切换为列表视图',
  );
  const switchToCard = translate(
    'pages.model.view.switchToCard',
    '切换为卡片视图',
  );

  const isList = view === 'list';
  // 窄屏时按可用宽度降列，界面展示的是真正生效的列数
  const effectiveCols = Math.max(1, Math.min(grid.cols, fitCols));
  const isNarrow = effectiveCols < grid.cols;
  const effectiveCount = effectiveCols * grid.rows;
  const isDefaultGrid =
    grid.cols === DEFAULT_GRID_LAYOUT.cols &&
    grid.rows === DEFAULT_GRID_LAYOUT.rows;

  const handleColsChange = (value: number | string | null) => {
    const cols = toNumber(value);
    if (cols === null) return;
    onGridChange(normalizeGrid({ ...grid, cols }));
  };

  const handleRowsChange = (value: number | string | null) => {
    const rows = toNumber(value);
    if (rows === null) return;
    onGridChange(normalizeGrid({ ...grid, rows }));
  };

  // 预览跟随实际生效的列数，所见即所得
  const previewCells = Array.from(
    { length: effectiveCount },
    (_, index) => index,
  );

  const gridButton = (
    <Button
      className={styles.gridTrigger}
      icon={<LayoutOutlined />}
      disabled={isList}
      aria-label={gridLabel}
      aria-haspopup="dialog"
      aria-expanded={isList ? undefined : open}
    >
      {effectiveCols} × {grid.rows}
    </Button>
  );

  return (
    <div className={styles.viewControls}>
      <span className={styles.toolbarDivider} aria-hidden="true" />

      {isList ? (
        <Tooltip title={disabledLabel}>
          <span className={styles.disabledWrap}>{gridButton}</span>
        </Tooltip>
      ) : (
        <Popover
          open={open}
          onOpenChange={setOpen}
          trigger="click"
          placement="bottomRight"
          arrow={false}
          content={
            <div className={styles.gridPanel}>
              <div className={styles.gridPanelHead}>
                <span className={styles.gridPanelTitle}>{gridLabel}</span>
                <span className={styles.gridPanelValue}>
                  {effectiveCols} × {grid.rows}
                </span>
              </div>

              <div className={styles.gridField}>
                <span>{colsLabel}</span>
                <InputNumber
                  size="small"
                  min={GRID_LIMITS.minCols}
                  max={GRID_LIMITS.maxCols}
                  value={grid.cols}
                  changeOnWheel={false}
                  onChange={handleColsChange}
                  aria-label={colsLabel}
                />
              </div>

              <div className={styles.gridField}>
                <span>{rowsLabel}</span>
                <InputNumber
                  size="small"
                  min={GRID_LIMITS.minRows}
                  max={GRID_LIMITS.maxRows}
                  value={grid.rows}
                  changeOnWheel={false}
                  onChange={handleRowsChange}
                  aria-label={rowsLabel}
                />
              </div>

              <div
                className={styles.gridPreview}
                style={{
                  gridTemplateColumns: `repeat(${effectiveCols}, 1fr)`,
                  gridTemplateRows: `repeat(${grid.rows}, 1fr)`,
                }}
                aria-hidden="true"
              >
                {previewCells.map((cell) => (
                  <span key={cell} className={styles.gridPreviewCell} />
                ))}
              </div>

              {isNarrow && (
                <div className={styles.gridFitHint}>
                  {translate(
                    'pages.model.grid.fit',
                    '窗口较窄，已按可用宽度从 {cols} 列降为 {fit} 列',
                    { cols: grid.cols, fit: effectiveCols },
                  )}
                </div>
              )}

              <div className={styles.gridPanelFoot}>
                <span className={styles.gridHint}>
                  {translate('pages.model.grid.preview', '每页 {count} 张', {
                    count: effectiveCount,
                  })}
                </span>
                <Button
                  type="link"
                  size="small"
                  disabled={isDefaultGrid}
                  onClick={onGridReset}
                >
                  {translate('pages.model.grid.reset', '恢复默认')}
                </Button>
              </div>
            </div>
          }
        >
          {gridButton}
        </Popover>
      )}

      <Tooltip title={isList ? switchToCard : switchToList}>
        <Button
          icon={isList ? <AppstoreOutlined /> : <UnorderedListOutlined />}
          aria-label={isList ? switchToCard : switchToList}
          onClick={() => {
            setOpen(false);
            onViewChange(isList ? 'card' : 'list');
          }}
        />
      </Tooltip>
    </div>
  );
};

export default ViewControls;
