import React, { useContext } from 'react';
import { AppContext } from '../App';
import styles from '../Styles/DetailModal.module.css';

export default function DetailModal({ isOpen, onClose, data }) {
  const { lang } = useContext(AppContext);

  if (!isOpen || !data) return null;

  // بولڈ ٹیکسٹ (**text**) کو اسٹرونگ ٹیگ میں بدلنے کا ہیلپر فنکشن
  const parseBoldText = (text) => {
    const parts = text.split('**');
    return parts.map((part, index) => 
      index % 2 === 1 ? <strong key={index}>{part}</strong> : part
    );
  };

  // مارک ڈاؤن اشاروں کو پہچان کر خوبصورت HTML بنانے کا فنکشن
  const formatDetailText = (text) => {
    if (!text) return null;

    // اگر ڈیٹا میں اسکیپڈ نویں لائن "\\n" ہو تو اسے حقیقی نیو لائن "\n" میں تبدیل کریں
    const cleanText = text.replace(/\\n/g, '\n');
    const lines = cleanText.split('\n');

    return lines.map((line, index) => {
      const trimmedLine = line.trim();

      // خالی لائنز کو خوبصورت سپیس دیں
      if (!trimmedLine) {
        return <div key={index} className={styles.verticalSpacing} />;
      }

      // ہیڈنگز (##)
      if (trimmedLine.startsWith('## ')) {
        return (
          <h3 key={index} className={styles.detailSectionHeading}>
            {parseBoldText(trimmedLine.replace('## ', ''))}
          </h3>
        );
      }

      // سب ہیڈنگز (###)
      if (trimmedLine.startsWith('### ')) {
        return (
          <h4 key={index} className={styles.detailSubHeading}>
            {parseBoldText(trimmedLine.replace('### ', ''))}
          </h4>
        );
      }

      // اقتباسات، آیات اور احادیث (> )
      if (trimmedLine.startsWith('> ')) {
        const content = trimmedLine.replace(/^>\s*/, '').replace(/\\"/g, '"');
        return (
          <blockquote key={index} className={styles.quoteBlock}>
            {parseBoldText(content)}
          </blockquote>
        );
      }

      // بلٹ پوائنٹس (•)
      if (trimmedLine.startsWith('•')) {
        return (
          <div key={index} className={styles.bulletItem}>
            <span className={styles.bulletDot}>•</span>
            <span className={styles.bulletText}>
              {parseBoldText(trimmedLine.replace(/^•\s*/, ''))}
            </span>
          </div>
        );
      }

      // عام پیراگراف
      const cleanParagraph = trimmedLine.replace(/\\"/g, '"');
      return (
        <p key={index} className={styles.paragraph}>
          {parseBoldText(cleanParagraph)}
        </p>
      );
    });
  };

  const rawDetail = lang === 'en' ? data.detail_en : data.detail_ur;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* فکسڈ کلوز بٹن */}
        <button className={styles.closeBtn} onClick={onClose}>✕</button>
        
        {/* اسکرول ایبل باڈی */}
        <div className={styles.scrollableContent}>
          <h2 className={styles.title}>{lang === 'en' ? data.name_en : data.name_ur}</h2>
          <span className={styles.period}>{lang === 'en' ? data.period_en : data.period_ur}</span>
          
          <hr className={styles.divider} />
          
          <p className={styles.desc}>
            <strong>{lang === 'en' ? 'Overview:' : 'خلاصہ:'}</strong> {lang === 'en' ? data.desc_en : data.desc_ur}
          </p>
          
          <div className={styles.detailContainer}>
            <h3 className={styles.detailTitle}>{lang === 'en' ? 'Detailed History' : 'تفصیلی تاریخ'}</h3>
            <div className={styles.formattedText}>
              {formatDetailText(rawDetail)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}