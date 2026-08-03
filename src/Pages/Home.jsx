import React from 'react';
import Hero from '../Components/Hero';
import Timeline from '../Components/Timeline';
import styles from '../Styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <Hero />
      <Timeline />
    </div>
  );
}