import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { UI_STRINGS } from '../constants';
import { MapPinIcon, ShieldAlertIcon, UsersIcon, BriefcaseIcon, ClipboardListIcon } from './Icons';

interface CrisisMapProps {
  lang: Language;
}

interface Point {
  id: string;
  top: number;
  left: number;
}

interface MapPoints {
  shelters: Point[];
  danger: Point[];
  blocks: Point[];
  volunteers: Point[];
  requests: Point[];
  reports: Point[];
}

const MapIndicator: React.FC<{ icon: React.ElementType; position: { top: string; left: string }; color: string }> = ({ icon: Icon, position, color }) => (
  <div 
    className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-in-out"
    style={position}
  >
    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${color} shadow-lg border-2 border-white animate-pulse`}>
        <Icon className="w-5 h-5 text-white" />
    </div>
  </div>
);

const initialMapPoints: MapPoints = {
  shelters: [
    { id: 's1', top: 25, left: 33 },
    { id: 's2', top: 50, left: 75 },
  ],
  danger: [
    { id: 'd1', top: 50, left: 25 },
    { id: 'd2', top: 75, left: 50 },
  ],
  blocks: [{ id: 'b1', top: 33, left: 66 }],
  volunteers: [{ id: 'v1', top: 75, left: 33 }],
  requests: [{ id: 'r1', top: 66, left: 66 }],
  reports: [],
};


const CrisisMap: React.FC<CrisisMapProps> = ({ lang }) => {
  const [activeLayers, setActiveLayers] = useState<string[]>(['shelters', 'reports']);
  const [mapPoints, setMapPoints] = useState<MapPoints>(initialMapPoints);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setMapPoints(prevPoints => {
        // Simulate a new user report appearing on the map
        const newReport = {
          id: `rep-${Date.now()}`,
          top: Math.floor(Math.random() * 80) + 10,
          left: Math.floor(Math.random() * 80) + 10,
        };
        
        // To prevent clutter, we'll limit the number of reports shown at once
        const updatedReports = [...prevPoints.reports, newReport].slice(-4);
        
        // Simulate a roadblock being cleared occasionally
        let updatedBlocks = [...prevPoints.blocks];
        if (updatedBlocks.length > 0 && Math.random() > 0.8) { // 20% chance to clear a block
          updatedBlocks.shift();
        } else if (prevPoints.blocks.length === 0 && Math.random() > 0.9) { // 10% chance to add a block if none exist
            updatedBlocks.push({ id: `b-${Date.now()}`, top: Math.floor(Math.random() * 80) + 10, left: Math.floor(Math.random() * 80) + 10 });
        }
  
        return {
          ...prevPoints,
          reports: updatedReports,
          blocks: updatedBlocks,
        };
      });
    }, 3000); // New data every 3 seconds
  
    return () => clearInterval(intervalId);
  }, []);


  const handleLayerToggle = (layerId: string) => {
    setActiveLayers(prev => 
      prev.includes(layerId) 
        ? prev.filter(id => id !== layerId)
        : [...prev, layerId]
    );
  };

  const layers = [
    { id: 'shelters', label: UI_STRINGS.safeShelters[lang], icon: UsersIcon, color: 'bg-green-500' },
    { id: 'danger', label: UI_STRINGS.dangerZones[lang], icon: ShieldAlertIcon, color: 'bg-red-500' },
    { id: 'blocks', label: UI_STRINGS.roadBlocks[lang], icon: MapPinIcon, color: 'bg-yellow-500' },
    { id: 'volunteers', label: UI_STRINGS.volunteers[lang], icon: BriefcaseIcon, color: 'bg-blue-500' },
    { id: 'requests', label: UI_STRINGS.activeRequests[lang], icon: ClipboardListIcon, color: 'bg-purple-500' },
    { id: 'reports', label: UI_STRINGS.userReports[lang], icon: UsersIcon, color: 'bg-orange-500' },
  ];
  
  const layerRenderMap = {
    shelters: mapPoints.shelters.map(p => <MapIndicator key={p.id} icon={UsersIcon} position={{ top: `${p.top}%`, left: `${p.left}%` }} color="bg-green-500" />),
    danger: mapPoints.danger.map(p => <MapIndicator key={p.id} icon={ShieldAlertIcon} position={{ top: `${p.top}%`, left: `${p.left}%` }} color="bg-red-500" />),
    blocks: mapPoints.blocks.map(p => <MapIndicator key={p.id} icon={MapPinIcon} position={{ top: `${p.top}%`, left: `${p.left}%` }} color="bg-yellow-500" />),
    volunteers: mapPoints.volunteers.map(p => <MapIndicator key={p.id} icon={BriefcaseIcon} position={{ top: `${p.top}%`, left: `${p.left}%` }} color="bg-blue-500" />),
    requests: mapPoints.requests.map(p => <MapIndicator key={p.id} icon={ClipboardListIcon} position={{ top: `${p.top}%`, left: `${p.left}%` }} color="bg-purple-500" />),
    reports: mapPoints.reports.map(p => <MapIndicator key={p.id} icon={UsersIcon} position={{ top: `${p.top}%`, left: `${p.left}%` }} color="bg-orange-500" />),
  }

  return (
    <div className="flex flex-col h-full">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">{UI_STRINGS.map[lang]}</h2>
      
      <div className="relative w-full h-64 bg-gray-300 dark:bg-gray-700 rounded-lg shadow-inner overflow-hidden mb-6">
      <iframe
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          marginHeight={0}
          marginWidth={0}
          src="https://www.openstreetmap.org/export/embed.html?bbox=79.7734%2C11.8972%2C79.8514%2C11.9546&layer=mapnik"
          className="w-full h-full object-cover"
        ></iframe>
        
        <div className="absolute top-2 left-2 flex items-center bg-black/50 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
            <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            LIVE
        </div>

        {/* Visual Indicators on map */}
        {activeLayers.map(layerId => layerRenderMap[layerId as keyof typeof layerRenderMap])}

        {/* Active Layers Legend on map */}
        <div className="absolute inset-x-0 bottom-0 bg-black bg-opacity-60 p-2 flex items-center justify-center space-x-3 overflow-x-auto">
            {layers.map(layer => {
              if (activeLayers.includes(layer.id)) {
                return (
                  <div key={`legend-${layer.id}`} className={`flex-shrink-0 flex items-center text-white text-xs font-bold px-2.5 py-1 rounded-full ${layer.color}`}>
                    <layer.icon className="w-4 h-4 mr-1.5"/>
                    <span>{layer.label}</span>
                  </div>
                )
              }
              return null;
            })}
            {activeLayers.length === 0 && (
                <span className="text-white text-sm font-semibold">Select a layer to view details</span>
            )}
        </div>
      </div>

      <div className="space-y-3">
          <h3 className="font-semibold text-lg">{UI_STRINGS.mapLayers[lang]}</h3>
          {layers.map(layer => (
            <label key={layer.id} htmlFor={`layer-${layer.id}`} className={`flex items-center space-x-4 p-3 rounded-lg cursor-pointer transition-colors ${
                activeLayers.includes(layer.id)
                  ? 'bg-blue-100 dark:bg-blue-900/50'
                  : 'bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600'
              }`}>
                <input
                    id={`layer-${layer.id}`}
                    type="checkbox"
                    checked={activeLayers.includes(layer.id)}
                    onChange={() => handleLayerToggle(layer.id)}
                    className="h-5 w-5 rounded border-gray-400 dark:border-slate-500 bg-white dark:bg-slate-800 text-blue-600 focus:ring-2 focus:ring-blue-500 dark:focus:ring-offset-slate-800"
                />
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${layer.color} shadow-sm`}>
                    <layer.icon className="w-5 h-5 text-white" />
                </div>
                <span className="font-medium text-gray-800 dark:text-gray-200 flex-grow">{layer.label}</span>
            </label>
          ))}
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 text-center">
          Map is for illustrative purposes only. Live data is simulated.
      </p>
    </div>
  );
};

export default CrisisMap;
