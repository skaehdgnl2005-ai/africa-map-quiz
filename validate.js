/**
 * Cross-Validation Script for Africa Map Quiz
 * 
 * Checks:
 * 1. All 54 AU-recognized African countries present in countries.json
 * 2. Every country in countries.json has a matching GeoJSON feature
 * 3. ISO codes are consistent between data and map
 */

import fs from 'fs';

// ===== 1. CANONICAL LIST OF 54 AU-RECOGNIZED AFRICAN COUNTRIES (ISO 3166-1 Alpha-3) =====
const CANONICAL_54 = {
    DZA: "Algeria",
    AGO: "Angola",
    BEN: "Benin",
    BWA: "Botswana",
    BFA: "Burkina Faso",
    BDI: "Burundi",
    CPV: "Cape Verde",
    CMR: "Cameroon",
    CAF: "Central African Republic",
    TCD: "Chad",
    COM: "Comoros",
    COG: "Republic of the Congo",
    COD: "DR Congo",
    CIV: "Ivory Coast",
    DJI: "Djibouti",
    EGY: "Egypt",
    GNQ: "Equatorial Guinea",
    ERI: "Eritrea",
    SWZ: "Eswatini",
    ETH: "Ethiopia",
    GAB: "Gabon",
    GMB: "Gambia",
    GHA: "Ghana",
    GIN: "Guinea",
    GNB: "Guinea-Bissau",
    KEN: "Kenya",
    LSO: "Lesotho",
    LBR: "Liberia",
    LBY: "Libya",
    MDG: "Madagascar",
    MWI: "Malawi",
    MLI: "Mali",
    MRT: "Mauritania",
    MUS: "Mauritius",
    MAR: "Morocco",
    MOZ: "Mozambique",
    NAM: "Namibia",
    NER: "Niger",
    NGA: "Nigeria",
    RWA: "Rwanda",
    STP: "São Tomé and Príncipe",
    SEN: "Senegal",
    SYC: "Seychelles",
    SLE: "Sierra Leone",
    SOM: "Somalia",
    ZAF: "South Africa",
    SSD: "South Sudan",
    SDN: "Sudan",
    TZA: "Tanzania",
    TGO: "Togo",
    TUN: "Tunisia",
    UGA: "Uganda",
    ZMB: "Zambia",
    ZWE: "Zimbabwe",
};

// ===== LOAD OUR DATA =====
const ourCountries = JSON.parse(fs.readFileSync('./src/data/countries.json', 'utf-8'));
const ourIsos = new Set(ourCountries.map(c => c.iso));

console.log("=".repeat(70));
console.log("  AFRICA MAP QUIZ  -  CROSS-VALIDATION REPORT");
console.log("=".repeat(70));

// ===== CHECK 1: Missing countries (in canonical but not in our data) =====
console.log("\n--- CHECK 1: Missing Countries (should be 0) ---");
const missingCountries = [];
for (const [iso, name] of Object.entries(CANONICAL_54)) {
    if (!ourIsos.has(iso)) {
        missingCountries.push({ iso, name });
    }
}
if (missingCountries.length === 0) {
    console.log("  ✅ All 54 canonical African countries are present!");
} else {
    console.log(`  ❌ ${missingCountries.length} countries MISSING from countries.json:`);
    missingCountries.forEach(c => console.log(`     - ${c.iso}: ${c.name}`));
}

// ===== CHECK 2: Extra countries (in our data but not in canonical 54) =====
console.log("\n--- CHECK 2: Extra/Non-sovereign entries ---");
const canonicalIsos = new Set(Object.keys(CANONICAL_54));
const extraCountries = ourCountries.filter(c => !canonicalIsos.has(c.iso));
if (extraCountries.length === 0) {
    console.log("  ✅ No extra non-sovereign entries found.");
} else {
    console.log(`  ⚠️  ${extraCountries.length} extra entries (territories/non-AU members):`);
    extraCountries.forEach(c => console.log(`     - ${c.iso}: ${c.en} (${c.ko})`));
}

// ===== CHECK 3: GeoJSON matching =====
console.log("\n--- CHECK 3: GeoJSON Feature Matching ---");
console.log("  (Fetching GeoJSON from GitHub...)");

try {
    const res = await fetch('https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson');
    const geoData = await res.json();
    const geoIsos = new Set(geoData.features.map(f => f.properties["ISO3166-1-Alpha-3"]));

    const noMapShape = [];
    for (const country of ourCountries) {
        if (!geoIsos.has(country.iso)) {
            noMapShape.push(country);
        }
    }

    if (noMapShape.length === 0) {
        console.log("  ✅ Every country in our data has a matching GeoJSON map shape!");
    } else {
        console.log(`  ❌ ${noMapShape.length} countries have NO matching GeoJSON feature (won't render on map!):`);
        noMapShape.forEach(c => console.log(`     - ${c.iso}: ${c.en}`));
    }

    // Check canonical 54 against GeoJSON
    const canonical54NoMap = [];
    for (const [iso, name] of Object.entries(CANONICAL_54)) {
        if (!geoIsos.has(iso)) {
            canonical54NoMap.push({ iso, name });
        }
    }
    if (canonical54NoMap.length > 0) {
        console.log(`\n  ⚠️  ${canonical54NoMap.length} canonical countries also missing from GeoJSON (island nations, etc.):`);
        canonical54NoMap.forEach(c => console.log(`     - ${c.iso}: ${c.name}`));
    }

} catch (err) {
    console.log("  ❌ Failed to fetch GeoJSON:", err.message);
}

// ===== CHECK 4: Data integrity =====
console.log("\n--- CHECK 4: Data Integrity ---");
const problems = [];
for (const c of ourCountries) {
    if (!c.iso) problems.push(`Entry missing ISO code: ${JSON.stringify(c)}`);
    if (!c.en) problems.push(`${c.iso}: missing English name`);
    if (!c.ko) problems.push(`${c.iso}: missing Korean name`);
    if (!c.id) problems.push(`${c.iso}: missing numeric ID`);
}
if (problems.length === 0) {
    console.log("  ✅ All entries have iso, en, ko, and id fields.");
} else {
    console.log(`  ❌ ${problems.length} data integrity issues:`);
    problems.forEach(p => console.log(`     - ${p}`));
}

// ===== SUMMARY =====
console.log("\n" + "=".repeat(70));
console.log("  SUMMARY");
console.log("=".repeat(70));
console.log(`  Total countries in our data:    ${ourCountries.length}`);
console.log(`  Canonical AU countries:         54`);
console.log(`  Missing from our data:          ${missingCountries.length}`);
console.log(`  Extra (non-sovereign):          ${extraCountries.length}`);
console.log("=".repeat(70));
