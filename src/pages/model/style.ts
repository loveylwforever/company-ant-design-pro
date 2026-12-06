import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ token, css }) => ({
  pageContainer: css`
    flex: 1;
    display: flex;
    flex-direction: column;

    & .ant-pro-grid-content,
    & .ant-pro-grid-content-children {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    & .ant-pro-page-container-warp-page-header.ant-pro-page-container-warp-page-header {
      padding-block: 6px 8px;
      padding-inline: 16px;

      & .ant-page-header-breadcrumb {
        padding-block-start: 0;
      }

      @media (max-width: 768px) {
        padding-inline: 12px;
      }
    }

    &.ant-pro-page-container .ant-pro-page-container-children-container {
      flex: 1;
      display: flex;
      flex-direction: column;
      padding-inline: 16px;
      padding-block-end: 12px;

      @media (max-width: 768px) {
        padding-inline: 12px;
      }
    }

    &.ant-pro-page-container
      .ant-pro-page-container-children-container.ant-pro-page-container-children-container-no-header {
      padding-block-start: 12px;
    }
  `,
  layout: css`
    flex: 1;
    display: flex;
    gap: 16px;
    align-items: stretch;

    @media (max-width: 992px) {
      flex-direction: column;
      gap: 12px;
    }
  `,
  sidebar: css`
    position: sticky;
    top: 68px;
    align-self: flex-start;
    flex: 0 0 236px;
    width: 236px;
    height: auto;
    max-height: min(620px, calc(100vh - 140px));
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 12px;

    @media (max-width: 992px) {
      position: static;
      align-self: stretch;
      width: 100%;
      flex: none;
      max-height: 360px;
    }
  `,
  sidebarHeader: css`
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 10px 10px 8px;
    border-bottom: 1px solid ${token.colorBorderSecondary};
  `,
  sidebarScroll: css`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 8px 10px 10px;

    scrollbar-width: thin;
    scrollbar-color: ${token.colorBorder} transparent;

    &::-webkit-scrollbar {
      width: 5px;
    }
    &::-webkit-scrollbar-track {
      margin-block: 8px;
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
  sidebarAllBtn: css`
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    height: 30px;
    padding: 0 9px;
    color: ${token.colorText};
    font-size: 13px;
    font-weight: 500;
    text-align: left;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.16s, border-color 0.16s, color 0.16s;

    &:hover {
      background: ${token.colorFillTertiary};
    }
  `,
  filterSection: css`
    & + & {
      margin-top: 8px;
      padding-top: 8px;
      border-top: 1px dashed ${token.colorBorderSecondary};
    }
  `,
  sectionToggle: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 3px 4px;
    margin-bottom: 4px;
    color: ${token.colorTextTertiary};
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    background: transparent;
    border: 0;
    border-radius: 6px;
    cursor: pointer;
    transition: color 0.16s, background 0.16s;

    &:hover {
      color: ${token.colorTextSecondary};
      background: ${token.colorFillQuaternary};
    }
  `,
  sectionToggleLeft: css`
    display: inline-flex;
    align-items: center;
    gap: 6px;
  `,
  sectionToggleRight: css`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-variant-numeric: tabular-nums;
  `,
  sectionArrow: css`
    font-size: 9px;
    transition: transform 0.18s ease;
  `,
  sectionArrowOpen: css`
    transform: rotate(90deg);
  `,
  filterList: css`
    display: flex;
    flex-direction: column;
    gap: 2px;
  `,
  filterRow: css`
    display: flex;
    align-items: center;
    gap: 7px;
    width: 100%;
    height: 27px;
    padding: 0 8px;
    color: ${token.colorTextSecondary};
    font-size: 12.5px;
    text-align: left;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 7px;
    cursor: pointer;
    transition: background 0.16s, color 0.16s, border-color 0.16s;

    &:hover {
      color: ${token.colorText};
      background: ${token.colorFillTertiary};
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
    width: 14px;
    font-size: 13px;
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
    font-size: 11px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  `,
  chipGroup: css`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  `,
  filterChip: css`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 24px;
    padding: 0 7px;
    color: ${token.colorTextSecondary};
    font-size: 11px;
    background: ${token.colorFillQuaternary};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 999px;
    cursor: pointer;
    transition: background 0.16s, border-color 0.16s, color 0.16s;

    &:hover {
      color: ${token.colorText};
      border-color: ${token.colorBorder};
      background: ${token.colorFillTertiary};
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
    width: 16px;
    height: 16px;
    color: ${token.colorTextLightSolid};
    font-size: 8.5px;
    font-weight: 700;
    border-radius: 4px;
  `,
  orgGrid: css`
    display: flex;
    flex-direction: column;
    gap: 2px;
  `,
  orgCell: css`
    display: flex;
    align-items: center;
    gap: 7px;
    width: 100%;
    min-width: 0;
    height: 27px;
    padding: 0 8px;
    color: ${token.colorTextSecondary};
    text-align: left;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 7px;
    cursor: pointer;
    transition: background 0.16s, color 0.16s, border-color 0.16s;

    &:hover {
      color: ${token.colorText};
      background: ${token.colorFillTertiary};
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
    font-size: 11px;
    font-variant-numeric: tabular-nums;
  `,
  content: css`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
  `,
  cardGrid: css`
    flex: none;
  `,
  toolbar: css`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 10px;
    padding: 8px 14px;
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
  `,
  cardBody: css`
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 14px 16px !important;
  `,
  cardHead: css`
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin-bottom: 8px;
  `,
  modelIcon: css`
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    color: ${token.colorTextLightSolid};
    font-size: 13px;
    font-weight: 700;
    border-radius: 10px;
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
    color: ${token.colorTextTertiary};
    font-size: 12px;
  `,
  cardDesc: css`
    display: -webkit-box;
    overflow: hidden;
    min-height: 36px;
    margin-bottom: 10px;
    color: ${token.colorTextSecondary};
    font-size: 12px;
    line-height: 1.55;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  `,
  tagRow: css`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-bottom: 10px;
  `,
  metaTag: css`
    margin: 0;
    font-size: 11px;
    border-radius: 6px;
  `,
  cardFooter: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: auto;
    padding-top: 10px;
    border-top: 1px solid ${token.colorBorderSecondary};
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
    position: sticky;
    bottom: 12px;
    z-index: 10;
    display: flex;
    justify-content: center;
    margin-top: auto;
    padding-top: 14px;
    pointer-events: none;
  `,
  paginationBar: css`
    pointer-events: auto;
    max-width: 100%;
    padding: 8px 14px;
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
      row-gap: 8px;
    }

    @media (max-width: 768px) {
      width: 100%;
      padding: 8px 12px;
    }
  `,
  empty: css`
    flex: 1;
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
