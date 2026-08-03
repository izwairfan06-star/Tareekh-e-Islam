import React, { useContext } from 'react';
import { AppContext } from '../App';
import historyData from '../Data/Timeline.json';
import styles from '../Styles/Timeline.module.css';

export default function Timeline() {
  const { lang, searchQuery } = useContext(AppContext);

  // Filter timeline data dynamically based on Search Input
  const filteredTimeline = historyData.timeline.filter((item) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true; // Show all if search is empty

    const matchesEn = 
      item.year.toLowerCase().includes(query) || 
      item.event_en.toLowerCase().includes(query);
      
    const matchesUr = 
      item.year_ur.includes(query) || 
      item.event_ur.includes(query);

    return matchesEn || matchesUr;
  });

  return (
    <div className={styles.timelineSection}>
      <h2 className={styles.sectionTitle}>
        {lang === 'en' ? 'Islamic History Timeline' : 'تاریخِ اسلام کی ٹائم لائن'}
      </h2>
      
      {filteredTimeline.length > 0 ? (
        <div className={styles.timeline}>
          {filteredTimeline.map((item, index) => (
            <div key={index} className={styles.timelineItem}>
              <div className={styles.marker}></div>
              <div className={styles.content}>
                <div className={styles.year}>
                  {lang === 'en' ? item.year : item.year_ur}
                </div>
                <p className={styles.event}>
                  {lang === 'en' ? item.event_en : item.event_ur}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.noResults}>
          {lang === 'en' 
            ? 'No timeline events match your search.' 
            : 'تلاش کے مطابق کوئی تاریخی واقعہ نہیں ملا۔'}
        </div>
      )}
    </div>
  );
}