import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useDashboard } from '../context/DashboardContext';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

const issIcon = new L.Icon({
  iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/International_Space_Station.svg',
  iconSize: [50, 50],
  iconAnchor: [25, 25],
  popupAnchor: [0, -25]
});

function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center[0] !== 0 && center[1] !== 0) {
      map.setView(center, map.getZoom());
    }
  }, [center, map]);
  return null;
}

export default function Map() {
  const { issData, issLoading, fetchISS } = useDashboard();
  
  if (issLoading) {
    return (
      <div className="card-container p-6 h-full flex items-center justify-center min-h-[500px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-blue"></div>
      </div>
    );
  }

  const position = [issData.lat, issData.lon];
  const polylinePositions = issData.history.map(point => [point.lat, point.lon]);

  return (
    <div className="card-container p-6 flex flex-col h-full space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold">ISS Live Tracking</h2>
        <div className="flex gap-2">
          <button 
            onClick={() => fetchISS()}
            className="px-4 py-1.5 text-xs font-semibold rounded-full border border-gray-300 dark:border-gray-600 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors text-gray-800 dark:text-white"
          >
            Refresh Now
          </button>
          <span className="px-4 py-1.5 text-xs font-semibold rounded-full border border-gray-300 dark:border-gray-600 flex items-center gap-1.5 text-gray-800 dark:text-white">
            Auto-Refresh: ON
          </span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-3 border border-brand-border rounded-lg bg-brand-bg dark:bg-dark-bg">
          <p className="text-xs text-slate-500 font-medium mb-1">Latitude / Longitude</p>
          <p className="font-bold text-sm text-brand-text dark:text-white">
            {issData.lat.toFixed(4)}, {issData.lon.toFixed(4)}
          </p>
        </div>
        <div className="p-3 border border-brand-border rounded-lg bg-brand-bg dark:bg-dark-bg">
          <p className="text-xs text-slate-500 font-medium mb-1">Speed</p>
          <p className="font-bold text-sm text-brand-text dark:text-white">
            {issData.speed > 0 ? issData.speed.toLocaleString(undefined, {maximumFractionDigits: 2}) : '---'} km/h
          </p>
        </div>
        <div className="p-3 border border-brand-border rounded-lg bg-brand-bg dark:bg-dark-bg">
          <p className="text-xs text-slate-500 font-medium mb-1">Nearest Place</p>
          <p className="font-bold text-sm text-brand-text dark:text-white truncate">
            {issData.nearestPlace}
          </p>
        </div>
        <div className="p-3 border border-brand-border rounded-lg bg-brand-bg dark:bg-dark-bg">
          <p className="text-xs text-slate-500 font-medium mb-1">Tracked Positions</p>
          <p className="font-bold text-sm text-brand-text dark:text-white">
            {issData.positionsCount}
          </p>
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 rounded-xl overflow-hidden border border-brand-border min-h-[300px] z-0">
        <MapContainer center={position} zoom={3} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapUpdater center={position} />
          <Marker position={position} icon={issIcon}>
            <Popup>
              <div className="text-sm">
                <strong>ISS Current Position</strong><br />
                {issData.lat.toFixed(4)}, {issData.lon.toFixed(4)}<br />
                {issData.nearestPlace}
              </div>
            </Popup>
          </Marker>
          {polylinePositions.length > 1 && (
            <Polyline positions={polylinePositions} color="#d95b4f" weight={3} opacity={0.8} />
          )}
        </MapContainer>
      </div>
    </div>
  );
}
