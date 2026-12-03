import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ token, css }) => ({
  layout: css`
    display: flex;
    gap: 20px;
    align-items: flex-start;
    margin: -16px 0 -32px;

    @media (max-width: 992px) {
      flex-direction: column;
      margin: 0;
    }
  `,
  sidebar: css`
    position: sticky;
    top: 72px;
    flex: 0 0 244px;
    width: 244px;
    height: calc(100vh - 88px);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 14px;

    @media (max-width: 992px) {
      position: static;
      width: 100%;
      flex: none;
      height: auto;
      max-height: 420px;
    }
  `,
  sidebarScroll: css`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 16px 12px;

    scrollbar-width: thin;
    scrollbar-color: ${token.colorBorder} transparent;

    &::-webkit-scrollbar {
      width: 6px;
    }
    &::-webkit-scrollbar-track {
      margin-block: 14px;
      background: transparent;
    }
    &::-webkit-scrollbar-thumb {
      background: ${token.colorBorder};
      border: 1px solid ${token.colorBgContainer};
      border-radius: 999px;
      background-clip: padding-box;
    }
    &::-webkit-scrollbar-thumb:hover {
      background: ${token.colorTextQuaternary};
      border: 1px solid ${token.colorBgContainer};
      border-radius: 999px;
      background-clip: padding-box;
    }
  `,
  sidebarSearch: css`
    margin-bottom: 12px;
  `,
  sidebarSection: css`
    margin-bottom: 8px;
  `,
  sidebarTitle: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 10px;
    color: ${token.colorTextTertiary};
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  `,
  menu: css`
    background: transparent !important;
    border-inline-end: 0 !important;

    & .ant-menu-item,
    & .ant-menu-submenu-title {
      min-height: 36px;
      margin-block: 2px;
      margin-inline: 0;
      border-radius: 8px;
      font-size: 13px;
      line-height: 36px;
    }

    & .ant-menu-item-selected {
      color: ${token.colorPrimary} !important;
      font-weight: 600;
      background: ${token.colorPrimaryBg} !important;
    }

    & .ant-menu-submenu-title {
      color: ${token.colorTextSecondary};
    }

    & .ant-menu-item .anticon,
    & .ant-menu-submenu-title .anticon {
      font-size: 14px;
    }
  `,
  menuItemLabel: css`
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
    min-width: 0;
  `,
  menuItemIcon: css`
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 14px;
    color: inherit;
    font-size: 13px;
  `,
  menuItemText: css`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  orgList: css`
    display: flex;
    flex-direction: column;
    gap: 2px;
  `,
  orgItem: css`
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 7px 10px;
    overflow: hidden;
    text-align: left;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 9px;
    cursor: pointer;
    transition: background 0.18s, border-color 0.18s;

    &:hover {
      background: ${token.colorFillTertiary};
    }
  `,
  orgActive: css`
    background: ${token.colorPrimaryBg} !important;
    border-color: ${token.colorPrimaryBorder} !important;
  `,
  orgAvatar: css`
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    color: ${token.colorTextLightSolid};
    font-size: 10px;
    font-weight: 700;
    border-radius: 8px;
  `,
  orgInfo: css`
    flex: 1;
    min-width: 0;
  `,
  orgName: css`
    display: block;
    overflow: hidden;
    color: ${token.colorText};
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  orgCount: css`
    flex-shrink: 0;
    min-width: 18px;
    color: ${token.colorTextTertiary};
    font-size: 11px;
    text-align: right;
    font-variant-numeric: tabular-nums;
  `,
  content: css`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: calc(100vh - 88px);
    padding-bottom: 120px;
  `,
  toolbar: css`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
    padding: 10px 16px;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 14px;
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
    border-radius: 14px;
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
    padding: 18px !important;
  `,
  cardHead: css`
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin-bottom: 10px;
  `,
  modelIcon: css`
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    color: ${token.colorTextLightSolid};
    font-size: 14px;
    font-weight: 700;
    border-radius: 11px;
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
    min-height: 38px;
    margin-bottom: 12px;
    color: ${token.colorTextSecondary};
    font-size: 12px;
    line-height: 1.6;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  `,
  tagRow: css`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 14px;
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
    padding-top: 12px;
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
  pagination: css`
    position: fixed;
    z-index: 5;
    bottom: var(--pagination-bottom, 47px);
    left: var(--pagination-left, 50%);
    transform: translateX(-50%);
    display: flex;
    justify-content: center;
  `,
  empty: css`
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
