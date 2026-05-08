import React from 'react';

export default function Layout({ children, isDarkMode }) {
  return (
    <div className={`min-h-screen p-4 md:p-6 lg:p-8 flex flex-col transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-[#fdf9f1] text-gray-900'}`}>
      <main className="flex-1 w-full max-w-7xl mx-auto flex flex-col gap-6">
        {children}
      </main>
    </div>
  );
}
