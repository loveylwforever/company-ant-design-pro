import { useIntl, useRequest } from '@umijs/max';
import { useMemo } from 'react';
import {
  queryDeliverables,
  queryEnums,
  queryProduct,
  queryProject,
  queryTemplates,
} from './service';
import type {
  Deliverable,
  DeliverableQuery,
  DeliverableTemplate,
  EnumItem,
  EnumType,
  ProductDetail,
  ProjectDetail,
} from './types';
import { dictLabel, isEn } from './utils';

/** 字典是全局低频数据，各页面共用一次请求即可拿到 label / color / semantic */
export const useEnums = () => {
  const intl = useIntl();
  const { data, loading, refresh } = useRequest(queryEnums, {
    formatResult: (res) => res,
  });
  const types = useMemo<EnumType[]>(
    () => (data as EnumType[] | undefined) ?? [],
    [data],
  );

  const map = useMemo(
    () => Object.fromEntries(types.map((it) => [it.code, it])),
    [types],
  );

  const itemsOf = (code: string) =>
    [...(map[code]?.items ?? [])]
      .filter((it) => it.enabled)
      .sort((a, b) => a.order - b.order);

  const itemOf = (code: string, key?: string): EnumItem | undefined =>
    map[code]?.items.find((it) => it.key === key);

  const labelOf = (code: string, key?: string) =>
    dictLabel(itemOf(code, key), intl.locale);

  const optionsOf = (code: string) =>
    itemsOf(code).map((it) => ({
      label: isEn(intl.locale) ? it.labelEn || it.label : it.label,
      value: it.key,
    }));

  return { types, loading, refresh, itemsOf, itemOf, labelOf, optionsOf };
};

export const useProject = (id?: string) => {
  const { data, loading, refresh } = useRequest(() => queryProject(id), {
    refreshDeps: [id],
    formatResult: (res) => res,
  });
  const result = data as { data?: ProjectDetail; error?: string } | undefined;
  return {
    project: result?.data,
    loading,
    error: result?.error ? new Error(result.error) : undefined,
    refresh,
  };
};

export const useProduct = (id?: string) => {
  const { data, loading, refresh } = useRequest(() => queryProduct(id), {
    refreshDeps: [id],
    formatResult: (res) => res,
  });
  const result = data as { data?: ProductDetail; error?: string } | undefined;
  return {
    product: result?.data,
    loading,
    error: result?.error ? new Error(result.error) : undefined,
    refresh,
  };
};

export const useDeliverables = (params?: DeliverableQuery) => {
  const { data, loading, refresh } = useRequest(
    () => queryDeliverables(params),
    {
      refreshDeps: [
        params?.bizType,
        params?.bizId,
        params?.keyword,
        params?.statusKey,
        params?.projectId,
      ],
      formatResult: (res) => res,
    },
  );
  return {
    deliverables: (data as Deliverable[] | undefined) ?? [],
    loading,
    refresh,
  };
};

export const useTemplates = () => {
  const { data, loading, refresh } = useRequest(queryTemplates, {
    formatResult: (res) => res,
  });
  return {
    templates: (data as DeliverableTemplate[] | undefined) ?? [],
    loading,
    refresh,
  };
};
