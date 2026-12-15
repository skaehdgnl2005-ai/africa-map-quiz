import fs from 'fs';
import https from 'https';
import path from 'path';

const url = 'https://restcountries.com/v3.1/region/africa?fields=name,cca3,ccn3,translations';

https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
        try {
            const countries = JSON.parse(data);
            const filtered = countries.map(c => ({
                id: c.ccn3,       // Numeric TopoJSON ID matches this
                iso: c.cca3,      // Alpha-3 code
                en: c.name.common,
                ko: c.translations.kor ? c.translations.kor.common : c.name.common
            })).filter(c => c.id); // Must have a numeric ID to match TopoJSON

            const dir = path.join(process.cwd(), 'src', 'data');
            if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
            fs.writeFileSync(path.join(dir, 'countries.json'), JSON.stringify(filtered, null, 2));
            console.log('Successfully fetched and saved ' + filtered.length + ' countries.');
        } catch (e) {
            console.error('Error parsing data:', e);
        }
    });
}).on('error', (e) => {
    console.error('Network error:', e);
});
