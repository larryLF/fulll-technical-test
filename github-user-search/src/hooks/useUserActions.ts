import { useState, useEffect, useCallback } from 'react';
import type { UserCardItem } from '../types/github.type';

/**
 * Manages local mutations applied to fetched users.
 *
 * @param fetchedUsers Raw user list returned by the search hook.
 * @returns The users to display and the duplicate/delete actions.
 */
export function useUserActions(fetchedUsers: UserCardItem[]) {
  const [users, setUsers] = useState<UserCardItem[]>(fetchedUsers);

  useEffect(() => {
    setUsers(fetchedUsers);
  }, [fetchedUsers]);

  const duplicateUsers = (users: UserCardItem[], selectedIds: Set<string>): UserCardItem[] => {
    const duplicated: UserCardItem[] = users
      .filter((user) => selectedIds.has(user.localId))
      .map((user) => ({
        ...user,
        localId: `${user.localId}-${crypto.randomUUID()}`, // Generate a new unique id for the duplicated user
        duplicated: true,
        isSelected: false,
      }));

    return [...users, ...duplicated];
  }

  const deleteUsers = (users: UserCardItem[], selectedIds: Set<string>): UserCardItem[] => (
    users.filter((user) => !selectedIds.has(user.localId))
  );

  const duplicate = useCallback((selectedIds: Set<string>) => {
    setUsers((prev) => duplicateUsers(prev, selectedIds));
  }, []);

  const deleteSelected = useCallback((selectedIds: Set<string>) => {
    setUsers((prev) => deleteUsers(prev, selectedIds));
  }, []);

  return { users, duplicate, deleteSelected };
}
