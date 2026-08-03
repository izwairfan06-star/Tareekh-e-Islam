import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import historyData from '../Data/Empires.json';
import Card from '../Components/Card';
import DetailModal from '../Components/DetailModal';
import styles from '../Styles/Page.module.css';

export default function Empires() {
  const { searchQuery, lang } = useContext(AppContext);
  const [selectedItem, setSelectedItem] = useState(null);

  const filtered = historyData.empires.filter(e => {
    const q = searchQuery.toLowerCase();
    return e.name_en.toLowerCase().includes(q) || e.name_ur.includes(q);
  });

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.pageTitle}>{lang === 'en' ? 'Islamic Empires' : 'اسلامی سلطنتیں'}</h2>
      
      <div className={styles.grid}>
        {filtered.map(item => (
          <Card 
            key={item.id} 
            data={item} 
            onClick={() => setSelectedItem(item)} // Updates state when card is clicked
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