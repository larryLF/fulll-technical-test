
import { useState, useCallback } from 'react';
import styles from './App.module.css';
import { useGithubUsers } from './hooks/useGithubUsers';
import { useDebounce } from './hooks/useDebounce';
import { useSelection } from './hooks/useSelection';
import { useUserActions } from './hooks/useUserActions';
import { Header } from './components/header/Header';
import { SearchBar } from './components/searchBar/SearchBar';
import { Toolbar } from './components/toolbar/Toolbar';
import { UserCard } from './components/userCard/UserCard';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  const debouncedQuery = useDebounce(searchQuery, 300);
  const { users: fetchedUsers, isLoading, error } = useGithubUsers(debouncedQuery);
  const { users, duplicate, deleteSelected } = useUserActions(fetchedUsers);
  const { selectedIds, selectedCount, isAllSelected, toggleSelect, selectAll, reset } = useSelection(users);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    reset();
  };

  const handleDuplicate = useCallback(() => { duplicate(selectedIds); reset(); }, [duplicate, selectedIds, reset]);
  const handleDelete = useCallback(() => { deleteSelected(selectedIds); reset(); }, [deleteSelected, selectedIds, reset]);

  const handleToggleEditMode = useCallback((value: boolean) => {
    setIsEditMode(value);
    if (!value) reset();
  }, [reset]);

  // Check if any result is found for the current search query
  const hasNoResults = !isLoading && debouncedQuery.trim() !== '' && users.length === 0;

  return (
    <div className={styles.page}>
      <Header isEditMode={isEditMode} onToggleEditMode={handleToggleEditMode} />

      <main className={styles.main}>
        {/* Search Section */}
        <section className={styles.searchSection}>
          <SearchBar
            value={searchQuery}
            onChange={handleSearchChange}
            isLoading={isLoading}
          />
        </section>

        {/* Error State */}
        {error && (
          <div className={styles.error} role="alert">
            {error}
          </div>
        )}

        {/* No Results State */}
        {hasNoResults && searchQuery.trim() && (
          <div className={styles.statusRole} role="status">
            No results found for "{debouncedQuery}"
          </div>
        )}

        {/* Indicator text to start typing */}
        {!searchQuery.trim() && (
          <div className={styles.statusRole} role="status">
            Start typing to search Github users...
          </div>
        )}

        {/* Results Section */}
        {users.length > 0 && (
          <>
            {/* Toolbar with Select All and Actions */}
            {isEditMode && (
              <section className={styles.toolbar}>
                <Toolbar
                  selectedCount={selectedCount}
                  totalCount={users.length}
                  isAllSelected={isAllSelected}
                  onSelectAll={selectAll}
                  onDuplicate={handleDuplicate}
                  onDelete={handleDelete}
                />
              </section>
            )}

            {/* User Cards Grid */}
            <section className={styles.results} role="region" aria-label="Search results">
              {users.map((user) => (
                <UserCard
                  key={user.localId}
                  user={user}
                  isSelected={selectedIds.has(user.localId)}
                  isEditMode={isEditMode}
                  onToggleSelect={toggleSelect}
                />
              ))}
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
