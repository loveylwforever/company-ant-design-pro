import { createStyles } from 'antd-style';

/**
 * CRM 页面共用样式：
 * - pageShell 负责把内容区吃满布局给的高度，页脚、导航模式切换都自动跟随；
 * - 表单/结果页用 fillCard 占满内容区，操作条收进卡片底部，不再单独做浮层卡片。
 */
export const useStyles = createStyles(({ token, css }) => ({
  pageShell: css`
    display: flex;
    flex-direction: column;
    flex: 1 1 0;
    min-height: 0;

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

    /* 窄屏内容会堆叠，撑满一屏反而挤压内容，这里回到自然高度、整页滚动 */
    @media (max-width: 992px) {
      flex: 0 0 auto;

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

  /* ---------- 概览指标 ---------- */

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

  /* ---------- 详情 ---------- */

  advanced: css`
    display: grid;
    grid-template-columns: minmax(0, 1fr) 184px;
    gap: 16px;
    align-items: start;

    @media (max-width: 1200px) {
      grid-template-columns: minmax(0, 1fr);
    }
  `,

  advancedMain: css`
    display: flex;
    flex-direction: column;
    gap: 16px;
    min-width: 0;
  `,

  anchorCol: css`
    position: sticky;
    top: 88px;
    padding: 4px 0 4px 16px;
    border-left: 1px solid ${token.colorSplit};

    @media (max-width: 1200px) {
      display: none;
    }
  `,

  logMeta: css`
    margin-left: 8px;
    color: ${token.colorTextSecondary};
    font-size: 12px;
  `,

  logNote: css`
    margin-top: 4px;
    color: ${token.colorTextSecondary};
    font-size: 13px;
    line-height: 1.7;
  `,

  money: css`
    font-variant-numeric: tabular-nums;
  `,

  /* ---------- 表单 ---------- */

  fillCard: css`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;

    & > .ant-card-body {
      display: flex;
      flex: 1;
      flex-direction: column;
      min-height: 0;
      padding: 0;
    }

    @media (max-width: 992px) {
      flex: 0 0 auto;

      & > .ant-card-body {
        flex: 0 0 auto;
      }
    }
  `,

  formBody: css`
    padding: 24px;

    /* 表单内所有控件都占满列宽，日期、金额、下拉不会再出现宽度不一致 */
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

  stepLayout: css`
    display: flex;

    @media (max-width: 768px) {
      flex-direction: column;
    }
  `,

  stepSide: css`
    width: 248px;
    flex: none;
    padding: 24px 16px 24px 24px;
    background: ${token.colorFillQuaternary};
    border-right: 1px solid ${token.colorSplit};

    @media (max-width: 768px) {
      width: auto;
      padding: 16px;
      border-right: 0;
      border-bottom: 1px solid ${token.colorSplit};
    }
  `,

  stepTip: css`
    margin-top: 8px;
  `,

  stepMain: css`
    flex: 1;
    min-width: 0;
  `,

  reviewCard: css`
    padding: 16px 20px;
    background: ${token.colorFillQuaternary};
    border-radius: 8px;
  `,

  formFooter: css`
    display: flex;
    flex-wrap: wrap;
    gap: 12px 8px;
    align-items: center;
    justify-content: space-between;
    margin-top: auto;
    padding: 12px 24px;
    background: ${token.colorBgContainer};
    border-top: 1px solid ${token.colorSplit};

    @media (max-width: 768px) {
      padding: 12px 16px;
    }
  `,

  footerHint: css`
    min-width: 0;
    color: ${token.colorTextSecondary};
    font-size: 12px;
    line-height: 20px;
  `,

  footerActions: css`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-left: auto;
  `,

  dragger: css`
    & .ant-upload-drag {
      background: ${token.colorFillQuaternary};
      border-color: ${token.colorBorderSecondary};
      border-radius: 8px;
    }

    & .ant-upload-drag .ant-upload-btn {
      padding: 16px 12px;
    }
  `,

  draggerText: css`
    color: ${token.colorTextSecondary};
    font-size: 13px;
  `,

  /* ---------- 结果页 ---------- */

  resultCard: css`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;

    & > .ant-card-body {
      display: flex;
      flex: 1;
      flex-direction: column;
      min-height: 0;
      padding: 0;
    }

    @media (max-width: 992px) {
      flex: 0 0 auto;

      & > .ant-card-body {
        flex: 0 0 auto;
      }
    }
  `,

  resultWrap: css`
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: center;
    min-height: 0;
    padding: 24px 24px 32px;
    overflow: auto;
  `,

  resultInner: css`
    width: 100%;
    max-width: 560px;
  `,

  resultExtra: css`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    justify-content: center;
  `,

  resultMeta: css`
    margin-top: 8px;
    padding: 16px 20px;
    background: ${token.colorFillQuaternary};
    border-radius: 8px;
  `,

  phasePanel: css`
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-top: 8px;
  `,
}));
