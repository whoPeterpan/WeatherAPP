import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function News() {
  const { news, newsLoading, newsError, searchQuery, setSearchQuery } = useDashboard();
  const [input, setInput] = useState(searchQuery);
  const [expandedIndex, setExpandedIndex] = useState(null);

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (input.trim()) setSearchQuery(input.trim());
    }
  };

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="card-container p-6 flex flex-col h-full min-h-[500px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Breaking News</h2>
        <button 
          onClick={() => setExpandedIndex(null)} // simplistic refresh trigger for UI
          className="px-4 py-1.5 text-xs font-semibold rounded-full border border-gray-300 dark:border-gray-600 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors text-gray-800 dark:text-white"
        >
          Refresh
        </button>
      </div>

      {/* Controls */}
      <div className="flex gap-4 mb-6">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleSearch}
          placeholder="Search title, source, author..."
          className="flex-1 px-4 py-2 text-sm rounded-lg border border-brand-border bg-white dark:bg-dark-bg text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-brand-blue"
        />
        <select className="px-4 py-2 text-sm rounded-lg border border-brand-border bg-white dark:bg-dark-bg text-gray-900 dark:text-white focus:outline-none">
          <option>Sort by Date</option>
        </select>
      </div>

      {/* Accordion List */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {newsLoading ? (
          <div className="flex items-center justify-center py-10">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-blue"></div>
          </div>
        ) : newsError ? (
          <div className="text-center text-brand-red py-10">
            Failed to load news: {newsError}
          </div>
        ) : news.length === 0 ? (
          <div className="text-center text-slate-500 py-10">
            No articles found.
          </div>
        ) : (
          news.map((article, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <div 
                key={index} 
                className={`border rounded-lg overflow-hidden transition-all duration-300 ${
                  isExpanded ? 'border-brand-red bg-brand-bg dark:bg-dark-bg' : 'border-brand-border bg-brand-card dark:bg-dark-card hover:border-brand-blue/50'
                }`}
              >
                {/* Accordion Header */}
                <div 
                  className="flex items-center p-3 cursor-pointer"
                  onClick={() => toggleExpand(index)}
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded bg-brand-red text-white flex items-center justify-center text-xs font-bold mr-4">
                    {index + 1}
                  </div>
                  
                  {article.urlToImage && !isExpanded && (
                    <img src={article.urlToImage} alt="" className="w-10 h-10 object-cover rounded mr-4" />
                  )}

                  <div className="flex-1 min-w-0 flex items-center gap-2">
                    <span className="font-bold text-brand-blue text-sm uppercase truncate max-w-[150px]">
                      {article.source.name}
                    </span>
                    <span className="text-xs text-slate-500">
                      {new Date(article.publishedAt).toLocaleString()}
                    </span>
                  </div>

                  <div className="ml-4 w-6 h-6 flex items-center justify-center rounded bg-red-100 dark:bg-red-900/30 text-brand-red">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>

                {/* Accordion Content */}
                {isExpanded && (
                  <div className="px-4 pb-4 pt-1">
                    <h3 className="font-bold text-gray-900 dark:text-white text-base mb-2">
                      <a href={article.url} target="_blank" rel="noopener noreferrer" className="hover:text-brand-blue transition-colors">
                        {article.title}
                      </a>
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {article.description}
                    </p>
                    {article.urlToImage && (
                      <div className="mt-3">
                        <img src={article.urlToImage} alt={article.title} className="w-full max-h-48 object-cover rounded" />
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
