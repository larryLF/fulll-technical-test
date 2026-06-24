import { memo } from 'react';
import styles from './Header.module.css';

type HeaderProps = {
  isEditMode: boolean;
  onToggleEditMode: (value: boolean) => void;
};

export const Header = memo(function Header({ isEditMode, onToggleEditMode }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.spacer} />
      <h1 className={styles.title}>GitHub User Search</h1>
      <div className={styles.controls}>
        <label className={styles.editLabel}>
          <input
            type="checkbox"
            checked={isEditMode}
            onChange={(e) => onToggleEditMode(e.target.checked)}
            className={styles.editCheckbox}
          />
          Edit mode
        </label>
      </div>
    </header>
  );
});
