import React, { useContext } from 'react';
import { AppContext } from '../App';
import SearchBar from './SearchBar';
import styles from '../Styles/Navbar.module.css';

export default function Navbar() {
  const { theme, toggleTheme, lang, toggleLang, currentPage, setCurrentPage } = useContext(AppContext);

  const menuItems = [
    { id: 'home', en: 'Home', ur: 'ہوم' },
    { id: 'prophets', en: 'Prophets', ur: 'انبیاء' },
    { id: 'khulafa', en: 'Khulafa', ur: 'خلفاء' },
    { id: 'battles', en: 'Battles', ur: 'غزوات' },
    { id: 'empires', en: 'Empires', ur: 'سلطنتیں' },
    { id: 'scholars', en: 'Scholars', ur: 'علماء' }
  ];

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.brand} onClick={() => setCurrentPage('home')}>
           {lang === 'en' ? 'Tareekh-e-Islam' : 'تاریخِ اسلام'}
        </div>

        <SearchBar />

        <ul className={styles.navLinks}>
          {menuItems.map((item) => (
            <li 
              key={item.id} 
              className={`${styles.navItem} ${currentPage === item.id ? styles.active : ''}`}
              onClick={() => setCurrentPage(item.id)}
            >
              {lang === 'en' ? item.en : item.ur}
            </li>
          ))}
        </ul>

        <div className={styles.controls}>
          <button onClick={toggleTheme} className={styles.btn} aria-label="Toggle Theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button onClick={toggleLang} className={styles.btnLang}>
            {lang === 'en' ? 'اردو' : 'English'}
          </button>
        </div>
      </div>
    </nav>
  );
}