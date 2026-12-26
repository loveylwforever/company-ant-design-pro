import { createStyles } from 'antd-style';

/**
 * 项目管理页面共用样式：
 * - 与 CRM 保持同一套页面骨架（吃满高度、页头操作、卡片内 footer）；
 * - 台账页用 filters 一行筛选，不额外做重量级搜索卡；
 * - 字典管理是左类型 / 右字典项的双栏布局。
 */
export const useStyles = createStyles(({ token, css }) => ({
  pageShell: css`
    display: flex;
    flex-direction: column;
    flex: 1 1 0;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;

    & .ant-pro-grid-content,
    & .ant-pro-grid-content-children {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 0;
    }

    &.ant-pro-page-container .ant-pro-page-container-children-container {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 0;
    }

    @media (max-width: 992px) {
      flex: 0 0 auto;
      overflow-y: visible;

      & .ant-pro-grid-content,
      & .ant-pro-grid-content-children {
        flex: 0 0 auto;
      }
    }
  `,

  page: css`
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 16px;
    min-height: 0;
  `,

  titleRow: css`
    display: inline-flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  `,

  headerExtra: css`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    justify-content: flex-end;
  `,

  /* ---------- 指标 ---------- */

  metrics: css`
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px;
    padding: 20px 24px;

    @media (max-width: 768px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
      padding: 16px;
    }
  `,

  metricLabel: css`
    color: ${token.colorTextSecondary};
    font-size: 12px;
    line-height: 20px;
  `,

  metricValue: css`
    margin-top: 4px;
    font-weight: 600;
    font-size: 22px;
    line-height: 30px;
    font-variant-numeric: tabular-nums;
  `,

  metricMeta: css`
    margin-top: 2px;
    color: ${token.colorTextTertiary};
    font-size: 12px;
    line-height: 20px;
  `,

  /* ---------- 台账 ---------- */

  filters: css`
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    margin-bottom: 16px;
  `,

  filterItem: css`
    width: 180px;

    @media (max-width: 768px) {
      width: 100%;
    }
  `,

  linkButton: css`
    && {
      height: auto;
      padding: 0;
      font-size: inherit;
      line-height: inherit;
    }
  `,

  tableLink: css`
    padding: 0;
    height: auto;
    font-weight: 500;
    text-align: left;
  `,

  muted: css`
    color: ${token.colorTextTertiary};
    font-size: 12px;
  `,

  tableName: css`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  `,

  /* ---------- 表单 ---------- */

  formBody: css`
    padding: 24px;

    & .ant-picker,
    & .ant-input-number,
    & .ant-select {
      width: 100%;
    }

    @media (max-width: 768px) {
      padding: 16px;
    }
  `,

  section: css`
    & + & {
      margin-top: 8px;
      padding-top: 24px;
      border-top: 1px solid ${token.colorSplit};
    }
  `,

  sectionHead: css`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: baseline;
    margin-bottom: 16px;
  `,

  sectionTitle: css`
    font-weight: 600;
    font-size: 14px;
    line-height: 22px;
  `,

  sectionDesc: css`
    color: ${token.colorTextTertiary};
    font-size: 12px;
  `,

  formFooter: css`
    display: flex;
    flex-wrap: wrap;
    gap: 12px 8px;
    align-items: center;
    justify-content: space-between;
    padding: 12px 24px;
    border-top: 1px solid ${token.colorSplit};
  `,

  footerHint: css`
    color: ${token.colorTextTertiary};
    font-size: 12px;
  `,

  footerActions: css`
    display: flex;
    gap: 8px;
  `,

  /* ---------- 阶段门禁 ---------- */

  gateBox: css`
    padding: 16px 20px;
    background: ${token.colorFillQuaternary};
    border-radius: 8px;
  `,

  gateHead: css`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  `,

  gateTitle: css`
    font-weight: 600;
    font-size: 13px;
  `,

  gateList: css`
    display: flex;
    flex-direction: column;
    gap: 8px;
  `,

  gateItem: css`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    justify-content: space-between;
  `,

  gateName: css`
    display: inline-flex;
    gap: 8px;
    align-items: center;
  `,

  /* ---------- 字典管理 ---------- */

  dictLayout: css`
    display: grid;
    grid-template-columns: 236px minmax(0, 1fr);
    gap: 16px;
    align-items: start;

    @media (max-width: 992px) {
      grid-template-columns: minmax(0, 1fr);
    }
  `,

  dictSide: css`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px;
  `,

  dictType: css`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
    width: 100%;
    border: 0;
    background: none;
    font: inherit;
    text-align: left;
    padding: 8px 12px;
    cursor: pointer;
    border-radius: 8px;
    transition: background 0.2s;

    &:hover {
      background: ${token.colorFillTertiary};
    }
  `,

  dictTypeActive: css`
    background: ${token.colorPrimaryBg};

    &:hover {
      background: ${token.colorPrimaryBg};
    }
  `,

  dictTypeName: css`
    font-weight: 500;
    font-size: 13px;
    line-height: 20px;
  `,

  dictTypeCode: css`
    color: ${token.colorTextTertiary};
    font-size: 12px;
    line-height: 18px;
  `,

  /* ---------- 交付物 ---------- */

  deliverableStats: css`
    display: inline-flex;
    gap: 8px;
    align-items: center;
    color: ${token.colorTextSecondary};
    font-size: 12px;
  `,

  drawerMeta: css`
    color: ${token.colorTextTertiary};
    font-size: 12px;
  `,

  fileRow: css`
    display: flex;
    gap: 8px;
    align-items: center;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid ${token.colorSplit};

    &:last-child {
      border-bottom: 0;
    }
  `,

  resultWrap: css`
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: center;
    padding: 24px;
  `,
}));
