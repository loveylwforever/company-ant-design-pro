import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, renderHook } from 'vitest-browser-react';
import { MODELS } from './data';
import { useModelFilters } from './useModelFilters';

const setup = () => renderHook(() => useModelFilters());

afterEach(async () => {
  await cleanup();
});

describe('useModelFilters', () => {
  it('defaults to all models sorted by downloads desc, 12 per page', async () => {
    const { result } = await setup();
    const { filtered, pageModels, pageSize, current, sort, sortOrder } =
      result.current;

    expect(sort).toBe('downloads');
    expect(sortOrder).toBe('desc');
    expect(pageSize).toBe(12);
    expect(current).toBe(1);
    expect(filtered).toHaveLength(MODELS.length);
    expect(pageModels).toHaveLength(Math.min(12, MODELS.length));

    const downloads = filtered.map((m) => m.downloads);
    expect(downloads).toEqual([...downloads].sort((a, b) => b - a));
  });

  it('filters by task', async () => {
    const { result, act } = await setup();
    await act(() => result.current.setActive({ type: 'task', value: 'code' }));

    const { filtered, current } = result.current;
    expect(filtered.length).toBeGreaterThan(0);
    expect(filtered.every((m) => m.task === 'code')).toBe(true);
    expect(filtered.map((m) => m.id)).toEqual(['deepseek-v3', 'codellama-34b']);
    expect(current).toBe(1);
  });

  it('filters by framework, language, license and org', async () => {
    const { result, act } = await setup();

    await act(() =>
      result.current.setActive({ type: 'library', value: 'ONNX' }),
    );
    expect(result.current.filtered.map((m) => m.id).sort()).toEqual([
      'phi-4-mini',
      'yolov11',
    ]);

    await act(() =>
      result.current.setActive({ type: 'language', value: 'zh' }),
    );
    expect(result.current.filtered.every((m) => m.language === 'zh')).toBe(
      true,
    );

    await act(() =>
      result.current.setActive({ type: 'license', value: 'mit' }),
    );
    expect(result.current.filtered.every((m) => m.license === 'mit')).toBe(
      true,
    );

    await act(() => result.current.setActive({ type: 'org', value: 'qwen' }));
    expect(result.current.filtered.every((m) => m.orgId === 'qwen')).toBe(true);
  });

  it('searches by name, org and bilingual descriptions (case-insensitive)', async () => {
    const { result, act } = await setup();

    await act(() => result.current.setQuery('  QWEN '));
    expect(result.current.filtered.length).toBeGreaterThan(0);
    expect(
      result.current.filtered.every(
        (m) =>
          m.name.toLowerCase().includes('qwen') ||
          m.orgId === 'qwen' ||
          m.description.en.toLowerCase().includes('qwen') ||
          m.description.zh.toLowerCase().includes('qwen'),
      ),
    ).toBe(true);

    // English-only keyword should still hit models whose Chinese description has no such term
    await act(() => result.current.setQuery('vision-language'));
    expect(result.current.filtered.map((m) => m.id).sort()).toEqual([
      'internvl2-8b',
      'qwen2-vl-7b',
    ]);

    await act(() => result.current.setQuery('zzzz-no-such-model'));
    expect(result.current.filtered).toHaveLength(0);
    expect(result.current.pageModels).toHaveLength(0);
    expect(result.current.current).toBe(1);
  });

  it('sorts by likes, updated and name in both directions', async () => {
    const { result, act } = await setup();

    await act(() => {
      result.current.setSort('likes');
      result.current.setSortOrder('asc');
    });
    const likes = result.current.filtered.map((m) => m.likes);
    expect(likes).toEqual([...likes].sort((a, b) => a - b));

    await act(() => result.current.setSortOrder('desc'));
    const likesDesc = result.current.filtered.map((m) => m.likes);
    expect(likesDesc).toEqual([...likesDesc].sort((a, b) => b - a));

    await act(() => {
      result.current.setSort('updated');
      result.current.setSortOrder('desc');
    });
    const updated = result.current.filtered.map((m) => m.updatedAt);
    expect(updated).toEqual([...updated].sort((a, b) => b.localeCompare(a)));

    await act(() => {
      result.current.setSort('name');
      result.current.setSortOrder('asc');
    });
    const names = result.current.filtered.map((m) => m.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  it('paginates and clamps the current page after filtering', async () => {
    const { result, act } = await setup();

    await act(() => result.current.setCurrent(2));
    expect(result.current.current).toBe(2);
    expect(result.current.pageModels).toHaveLength(
      Math.max(0, MODELS.length - 12),
    );
    expect(result.current.pageModels[0]?.id).toBe(
      result.current.filtered[12]?.id,
    );

    await act(() => result.current.setActive({ type: 'task', value: 'code' }));
    expect(result.current.current).toBe(1);
    expect(result.current.pageModels).toHaveLength(2);

    await act(() => result.current.resetFilters());
    await act(() => result.current.setPageSize(24));
    expect(result.current.pageModels).toHaveLength(MODELS.length);
  });

  it('resetFilters clears query and active filter but keeps sort settings', async () => {
    const { result, act } = await setup();

    await act(() => {
      result.current.setQuery('qwen');
      result.current.setActive({ type: 'task', value: 'code' });
      result.current.setSort('likes');
      result.current.setSortOrder('asc');
      result.current.setCurrent(2);
    });

    await act(() => result.current.resetFilters());

    expect(result.current.query).toBe('');
    expect(result.current.active).toEqual({ type: 'home', value: 'home' });
    expect(result.current.current).toBe(1);
    expect(result.current.filtered).toHaveLength(MODELS.length);
    expect(result.current.sort).toBe('likes');
    expect(result.current.sortOrder).toBe('asc');
  });
});
