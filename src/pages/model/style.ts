import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ token, css }) => ({
  pageContainer: css`
    flex: none;
    display: flex;
    flex-direction: column;
    /* 整页锁定在一屏内：视口 - 顶栏 56px - 页脚 32px，切页时高度不跳动 */
    height: calc(100dvh - 56px - 32px);
    min-height: 0;

    /* 隐藏 PageContainer 在 title={false} 时仍占位的空 PageHeader（顶栏下方 32px 空白） */
    & > .ant-page-header-no-children {
      display: none;
    }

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
      padding-inline: 16px;
      padding-block: 8px;

      @media (max-width: 768px) {
        padding-inline: 12px;
      }
    }

    &.ant-pro-page-container
      .ant-pro-page-container-children-container.ant-pro-page-container-children-container-no-header {
      padding-block-start: 8px;
    }

    @media (max-width: 992px) {
      height: auto;
    }
  `,
  layout: css`
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: 252px minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr) auto;
    column-gap: 12px;
    transition: grid-template-columns 0.24s cubic-bezier(0.2, 0, 0, 1);

    &[data-collapsed='true'] {
      grid-template-columns: 52px minmax(0, 1fr);
    }

    @media (max-width: 992px) {
      display: flex;
      flex-direction: column;
      gap: 12px;
      transition: none;

      &[data-collapsed='true'] {
        grid-template-columns: none;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  `,
  sidebar: css`
    /* 跨工具栏 + 卡片区两行：底部与卡片区域底边对齐，不随分页/页脚区域延伸 */
    grid-column: 1;
    grid-row: 1 / span 2;
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
    /* 明色：布局底色上叠一层淡黑压深，与白色卡片形成层次；暗色下保持纯黑不变 */
    background:
      linear-gradient(rgba(0, 0, 0, 0.045), rgba(0, 0, 0, 0.045)),
      ${token.colorBgLayout};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 14px;

    &[data-collapsed='true'] {
      & > [data-role='header'],
      & > [data-role='scroll'] {
        display: none;
      }

      & > [data-role='rail'] {
        display: flex;
      }
    }

    @media (max-width: 992px) {
      grid-column: auto;
      grid-row: auto;
      width: 100%;
      max-height: 420px;

      &[data-collapsed='true'] {
        & > [data-role='header'] {
          display: flex;
        }

        & > [data-role='scroll'] {
          display: block;
        }

        & > [data-role='rail'] {
          display: none;
        }
      }
    }
  `,
  sidebarHeader: css`
    display: flex;
    flex-direction: column;
    gap: 8px;
    /* 头部下方只留一个与组间距同量级的空隙，不再额外画分隔线 */
    padding: 12px 12px 6px;
  `,
  sidebarHeaderTop: css`
    display: flex;
    align-items: center;
    gap: 6px;
  `,
  headerSearch: css`
    flex: 1;
    min-width: 0;

    & .ant-input-affix-wrapper {
      width: 100%;
      background: ${token.colorBgContainer};
      border-color: ${token.colorBorderSecondary};
      border-radius: 9px;
    }
  `,
  collapseBtn: css`
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    color: ${token.colorTextTertiary};
    font-size: 14px;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 9px;
    cursor: pointer;
    transition: background 0.16s, color 0.16s, border-color 0.16s;

    &:hover {
      color: ${token.colorText};
      background: ${token.colorFillTertiary};
      border-color: ${token.colorBorder};
    }

    &:focus-visible {
      outline: 2px solid ${token.colorPrimary};
      outline-offset: 1px;
    }

    @media (max-width: 992px) {
      display: none;
    }
  `,
  sidebarRail: css`
    display: none;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 10px 0;
    overflow-x: hidden;
    overflow-y: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  `,
  railButton: css`
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    color: ${token.colorTextSecondary};
    font-size: 15px;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 9px;
    cursor: pointer;
    transition: background 0.16s, border-color 0.16s, color 0.16s;

    &:hover {
      color: ${token.colorText};
      background: ${token.colorFillQuaternary};
      border-color: ${token.colorPrimaryBorder};
    }

    &:focus-visible {
      outline: 2px solid ${token.colorPrimary};
      outline-offset: 1px;
    }
  `,
  railButtonActive: css`
    color: ${token.colorPrimary} !important;
    background: ${token.colorPrimaryBg} !important;
    border-color: ${token.colorPrimaryBorder} !important;
  `,
  railDivider: css`
    flex-shrink: 0;
    width: 22px;
    height: 1px;
    margin: 4px 0;
    background: ${token.colorBorderSecondary};
  `,
  sidebarScroll: css`
    flex: 1;
    display: flex;
    flex-direction: column;
    /* 默认向上吸附：内容不足一屏时堆在顶部，组间保持 12px 固定间距 */
    justify-content: flex-start;
    min-height: 0;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 6px 12px 12px;

    scrollbar-width: thin;
    scrollbar-color: ${token.colorBorder} transparent;

    &::-webkit-scrollbar {
      width: 6px;
    }
    &::-webkit-scrollbar-track {
      margin-block: 10px;
      background: transparent;
    }
    &::-webkit-scrollbar-thumb {
      background: ${token.colorBorder};
      border-radius: 999px;
    }
    &::-webkit-scrollbar-thumb:hover {
      background: ${token.colorTextQuaternary};
    }
  `,
  sidebarScrollSpread: css`
    /* 内容与容器高度接近时，把余量均摊到组间距，避免底部出现大块留白 */
    justify-content: space-between;
  `,
  sidebarAllBtn: css`
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    height: 38px;
    padding: 0 10px;
    color: ${token.colorText};
    font-size: 13.5px;
    font-weight: 600;
    text-align: left;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 11px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
    cursor: pointer;
    transition: background 0.16s, border-color 0.16s, color 0.16s;

    &:hover {
      border-color: ${token.colorPrimaryBorder};
      background: ${token.colorBgContainer};
    }
  `,
  filterSection: css`
    flex-shrink: 0;
    padding: 9px;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 12px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
    transition: border-color 0.16s, box-shadow 0.16s;

    & + & {
      margin-top: 12px;
    }
  `,
  filterSectionActive: css`
    border-color: ${token.colorPrimaryBorder};
    box-shadow: 0 0 0 1px ${token.colorPrimaryBorder};
  `,
  sectionToggle: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    height: 32px;
    padding: 0 7px;
    color: ${token.colorText};
    font-size: 12px;
    font-weight: 600;
    background: transparent;
    border: 0;
    border-radius: 8px;
    cursor: pointer;
    transition: color 0.16s, background 0.16s;

    &:hover {
      background: ${token.colorFillQuaternary};
    }

    &:focus-visible {
      outline: 2px solid ${token.colorPrimary};
      outline-offset: 1px;
    }
  `,
  sectionToggleLeft: css`
    display: inline-flex;
    align-items: center;
    gap: 7px;
  `,
  sectionIcon: css`
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    color: ${token.colorTextSecondary};
    font-size: 11px;
    background: ${token.colorFillSecondary};
    border-radius: 6px;
  `,
  sectionIconActive: css`
    color: ${token.colorPrimary};
    background: ${token.colorPrimaryBg};
  `,
  sectionToggleRight: css`
    display: inline-flex;
    align-items: center;
    gap: 6px;
  `,
  sectionCount: css`
    min-width: 18px;
    padding: 0 5px;
    color: ${token.colorTextTertiary};
    font-size: 10.5px;
    font-weight: 500;
    line-height: 16px;
    text-align: center;
    font-variant-numeric: tabular-nums;
    background: ${token.colorFillSecondary};
    border-radius: 999px;
  `,
  sectionArrow: css`
    color: ${token.colorTextQuaternary};
    font-size: 9px;
    transition: transform 0.18s ease, color 0.16s;
  `,
  sectionArrowOpen: css`
    transform: rotate(90deg);
  `,
  filterList: css`
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin-top: 4px;
  `,
  filterRow: css`
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    height: 33px;
    padding: 0 8px;
    color: ${token.colorTextSecondary};
    font-size: 13px;
    text-align: left;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.16s, color 0.16s, border-color 0.16s;

    &:hover {
      color: ${token.colorText};
      background: ${token.colorFillQuaternary};
    }

    &:focus-visible {
      outline: 2px solid ${token.colorPrimary};
      outline-offset: -2px;
    }
  `,
  filterRowActive: css`
    color: ${token.colorPrimary} !important;
    font-weight: 600;
    background: ${token.colorPrimaryBg} !important;
    border-color: ${token.colorPrimaryBorder} !important;
  `,
  filterRowIcon: css`
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 16px;
    font-size: 14px;
  `,
  filterRowText: css`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  filterCount: css`
    flex-shrink: 0;
    color: ${token.colorTextTertiary};
    font-size: 11.5px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  `,
  chipGroup: css`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-top: 4px;
  `,
  filterChip: css`
    display: inline-flex;
    align-items: center;
    gap: 3px;
    height: 28px;
    padding: 0 6px;
    color: ${token.colorTextSecondary};
    font-size: 11.5px;
    background: ${token.colorFillQuaternary};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.16s, border-color 0.16s, color 0.16s;

    &:hover {
      color: ${token.colorText};
      border-color: ${token.colorBorder};
      background: ${token.colorFillTertiary};
    }

    &:focus-visible {
      outline: 2px solid ${token.colorPrimary};
      outline-offset: 1px;
    }
  `,
  filterChipActive: css`
    color: ${token.colorPrimary} !important;
    font-weight: 600;
    background: ${token.colorPrimaryBg} !important;
    border-color: ${token.colorPrimaryBorder} !important;
  `,
  orgAvatar: css`
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    color: ${token.colorTextLightSolid};
    font-size: 9.5px;
    font-weight: 700;
    border-radius: 6px;
  `,
  orgGrid: css`
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin-top: 4px;
  `,
  orgCell: css`
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-width: 0;
    height: 33px;
    padding: 0 8px;
    color: ${token.colorTextSecondary};
    font-size: 13px;
    text-align: left;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.16s, color 0.16s, border-color 0.16s;

    &:hover {
      color: ${token.colorText};
      background: ${token.colorFillQuaternary};
    }

    &:focus-visible {
      outline: 2px solid ${token.colorPrimary};
      outline-offset: -2px;
    }
  `,
  orgActive: css`
    color: ${token.colorPrimary} !important;
    font-weight: 600;
    background: ${token.colorPrimaryBg} !important;
    border-color: ${token.colorPrimaryBorder} !important;
  `,
  orgName: css`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  orgCount: css`
    flex-shrink: 0;
    color: ${token.colorTextTertiary};
    font-size: 11.5px;
    font-variant-numeric: tabular-nums;
  `,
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
  card: css`
    height: 100%;
    overflow: hidden;
    cursor: pointer;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 12px;
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease,
      border-color 0.2s ease;

    &:hover {
      transform: translateY(-3px);
      border-color: ${token.colorPrimaryBorder};
      box-shadow: ${token.boxShadowSecondary};
    }

    &:focus-visible {
      outline: 2px solid ${token.colorPrimary};
      outline-offset: 2px;
    }
  `,
  cardBody: css`
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;
    padding: 12px 14px !important;

    @container (max-width: 235px) {
      padding: 10px 11px !important;
    }

    @container (max-height: 195px) {
      padding: 10px 12px !important;
    }

    @container (max-height: 150px) {
      padding: 8px 10px !important;
    }
  `,
  cardMain: css`
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-height: 0;
  `,
  cardHead: css`
    display: flex;
    flex-shrink: 0;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 6px;

    @container (max-width: 235px) {
      gap: 6px;
      margin-bottom: 4px;
    }

    @container (max-height: 195px) {
      margin-bottom: 4px;
    }

    @container (max-height: 150px) {
      margin-bottom: 2px;
    }
  `,
  modelIcon: css`
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    color: ${token.colorTextLightSolid};
    font-size: 12px;
    font-weight: 700;
    border-radius: 9px;

    @container (max-width: 235px) {
      width: 30px;
      height: 30px;
      font-size: 11px;
      border-radius: 8px;
    }
  `,
  cardTitleWrap: css`
    flex: 1;
    min-width: 0;
  `,
  cardTitle: css`
    margin: 0 0 2px !important;
    overflow: hidden;
    font-size: 14px;
    font-weight: 650;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  cardOrg: css`
    display: flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    overflow: hidden;
    color: ${token.colorTextTertiary};
    font-size: 12px;
  `,
  cardOrgName: css`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  cardDesc: css`
    display: -webkit-box;
    flex-shrink: 0;
    overflow: hidden;
    min-height: 36px;
    margin: 0 0 8px !important;
    color: ${token.colorTextSecondary};
    font-size: 12px;
    line-height: 1.5;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;

    @container (max-height: 195px) {
      margin-bottom: 4px !important;
    }

    @container (max-height: 150px) {
      margin-bottom: 2px !important;
    }
  `,
  tagRow: css`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-top: auto;
    margin-bottom: 8px;

    @container (max-height: 195px) {
      flex-wrap: nowrap;
      margin-bottom: 4px;
      overflow: hidden;

      & > * {
        flex-shrink: 0;
      }
    }

    @container (max-height: 195px) and (max-width: 420px) {
      & > *:nth-child(n + 5) {
        display: none;
      }
    }

    @container (max-height: 195px) and (max-width: 360px) {
      & > *:nth-child(n + 4) {
        display: none;
      }
    }

    @container (max-height: 195px) and (max-width: 235px) {
      & > *:nth-child(n + 3) {
        display: none;
      }
    }

    @container (max-height: 150px) {
      display: none;
    }
  `,
  metaTag: css`
    margin: 0;
    font-size: 11px;
    border-radius: 6px;
  `,
  cardFooter: css`
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding-top: 8px;
    border-top: 1px solid ${token.colorBorderSecondary};

    @container (max-height: 195px) {
      padding-top: 6px;
    }

    @container (max-height: 150px) {
      padding-top: 2px;
    }
  `,
  metrics: css`
    display: flex;
    align-items: center;
    gap: 12px;
    color: ${token.colorTextTertiary};
    font-size: 11px;
  `,
  metric: css`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
  `,
  likeButton: css`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 6px;
    color: ${token.colorTextTertiary};
    font-size: 11px;
    background: transparent;
    border: 0;
    border-radius: 6px;
    cursor: pointer;
    transition: color 0.2s, background 0.2s;

    &:hover {
      color: ${token.colorError};
      background: ${token.colorErrorBg};
    }
  `,
  liked: css`
    color: ${token.colorError} !important;
  `,
  detailSection: css`
    margin-top: 24px;
  `,
  detailLabel: css`
    display: block;
    margin-bottom: 8px;
    color: ${token.colorTextTertiary};
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  `,
  detailDesc: css`
    color: ${token.colorTextSecondary};
    font-size: 14px;
    line-height: 1.8;
  `,
  paginationWrap: css`
    grid-row: 3;
    display: flex;
    justify-content: center;
    padding-top: 8px;
  `,
  paginationBar: css`
    max-width: 100%;
    padding: 6px 12px;
    background: color-mix(in srgb, ${token.colorBgContainer} 88%, transparent);
    -webkit-backdrop-filter: blur(12px);
    backdrop-filter: blur(12px);
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 12px;
    box-shadow: ${token.boxShadowSecondary};

    & .ant-pagination {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      row-gap: 6px;
    }

    @media (max-width: 768px) {
      width: 100%;
      padding: 6px 10px;
    }
  `,
  empty: css`
    grid-row: 2 / span 2;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 64px 0;
  `,
  statusBadge: css`
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: 5px;
    padding: 3px 9px;
    font-size: 11px;
    font-weight: 600;
    line-height: 16px;
    white-space: nowrap;
    border: 1px solid transparent;
    border-radius: 999px;

    @media (max-width: 576px) {
      gap: 3px;
      padding: 2px 7px;
      font-size: 10px;
    }

    @container (max-width: 210px) {
      gap: 3px;
      padding: 2px 7px;
      font-size: 10px;
    }
  `,
  statusSpinning: css`
    display: inline-flex;
    animation: status-spin 1.2s linear infinite;
    @keyframes status-spin {
      to {
        transform: rotate(360deg);
      }
    }
  `,
  statusDetail: css`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    border-radius: 10px;
  `,
  statusDetailText: css`
    color: ${token.colorTextSecondary};
    font-size: 12px;
  `,
}));
