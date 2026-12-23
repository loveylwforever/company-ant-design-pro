export type Locale = 'zh' | 'en';

export type SortMode = 'downloads' | 'likes' | 'updated' | 'name';
export type SortOrder = 'asc' | 'desc';

export type FilterType =
  | 'home'
  | 'task'
  | 'library'
  | 'language'
  | 'license'
  | 'org';

export interface ActiveFilter {
  type: FilterType;
  value: string;
}

export type Translate = (
  id: string,
  defaultMessage: string,
  values?: Record<string, string | number>,
) => string;
