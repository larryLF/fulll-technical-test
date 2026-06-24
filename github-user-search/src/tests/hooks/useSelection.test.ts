import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useSelection } from '../../hooks/useSelection';
import type { UserCardItem } from '../../types/github.type';

describe('useSelection', () => {
  const mockUsers: UserCardItem[] = [
    {
      id: 1,
      login: 'user1',
      avatar_url: 'https://avatars.githubusercontent.com/u/1',
      html_url: 'https://github.com/user1',
      localId: 'user-1',
    },
    {
      id: 2,
      login: 'user2',
      avatar_url: 'https://avatars.githubusercontent.com/u/2',
      html_url: 'https://github.com/user2',
      localId: 'user-2',
    },
  ];

  it('should initialize with empty selection', () => {
    const { result } = renderHook(() => useSelection(mockUsers));

    expect(result.current.selectedCount).toBe(0);
    expect(result.current.isAllSelected).toBe(false);
    expect(result.current.selectedIds.size).toBe(0);
  });

  it('should toggle a single selection', () => {
    const { result } = renderHook(() => useSelection(mockUsers));

    act(() => {
      result.current.toggleSelect('user-1');
    });

    expect(result.current.selectedCount).toBe(1);
    expect(result.current.selectedIds.has('user-1')).toBe(true);
  });

  it('should untoggle a selection', () => {
    const { result } = renderHook(() => useSelection(mockUsers));

    act(() => {
      result.current.toggleSelect('user-1');
      result.current.toggleSelect('user-1');
    });

    expect(result.current.selectedCount).toBe(0);
    expect(result.current.selectedIds.has('user-1')).toBe(false);
  });

  it('should select all users', () => {
    const { result } = renderHook(() => useSelection(mockUsers));

    act(() => {
      result.current.selectAll(true);
    });

    expect(result.current.selectedCount).toBe(mockUsers.length);
    expect(result.current.isAllSelected).toBe(true);
  });

  it('should deselect all users', () => {
    const { result } = renderHook(() => useSelection(mockUsers));

    act(() => {
      result.current.selectAll(true);
      result.current.selectAll(false);
    });

    expect(result.current.selectedCount).toBe(0);
    expect(result.current.isAllSelected).toBe(false);
  });

  it('should reset selection', () => {
    const { result } = renderHook(() => useSelection(mockUsers));

    act(() => {
      result.current.selectAll(true);
      result.current.reset();
    });

    expect(result.current.selectedCount).toBe(0);
    expect(result.current.selectedIds.size).toBe(0);
  });

  it('should correctly track selection state via selectedIds', () => {
    const { result } = renderHook(() => useSelection(mockUsers));

    act(() => {
      result.current.toggleSelect('user-1');
    });

    expect(result.current.selectedIds.has('user-1')).toBe(true);
    expect(result.current.selectedIds.has('user-2')).toBe(false);
  });

  it('should recognize when all users are selected', () => {
    const { result } = renderHook(() => useSelection(mockUsers));

    act(() => {
      result.current.toggleSelect('user-1');
      result.current.toggleSelect('user-2');
    });

    expect(result.current.isAllSelected).toBe(true);
  });
});
