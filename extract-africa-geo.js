/**
 * Extract Africa-only GeoJSON features from the global dataset
 * and save as a local file that Vite will bundle.
 */
import fs from 'fs';

const countriesData = JSON.parse(fs.readFileSync('./src/data/countries.json', 'utf-8'));
const africaIsos = new Set(countriesData.map(c => c.iso));

console.log("Fetching global GeoJSON...");

const res = await fetch('https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson');
const global = await res.json();

const africaFeatures = global.features.filter(f => africaIsos.has(f.properties["ISO3166-1-Alpha-3"]));

const africaGeoJSON = {
    type: "FeatureCollection",
    features: africaFeatures,
};

const outPath = './src/data/africa-geo.json';
fs.writeFileSync(outPath, JSON.stringify(africaGeoJSON));

const sizeKB = (fs.statSync(outPath).size / 1024).toFixed(1);
console.log(`Extracted ${africaFeatures.length} African features.`);
console.log(`Saved to ${outPath} (${sizeKB} KB)`);
