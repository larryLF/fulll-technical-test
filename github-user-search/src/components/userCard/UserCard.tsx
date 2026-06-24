import styles from './UserCard.module.css';
import type { UserCardItem } from '../../types/github.type';

type UserCardProps = {
  user: UserCardItem;
  isSelected: boolean;
  isEditMode: boolean;
  onToggleSelect: (localId: string) => void;
};

export function UserCard({ user, isSelected, isEditMode, onToggleSelect }: UserCardProps) {
  const cardClassName = isEditMode && isSelected ? `${styles.card} ${styles.cardSelected}` : styles.card;

  return (
    <div className={cardClassName}>
      {isEditMode && (
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(user.localId)}
          className={styles.checkbox}
          aria-label={`Select ${user.login}`}
        />
      )}

      <div className={styles.cardContainer}>

        <img src={user.avatar_url} alt={user.login} className={styles.avatar} />

        <div>
          <p className={styles.userId}>ID: {user.id}</p>
          <p className={styles.login}>{user.login}</p>
        </div>

        <a
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.profileButton}
        >
            Voir le profil
        </a>
      </div>


      {user.duplicated && <span className={styles.duplicated}>Duplicated</span>}
    </div>
  );
}
