import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import historyData from '../Data/Battle.json';
import Card from '../Components/Card';
import DetailModal from '../Components/DetailModal';
import styles from '../Styles/Page.module.css';

export default function Battles() {
  const { searchQuery, lang } = useContext(AppContext);
  const [selectedItem, setSelectedItem] = useState(null);

  // Filter battles based on the search query (matching English or Urdu names)
  const filtered = historyData.battles.filter(b => {
    const q = searchQuery.toLowerCase();
    return b.name_en.toLowerCase().includes(q) || b.name_ur.includes(q);
  });

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.pageTitle}>
        {lang === 'en' ? 'Significant Battles' : 'اہم جنگیں'}
      </h2>
      
      <div className={styles.grid}>
        {filtered.map(item => (
          <Card 
            key={item.id} 
            data={item} 
            onClick={() => setSelectedItem(item)} // Update state on click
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