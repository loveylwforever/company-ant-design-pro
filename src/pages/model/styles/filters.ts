import type { CreateStylesUtils } from 'antd-style';

/** 筛选分组卡片、筛选项与组织列表 */
export const filtersStyles = ({ token, css }: CreateStylesUtils) => ({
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
});
