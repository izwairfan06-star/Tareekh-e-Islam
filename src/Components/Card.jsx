import React, { useContext } from 'react';
import { AppContext } from '../App';
import styles from '../Styles/Card.module.css';

export default function Card({ data, onClick }) {
  const { lang } = useContext(AppContext);

  return (
    <div className={styles.card} onClick={onClick}>
      <h3 className={styles.name}>{lang === 'en' ? data.name_en : data.name_ur}</h3>
      <span className={styles.period}>{lang === 'en' ? data.period_en : data.period_ur}</span>
      <p className={styles.desc}>{lang === 'en' ? data.desc_en : data.desc_ur}</p>
      
      {/* Click Alert Badge */}
      <span className={styles.clickHint}>
        {lang === 'en' ? 'Read Details →' : 'تفصیل پڑھیں ←'}
      </span>
    </div>
  );
}