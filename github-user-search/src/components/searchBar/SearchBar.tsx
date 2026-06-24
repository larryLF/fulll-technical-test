import styles from './SearchBar.module.css';

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  isLoading: boolean;
};

export function SearchBar({ value, onChange, isLoading }: SearchBarProps) {
  return (
    <div className={styles.searchContainer}>
      <input
        type="text"
        className={styles.searchInput}
        placeholder="Search GitHub users..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={isLoading}
      />
      {isLoading && <span className={styles.loader}>Loading...</span>}
    </div>
  );
}
