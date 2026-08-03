import React, { useContext } from 'react';
import { AppContext } from '../App';
import styles from '../Styles/Hero.module.css';

export default function Hero() {
  const { lang, setCurrentPage } = useContext(AppContext);

  return (
    <div className={styles.hero}>
      <div className={styles.overlay}>
        <h1 className={styles.title}>
          {lang === 'en' ? 'Discover Islamic History' : 'اسلام کی تاریخ کا سفر'}
        </h1>
        <p className={styles.subtitle}>
          {lang === 'en' 
            ? 'Explore the legacies of Prophets, Companion Caliphs, Golden Age Scientific Scholars, and historic milestones.' 
            : 'انبیاء کرام، خلفائے راشدین، عظیم غازیوں، تاریخ ساز سلطنتوں اور مایہ ناز مفکرین کی سوانح عمری کا احاطہ۔'
          }
        </p>
        <button className={styles.cta} onClick={() => setCurrentPage('prophets')}>
          {lang === 'en' ? 'Start Exploring' : 'آغاز کریں'}
        </button>
      </div>
    </div>
  );
}