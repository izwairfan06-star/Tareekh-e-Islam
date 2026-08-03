import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import historyData from '../Data/Khulafa.json';
import Card from '../Components/Card';
import DetailModal from '../Components/DetailModal';
import styles from '../Styles/Page.module.css';

export default function Khulafa() {
  const { searchQuery, lang } = useContext(AppContext);
  const [selectedItem, setSelectedItem] = useState(null);

  const filtered = historyData.khulafa.filter(k => {
    const q = searchQuery.toLowerCase();
    return k.name_en.toLowerCase().includes(q) || k.name_ur.includes(q);
  });

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.pageTitle}>
        {lang === 'en' ? 'Khulafa-e-Rashideen' : 'خلفائے راشدین'}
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