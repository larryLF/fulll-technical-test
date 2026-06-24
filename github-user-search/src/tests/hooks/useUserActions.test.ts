import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useUserActions } from '../../hooks/useUserActions';
import type { UserCardItem } from '../../types/github.type';

describe('useUserActions', () => {
  const mockUsers: UserCardItem[] = [
    {
      id: 1,
      login: 'user1',
      avatar_url: 'https://avatars.githubusercontent.com/u/1',
      html_url: 'https://github.com/user1',
      localId: 'user-1',
      isSelected: true,
    },
    {
      id: 2,
      login: 'user2',
      avatar_url: 'https://avatars.githubusercontent.com/u/2',
      html_url: 'https://github.com/user2',
      localId: 'user-2',
      isSelected: false,
    },
  ];

  it('should initialise with fetchedUsers', () => {
    const { result } = renderHook(() => useUserActions(mockUsers));

    expect(result.current.users).toEqual(mockUsers);
  });

  it('should sync users when fetchedUsers changes', () => {
    const newUsers: UserCardItem[] = [
      { ...mockUsers[0], login: 'updated' },
    ];
    const { result, rerender } = renderHook(({ users }) => useUserActions(users), {
      initialProps: { users: mockUsers },
    });

    rerender({ users: newUsers });

    expect(result.current.users).toEqual(newUsers);
  });

  it('should duplicate selected users', () => {
    const { result } = renderHook(() => useUserActions(mockUsers));
    const selectedIds = new Set(['user-1']);

    act(() => { result.current.duplicate(selectedIds); });

    expect(result.current.users.length).toBe(3);
    const duplicated = result.current.users.filter((u) => u.duplicated);
    expect(duplicated.length).toBe(1);
    expect(duplicated[0].login).toBe('user1');
  });

  it('should mark duplicated users with duplicated flag', () => {
    const { result } = renderHook(() => useUserActions(mockUsers));

    act(() => { result.current.duplicate(new Set(['user-1'])); });

    const duplicate = result.current.users.find((u) => u.duplicated);
    expect(duplicate?.duplicated).toBe(true);
    expect(duplicate?.isSelected).toBe(false);
  });

  it('should generate unique localIds for each duplicate call', () => {
    const { result: r1 } = renderHook(() => useUserActions(mockUsers));
    const { result: r2 } = renderHook(() => useUserActions(mockUsers));

    act(() => { r1.current.duplicate(new Set(['user-1'])); });
    act(() => { r2.current.duplicate(new Set(['user-1'])); });

    const dup1 = r1.current.users.find((u) => u.duplicated)!;
    const dup2 = r2.current.users.find((u) => u.duplicated)!;
    expect(dup1.localId).not.toBe(dup2.localId);
  });

  it('should delete selected users', () => {
    const { result } = renderHook(() => useUserActions(mockUsers));

    act(() => { result.current.deleteSelected(new Set(['user-1'])); });

    expect(result.current.users.length).toBe(1);
    expect(result.current.users[0].id).toBe(2);
  });

  it('should not delete unselected users', () => {
    const { result } = renderHook(() => useUserActions(mockUsers));

    act(() => { result.current.deleteSelected(new Set(['user-99'])); });

    expect(result.current.users.length).toBe(mockUsers.length);
  });

  it('should delete multiple users at once', () => {
    const { result } = renderHook(() => useUserActions(mockUsers));

    act(() => { result.current.deleteSelected(new Set(['user-1', 'user-2'])); });

    expect(result.current.users.length).toBe(0);
  });
});
