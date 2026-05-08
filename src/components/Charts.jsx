import React, { useMemo } from 'react';
import { useDashboard } from '../context/DashboardContext';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export function SpeedChart() {
  const { issData } = useDashboard();

  const data = useMemo(() => {
    return {
      labels: issData.history.map(h => h.time),
      datasets: [
        {
          label: 'ISS Speed (km/h)',
          data: issData.history.map(h => h.speed),
          borderColor: '#d95b4f', // brand-red
          backgroundColor: 'rgba(217, 91, 79, 0.1)',
          borderWidth: 2,
          pointRadius: 0,
          fill: true,
          tension: 0.1
        }
      ]
    };
  }, [issData.history]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { 
        display: true,
        position: 'top',
        labels: {
          usePointStyle: true,
          boxWidth: 8,
          color: '#1f2937'
        }
      },
      tooltip: { mode: 'index', intersect: false }
    },
    scales: {
      x: { 
        display: true,
        grid: { display: false },
        ticks: { maxRotation: 45, minRotation: 45, font: { size: 10 } }
      },
      y: { 
        display: true, 
        grid: { color: '#e8dfcf' },
        ticks: { color: '#6b7280' }
      }
    }
  };

  return (
    <div className="card-container p-6 flex flex-col h-full min-h-[300px]">
      <h2 className="text-xl font-bold mb-6">ISS Speed Trend</h2>
      <div className="flex-1 min-h-0 relative w-full h-full">
        {issData.history.length > 1 ? (
          <Line data={data} options={options} />
        ) : (
          <div className="h-full flex items-center justify-center text-slate-400 text-sm">Gathering telemetry...</div>
        )}
      </div>
    </div>
  );
}
