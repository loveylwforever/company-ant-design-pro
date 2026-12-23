import { RightOutlined } from '@ant-design/icons';
import React from 'react';
import { useStyles } from '../style';

interface FilterSectionProps {
  sectionKey: string;
  title: string;
  icon: React.ReactNode;
  count: number;
  open: boolean;
  onToggle: (key: string) => void;
  children: React.ReactNode;
}

const FilterSection: React.FC<FilterSectionProps> = ({
  sectionKey,
  title,
  icon,
  count,
  open,
  onToggle,
  children,
}) => {
  const { styles } = useStyles();

  return (
    <section className={styles.filterSection} data-section={sectionKey}>
      <button
        type="button"
        className={styles.sectionToggle}
        aria-expanded={open}
        onClick={() => onToggle(sectionKey)}
      >
        <span className={styles.sectionToggleLeft}>
          {icon}
          <span>{title}</span>
        </span>
        <span className={styles.sectionToggleRight}>
          <span>{count}</span>
          <RightOutlined
            className={`${styles.sectionArrow} ${open ? styles.sectionArrowOpen : ''}`}
          />
        </span>
      </button>
      {open && children}
    </section>
  );
};

export default FilterSection;
