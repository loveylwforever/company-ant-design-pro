import { useRequest } from '@umijs/max';
import { useEffect } from 'react';
import { queryOpportunity } from './service';

/** 详情页取数：id 缺省时返回最新一条，页面不用重复写 useRequest */
export const useOpportunity = (id?: string) => {
  const { data, loading, error } = useRequest(() => queryOpportunity(id), {
    formatResult: (res) => res,
  });
  return { opportunity: data?.data, loading, error };
};

/** 表单未保存离开时给出浏览器级提醒（刷新、关闭标签页） */
export const useBeforeUnload = (enabled: boolean) => {
  useEffect(() => {
    if (!enabled) return;
    const handler = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [enabled]);
};
