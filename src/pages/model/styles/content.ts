import type { CreateStylesUtils } from 'antd-style';

/** 内容区：卡片网格、列表表格、工具栏与宫格设置面板 */
export const contentStyles = ({ token, css }: CreateStylesUtils) => ({
  content: css`
    grid-column: 2;
    grid-row: 1 / span 3;
    display: grid;
    grid-template-rows: subgrid;
    min-width: 0;
    min-height: 0;

    @media (max-width: 992px) {
      grid-column: auto;
      grid-row: auto;
      display: flex;
      flex-direction: column;
    }
  `,

  cardGrid: css`
    grid-row: 2;
    display: grid;
    grid-template-columns: repeat(var(--grid-cols, 4), minmax(0, 1fr));
    grid-template-rows: repeat(var(--grid-rows, 3), minmax(0, 1fr));
    gap: 10px;
    min-height: 0;
    /* 顶部留 4px 给卡片 hover 上浮，底部不留空，卡片底边与左侧菜单底边对齐 */
    padding: 4px 0 0;
    overflow: visible;

    /* 列数由 useFitCols 按可用宽度计算，这里只处理堆叠后不再需要固定行高 */
    @media (max-width: 992px) {
      grid-template-rows: none;
      grid-auto-rows: minmax(200px, auto);
      padding-bottom: 4px;
    }
  `,

  cardCell: css`
    min-width: 0;
    min-height: 0;
    /* 让卡片内容能用容器查询根据单元格宽高自适应精简 */
    container-type: size;
  `,

  listWrap: css`
    grid-row: 2;
    min-height: 0;
    overflow: auto;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 12px;
    scrollbar-width: thin;
    scrollbar-color: ${token.colorBorder} transparent;

    &::-webkit-scrollbar {
      width: 5px;
      height: 5px;
    }
    &::-webkit-scrollbar-thumb {
      background: ${token.colorBorder};
      border-radius: 999px;
    }
  `,

  modelTable: css`
    & .ant-table {
      background: transparent;
    }

    & .ant-table-thead > tr > th {
      position: sticky;
      top: 0;
      z-index: 2;
      color: ${token.colorTextTertiary};
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
      background-color: ${token.colorBgContainer};
      background-image: linear-gradient(
        ${token.colorFillAlter},
        ${token.colorFillAlter}
      );
      border-bottom: 1px solid ${token.colorBorderSecondary};
    }

    & .ant-table-tbody > tr {
      cursor: pointer;
    }

    & .ant-table-tbody > tr > td {
      padding-block: 6px !important;
    }
  `,

  tableModelCell: css`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  `,

  tableModelIcon: css`
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    color: ${token.colorTextLightSolid};
    font-size: 11px;
    font-weight: 700;
    border-radius: 8px;
  `,

  tableModelText: css`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 1px;
    min-width: 0;
  `,

  tableModelName: css`
    padding: 0;
    overflow: hidden;
    color: ${token.colorText};
    font-size: 13px;
    font-weight: 600;
    line-height: 18px;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
    background: transparent;
    border: 0;
    cursor: pointer;

    &:hover {
      color: ${token.colorPrimary};
    }

    &:focus-visible {
      outline: 2px solid ${token.colorPrimary};
      outline-offset: 1px;
      border-radius: 4px;
    }
  `,

  tableModelOrg: css`
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
    color: ${token.colorTextTertiary};
    font-size: 11px;
    line-height: 14px;
  `,

  tableModelOrgName: css`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,

  tableTag: css`
    margin: 0;
    font-size: 11px;
    border-radius: 6px;
  `,

  tableSpec: css`
    color: ${token.colorTextSecondary};
    font-size: 12px;
    font-variant-numeric: tabular-nums;
  `,

  tableInline: css`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: ${token.colorTextSecondary};
    font-size: 12px;
    white-space: nowrap;
  `,

  tableMetric: css`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: ${token.colorTextSecondary};
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  `,

  tableDate: css`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: ${token.colorTextSecondary};
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  `,

  toolbar: css`
    grid-row: 1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 8px;
    padding: 6px 12px;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 12px;
  `,

  toolbarLeft: css`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  `,

  viewControls: css`
    display: inline-flex;
    align-items: center;
    gap: 8px;
  `,

  toolbarDivider: css`
    width: 1px;
    height: 18px;
    background: ${token.colorBorderSecondary};
  `,

  disabledWrap: css`
    display: inline-flex;
  `,

  gridTrigger: css`
    font-variant-numeric: tabular-nums;
    font-weight: 500;
  `,

  gridPanel: css`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 220px;
  `,

  gridPanelHead: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
  `,

  gridPanelTitle: css`
    color: ${token.colorText};
    font-size: 13px;
    font-weight: 600;
  `,

  gridPanelValue: css`
    color: ${token.colorPrimary};
    font-size: 12px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  `,

  gridField: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: ${token.colorTextSecondary};
    font-size: 12px;
  `,

  gridPreview: css`
    display: grid;
    gap: 3px;
    width: 100%;
    height: 92px;
    padding: 6px;
    background: ${token.colorFillQuaternary};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 8px;
  `,

  gridPreviewCell: css`
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 2px;
  `,

  gridPanelFoot: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  `,

  gridFitHint: css`
    padding: 4px 8px;
    color: ${token.colorTextSecondary};
    font-size: 11.5px;
    line-height: 1.5;
    background: ${token.colorFillQuaternary};
    border-radius: 7px;
  `,

  gridHint: css`
    color: ${token.colorTextTertiary};
    font-size: 11.5px;
  `,

  resultText: css`
    color: ${token.colorTextTertiary};
    font-size: 13px;
  `,

  activeFilter: css`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 3px 10px;
    color: ${token.colorPrimary};
    font-size: 12px;
    background: ${token.colorPrimaryBg};
    border-radius: 999px;
  `,
});
