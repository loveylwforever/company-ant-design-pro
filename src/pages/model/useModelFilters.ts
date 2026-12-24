import { useEffect, useMemo, useState } from 'react';
import { buildFilterCounts } from './constants';
import type { ModelItem } from './data';
import { getOrg } from './data';
import type { ActiveFilter, SortMode, SortOrder } from './types';

const matchesFilter = (model: ModelItem, filter: ActiveFilter): boolean => {
  switch (filter.type) {
    case 'home':
      return true;
    case 'task':
      return model.task === filter.value;
    case 'library':
      return model.framework === filter.value;
    case 'language':
      return model.language === filter.value;
    case 'license':
      return model.license === filter.value;
    case 'org':
      return model.orgId === filter.value;
  }

  return true;
};

export function useModelFilters(models: ModelItem[], initialPageSize = 12) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<ActiveFilter>({
    type: 'home',
    value: 'home',
  });
  const [sort, setSort] = useState<SortMode>('downloads');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  useEffect(() => {
    setCurrent(1);
  }, [query, active, sort, sortOrder]);

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    const list = models.filter((model) => {
      if (!matchesFilter(model, active)) return false;

      return (
        !keyword ||
        `${model.name} ${getOrg(model.orgId)?.name ?? ''} ${model.description.zh} ${model.description.en} ${model.framework}`
          .toLowerCase()
          .includes(keyword)
      );
    });

    const factor = sortOrder === 'desc' ? -1 : 1;
    return [...list].sort((a, b) => {
      let result = 0;
      switch (sort) {
        case 'likes':
          result = a.likes - b.likes;
          break;
        case 'updated':
          result = a.updatedAt.localeCompare(b.updatedAt);
          break;
        case 'name':
          result = a.name.localeCompare(b.name);
          break;
        default:
          result = a.downloads - b.downloads;
          break;
      }
      return result * factor;
    });
  }, [models, query, active, sort, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safeCurrent = Math.min(current, totalPages);

  const pageModels = useMemo(
    () => filtered.slice((safeCurrent - 1) * pageSize, safeCurrent * pageSize),
    [filtered, safeCurrent, pageSize],
  );

  const counts = useMemo(() => buildFilterCounts(models), [models]);

  const resetFilters = () => {
    setQuery('');
    setActive({ type: 'home', value: 'home' });
    setCurrent(1);
  };

  return {
    query,
    setQuery,
    active,
    setActive,
    sort,
    setSort,
    sortOrder,
    setSortOrder,
    current: safeCurrent,
    setCurrent,
    pageSize,
    setPageSize,
    filtered,
    pageModels,
    counts,
    resetFilters,
  };
}
