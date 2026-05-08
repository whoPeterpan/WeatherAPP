import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Users } from 'lucide-react';

export default function PeopleInSpace() {
  const { issData, issLoading } = useDashboard();

  if (issLoading) {
    return (
      <div className="card-container p-6 h-full flex items-center justify-center min-h-[200px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-blue"></div>
      </div>
    );
  }

  const people = issData.people || [];

  return (
    <div className="card-container p-6 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 border-b border-brand-border pb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <div className="p-1.5 bg-brand-blue/10 rounded-lg">
            <Users className="w-5 h-5 text-brand-blue" />
          </div>
          Crew Manifest
        </h2>
        <div className="text-right">
          <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-0.5">Total Aboard</p>
          <p className="text-2xl font-black text-brand-red leading-none">{issData.number}</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1">
        {people.length === 0 ? (
          <div className="h-full flex items-center justify-center text-slate-500 text-sm">
            No crew data available.
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {people.map((person, index) => (
              <div 
                key={index} 
                className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-dark-bg border border-brand-border rounded-full shadow-sm hover:border-brand-blue/50 transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-brand-blue flex-shrink-0"></div>
                <span className="text-sm font-semibold text-brand-text dark:text-slate-200">
                  {person.name}
                </span>
                <span className="text-xs font-medium px-2 py-0.5 bg-brand-bg dark:bg-dark-card text-slate-500 dark:text-slate-400 rounded-full ml-1 border border-brand-border">
                  {person.craft}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
