import { RightOutlined } from '@ant-design/icons';
import clsx from 'clsx';
import React from 'react';
import { useStyles } from '../style';

interface FilterSectionProps {
  sectionKey: string;
  title: string;
  icon: React.ReactNode;
  count: number;
  open: boolean;
  highlight?: boolean;
  onToggle: (key: string) => void;
  children: React.ReactNode;
}

const FilterSection: React.FC<FilterSectionProps> = ({
  sectionKey,
  title,
  icon,
  count,
  open,
  highlight = false,
  onToggle,
  children,
}) => {
  const { styles } = useStyles();

  return (
    <section
      className={clsx(
        styles.filterSection,
        highlight && styles.filterSectionActive,
      )}
      data-section={sectionKey}
    >
      <button
        type="button"
        className={styles.sectionToggle}
        aria-expanded={open}
        onClick={() => onToggle(sectionKey)}
      >
        <span className={styles.sectionToggleLeft}>
          <span
            className={clsx(
              styles.sectionIcon,
              highlight && styles.sectionIconActive,
            )}
            aria-hidden
          >
            {icon}
          </span>
          <span>{title}</span>
        </span>
        <span className={styles.sectionToggleRight}>
          <span className={styles.sectionCount}>{count}</span>
          <RightOutlined
            className={clsx(
              styles.sectionArrow,
              open && styles.sectionArrowOpen,
            )}
          />
        </span>
      </button>
      {open && children}
    </section>
  );
};

export default FilterSection;
