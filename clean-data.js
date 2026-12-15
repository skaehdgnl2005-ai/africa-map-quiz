/**
 * Clean countries.json: remove non-sovereign territories that shouldn't be quiz questions.
 * Keeps only the 54 AU-recognized African countries.
 */
import fs from 'fs';

const REMOVE_ISOS = new Set([
    'IOT', // British Indian Ocean Territory
    'MYT', // Mayotte (French territory)
    'ESH', // Western Sahara (disputed)
    'SHN', // Saint Helena (British territory)
    'REU', // Réunion (French territory)
]);

const data = JSON.parse(fs.readFileSync('./src/data/countries.json', 'utf-8'));
const cleaned = data.filter(c => !REMOVE_ISOS.has(c.iso));

fs.writeFileSync('./src/data/countries.json', JSON.stringify(cleaned, null, 2));

console.log(`Removed ${data.length - cleaned.length} non-sovereign entries.`);
console.log(`Remaining countries: ${cleaned.length}`);
