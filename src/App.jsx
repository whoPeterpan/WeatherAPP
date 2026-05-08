import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Map from './components/Map';
import News from './components/News';
import { SpeedChart } from './components/Charts';
import Chatbot from './components/Chatbot';
import PeopleInSpace from './components/PeopleInSpace';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  return (
    <Layout isDarkMode={isDarkMode}>
      {/* Header Row */}
      <div className="card-container p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <p className="text-brand-blue font-bold text-xs tracking-widest uppercase mb-1">Mission Control Dashboard</p>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Real-Time ISS and News Intelligence
          </h1>
        </div>
        <button
          onClick={toggleTheme}
          className="px-4 py-2 text-sm font-medium border border-gray-300 dark:border-gray-600 rounded-full hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors text-gray-800 dark:text-white shrink-0"
        >
          Switch to {isDarkMode ? 'Light' : 'Dark'}
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
        
        {/* Top Left: Map (col-span-2) */}
        <div className="lg:col-span-2 h-full flex flex-col">
          <Map />
        </div>

        {/* Top Right: Charts & People (col-span-1) */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <div className="flex-1">
            <SpeedChart />
          </div>
          <div className="flex-1">
            <PeopleInSpace />
          </div>
        </div>
        
        {/* Bottom: News (col-span-3) */}
        <div className="lg:col-span-3">
          <News />
        </div>

      </div>
      
      {/* Floating Chatbot */}
      <Chatbot />
    </Layout>
  );
}

export default App;
