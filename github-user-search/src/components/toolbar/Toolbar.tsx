import { memo } from 'react';
import styles from './Toolbar.module.css';

type ToolbarProps = {
  selectedCount: number;
  totalCount: number;
  isAllSelected: boolean;
  onSelectAll: (isSelected: boolean) => void;
  onDuplicate: () => void;
  onDelete: () => void;
};

export const Toolbar = memo(function Toolbar({
  selectedCount,
  totalCount,
  isAllSelected,
  onSelectAll,
  onDuplicate,
  onDelete,
}: ToolbarProps) {
  const hasSelection = selectedCount > 0;
  const isIndeterminate = selectedCount > 0 && selectedCount < totalCount;

  return (
    <div className={styles.toolbar}>
      <div className={styles.selection}>
        <input
          type="checkbox"
          ref={(checkbox) => {
            if (checkbox) {
              checkbox.indeterminate = isIndeterminate;
            }
          }}
          checked={isAllSelected}
          onChange={(e) => onSelectAll(e.target.checked)}
          className={styles.checkbox}
          disabled={totalCount === 0}
          title={totalCount === 0 ? 'No items to select' : isIndeterminate ? 'Some items selected' : ''}
        />
        <strong className={styles.count}>
          {selectedCount} {selectedCount === 1 ? 'item' : 'items'} selected
        </strong>
      </div>

      {hasSelection && (
        <div className={styles.actions}>
          <button
            className={`${styles.button} ${styles.duplicate}`}
            onClick={onDuplicate}
            title="Duplicate selected items"
          >
            Duplicate
          </button>
          <button
            className={`${styles.button} ${styles.delete}`}
            onClick={onDelete}
            title="Delete selected items"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
});
