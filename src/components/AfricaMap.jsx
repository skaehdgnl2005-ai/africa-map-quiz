import React, { useMemo } from 'react';
import { ComposableMap, Geographies, Geography, ZoomableGroup } from 'react-simple-maps';
import countriesData from '../data/countries.json';

const africaIsos = new Set(countriesData.map(c => c.iso));

export default function AfricaMap({ targetIso, geoData, center, zoom, onMoveEnd }) {
    // Only render African features
    const features = useMemo(() => {
        return geoData.features.filter(f => africaIsos.has(f.properties["ISO3166-1-Alpha-3"]));
    }, [geoData]);

    if (!geoData) return null;

    return (
        <ComposableMap
            projection="geoMercator"
            projectionConfig={{ scale: 300 }}
            className="w-full h-full"
        >
            <ZoomableGroup
                center={center}
                zoom={zoom}
                minZoom={1}
                maxZoom={12}
                onMoveEnd={onMoveEnd}
                className="transition-all duration-1000 ease-in-out" // smooth zoom
            >
                <Geographies geography={{ type: "FeatureCollection", features }}>
                    {({ geographies }) =>
                        geographies.map(geo => {
                            const isTarget = geo.properties["ISO3166-1-Alpha-3"] === targetIso;
                            return (
                                <Geography
                                    key={geo.rsmKey}
                                    geography={geo}
                                    strokeWidth={0.5 / zoom}
                                    className={`outline-none transition-colors duration-300 cursor-pointer ${isTarget
                                        ? "fill-indigo-500 dark:fill-indigo-600 hover:fill-indigo-600 dark:hover:fill-indigo-400 stroke-indigo-200 dark:stroke-white/40 drop-shadow-[0_0_15px_rgba(99,102,241,0.3)] dark:drop-shadow-[0_0_15px_rgba(99,102,241,0.8)]"
                                        : "fill-slate-200 dark:fill-[#1a1a1a] hover:fill-slate-300 dark:hover:fill-[#2a2a2a] stroke-white dark:stroke-white/30"
                                        }`}
                                />
                            );
                        })
                    }
                </Geographies>
            </ZoomableGroup>
        </ComposableMap>
    );
}
