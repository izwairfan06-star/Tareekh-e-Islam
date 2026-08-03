import React, { useContext } from 'react';
import { AppContext } from '../App';
import styles from '../Styles/Footer.module.css';

export default function Footer() {
  // Extract context values to match Navbar state handling
  const { theme, lang, currentPage, setCurrentPage } = useContext(AppContext);

  const isUrdu = lang !== 'en';
  const isDark = theme === 'dark';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageChange = (pageId) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`
        ${styles.footer} 
        ${isDark ? styles.darkTheme : styles.lightTheme} 
        ${isUrdu ? styles.rtl : ''}
      `}
    >
      {/* Glowing Line Accent */}
      <div className={styles.glowingLine}></div>

      {/* Islamic Geometric Pattern Layer */}
      <div className={styles.patternOverlay}></div>

      <div className={styles.container}>
        {/* Callout / Quick Info Card */}
        <div className={styles.heroCard}>
          <div className={styles.heroText}>
            <h3>{isUrdu ? 'تاریخ کا مطالعہ کریں' : 'Explore Islamic Heritage'}</h3>
            <p>
              {isUrdu
                ? 'انبیاء، خلفائے راشدین اور عظیم اسلامی سلطنتوں کے اہم واقعات کا جائزہ لیں۔'
                : 'Journey through timelines, key events, battles, and legendary figures.'}
            </p>
          </div>
          <button className={styles.topBtn} onClick={scrollToTop} aria-label="Scroll to top">
            ↑ {isUrdu ? 'اوپر جائیں' : 'Top'}
          </button>
        </div>

        {/* Main Grid Section */}
        <div className={styles.grid}>
          {/* Column 1: Brand Info */}
          <div className={styles.brandCol}>
            <div 
              className={styles.logoRow} 
              onClick={() => handlePageChange('home')}
              style={{ cursor: 'pointer' }}
            >
              <span className={styles.crescentIcon}>☪</span>
              <h2 className={styles.brandTitle}>
                {isUrdu ? 'تاریخِ اسلام' : 'Tareekh-e-Islam'}
              </h2>
            </div>
            <p className={styles.brandDesc}>
              {isUrdu
                ? 'اسلامی تاریخ کو جدید، آسان اور مستند انداز میں پیش کرنے کا ایک منفرد پلیٹ فارم۔'
                : 'A modern, interactive archive bringing authentic Islamic historical events to life.'}
            </p>
          </div>

          {/* Column 2: Quick Links 1 */}
          <div className={styles.navCol}>
            <h4 className={styles.colTitle}>{isUrdu ? 'اہم زمرے' : 'Categories'}</h4>
            <ul>
              <li>
                <button
                  className={`${styles.linkBtn} ${currentPage === 'prophets' ? styles.activeLink : ''}`}
                  onClick={() => handlePageChange('prophets')}
                >
                  ✦ {isUrdu ? 'قصص الانبیاء' : 'Prophets'}
                </button>
              </li>
              <li>
                <button
                  className={`${styles.linkBtn} ${currentPage === 'khulafa' ? styles.activeLink : ''}`}
                  onClick={() => handlePageChange('khulafa')}
                >
                  ✦ {isUrdu ? 'خلفائے راشدین' : 'Khulafa'}
                </button>
              </li>
              <li>
                <button
                  className={`${styles.linkBtn} ${currentPage === 'battles' ? styles.activeLink : ''}`}
                  onClick={() => handlePageChange('battles')}
                >
                  ✦ {isUrdu ? 'غزوات و معرکے' : 'Battles'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links 2 */}
          <div className={styles.navCol}>
            <h4 className={styles.colTitle}>{isUrdu ? 'مزید تلاش' : 'Discover'}</h4>
            <ul>
              <li>
                <button
                  className={`${styles.linkBtn} ${currentPage === 'empires' ? styles.activeLink : ''}`}
                  onClick={() => handlePageChange('empires')}
                >
                  ✦ {isUrdu ? 'اسلامی سلطنتیں' : 'Empires'}
                </button>
              </li>
              <li>
                <button
                  className={`${styles.linkBtn} ${currentPage === 'scholars' ? styles.activeLink : ''}`}
                  onClick={() => handlePageChange('scholars')}
                >
                  ✦ {isUrdu ? 'علماء و مفکرین' : 'Scholars'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.divider}></div>

        {/* Footer Bottom Bar */}
        <div className={styles.bottomBar}>
          <p>
            © {new Date().getFullYear()}{' '}
            <strong className={styles.highlight}>
              {isUrdu ? 'تاریخِ اسلام پروجیکٹ' : 'Tareekh-e-Islam Project'}
            </strong>
            . {isUrdu ? 'جملہ حقوق محفوظ ہیں۔' : 'All Rights Reserved.'}
          </p>
        </div>
      </div>
    </footer>
  );
}