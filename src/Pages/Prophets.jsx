import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import historyData from '../Data/Prophets.json';
import Card from '../Components/Card';
import DetailModal from '../Components/DetailModal';
import styles from '../Styles/Page.module.css';

export default function Prophets() {
  const { searchQuery, lang } = useContext(AppContext);
  const [selectedItem, setSelectedItem] = useState(null);

  const filtered = historyData.prophets.filter(p => {
    const q = searchQuery.toLowerCase();
    return p.name_en.toLowerCase().includes(q) || p.name_ur.includes(q);
  });

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.pageTitle}>{lang === 'en' ? 'Stories of the Prophets' : 'قصص الانبیاء'}</h2>
      
      <div className={styles.grid}>
        {filtered.map(item => (
          <Card 
            key={item.id} 
            data={item} 
            onClick={() => setSelectedItem(item)} // کارڈ پر کلک کرنے سے اسٹیٹ اپ ڈیٹ ہو گی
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