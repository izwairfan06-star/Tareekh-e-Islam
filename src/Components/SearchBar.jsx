import React, { useContext } from 'react';
import { AppContext } from '../App';
import styles from '../Styles/SearchBar.module.css';

export default function SearchBar() {
  const { searchQuery, setSearchQuery, lang } = useContext(AppContext);

  return (
    <div className={styles.searchWrapper}>
      <input
        type="text"
        placeholder={lang === 'en' ? 'Search history...' : 'تلاش کریں...'}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className={styles.input}
      />
      {searchQuery && (
        <button onClick={() => setSearchQuery('')} className={styles.clearBtn}>
          ✕
        </button>
      )}
    </div>
  );
}