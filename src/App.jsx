import React, { useState, useEffect, createContext } from 'react';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

// Importing Pages
import Home from './Pages/Home';
import Prophets from './Pages/Prophets';
import Khulafa from './Pages/Khulafa';
import Battles from './Pages/Battles';
import Empires from './Pages/Empires';
import Scholars from './Pages/Scholars';

export const AppContext = createContext();

export default function App() {
  const [theme, setTheme] = useState('light');
  const [lang, setLang] = useState('en'); // 'en' or 'ur'
  const [currentPage, setCurrentPage] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');

  // Apply theme & language dynamic structural metadata to body
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.body.dir = lang === 'ur' ? 'rtl' : 'ltr';
  }, [theme, lang]);

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  const toggleLang = () => setLang(prev => (prev === 'en' ? 'ur' : 'en'));

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home />;
      case 'prophets': return <Prophets />;
      case 'khulafa': return <Khulafa />;
      case 'battles': return <Battles />;
      case 'empires': return <Empires />;
      case 'scholars': return <Scholars />;
      default: return <Home />;
    }
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme, lang, toggleLang, currentPage, setCurrentPage, searchQuery, setSearchQuery }}>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ flex: '1 0 auto', paddingBottom: '2rem' }}>
          {renderPage()}
        </main>
        <Footer />
      </div>
    </AppContext.Provider>
  );
}