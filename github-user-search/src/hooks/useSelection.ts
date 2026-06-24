import { useState, useCallback } from 'react';
import type { UserCardItem } from '../types/github.type';

type UseSelectionReturn = {
  selectedIds: Set<string>;
  selectedCount: number;
  isAllSelected: boolean;
  toggleSelect: (localId: string) => void;
  selectAll: (isSelected: boolean) => void;
  reset: () => void;
};

/**
 * Manages local selection state for the displayed users.
 *
 * @param users Users currently rendered in the UI.
 * @returns The current selection state and related actions.
 */
export function useSelection(users: UserCardItem[]): UseSelectionReturn {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const selectedCount = selectedIds.size;
  const isAllSelected = users.length > 0 && selectedCount === users.length;

  const toggleSelect = useCallback((localId: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(localId)) {
        next.delete(localId);
      } else {
        next.add(localId);
      }
      return next;
    });
  }, []);

  const selectAll = useCallback((isSelected: boolean) => {
    setSelectedIds(isSelected ? new Set(users.map((u) => u.localId)) : new Set());
  }, [users]);

  const reset = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  return { selectedIds, selectedCount, isAllSelected, toggleSelect, selectAll, reset };
}
