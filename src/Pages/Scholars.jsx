import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import scholarsData from '../Data/Scholars.json';
import Card from '../Components/Card';
import DetailModal from '../Components/DetailModal';
import styles from '../Styles/Page.module.css';

export default function Scholars() {
  const { searchQuery, lang } = useContext(AppContext);
  const [selectedItem, setSelectedItem] = useState(null);

  // Determine array source depending on whether Scholars.json contains a top-level array or a nested object
  const scholarsList = Array.isArray(scholarsData) 
    ? scholarsData 
    : (scholarsData.scholars || []);

  // Filter scholars based on search query matching English or Urdu names
  const filtered = scholarsList.filter(s => {
    const q = searchQuery.toLowerCase();
    return s.name_en?.toLowerCase().includes(q) || s.name_ur?.includes(q);
  });

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.pageTitle}>
        {lang === 'en' ? 'Islamic Scholars & Polymaths' : 'عظیم مسلم علماء و دانشور'}
      </h2>
      
      <div className={styles.grid}>
        {filtered.map(item => (
          <Card 
            key={item.id} 
            data={item} 
            onClick={() => setSelectedItem(item)} 
          />
        ))}
      </div>

      {/* Detail Modal Component */}
      <DetailModal 
        isOpen={selectedItem !== null} 
        onClose={() => setSelectedItem(null)} 
        data={selectedItem} 
      />
    </div>
  );
}