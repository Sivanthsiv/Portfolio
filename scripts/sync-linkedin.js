/**
 * LinkedIn Data Export → Portfolio Sync Script
 * =============================================
 * This script reads your LinkedIn data export (CSV files) and
 * automatically updates src/data/profile.ts with the latest info.
 *
 * HOW TO USE:
 * 1. Go to LinkedIn → Settings → Data Privacy → "Get a copy of your data"
 * 2. Select "Want something in particular?" → pick profile sections, or choose ALL
 * 3. Wait for the email from LinkedIn (usually ~10 minutes)
 * 4. Download and unzip the file into the `linkedin-export/` folder in this project
 * 5. Run: node scripts/sync-linkedin.js
 *
 * Your profile.ts will be updated with your latest LinkedIn data!
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ── CSV parser (no external dependencies needed) ──────────────
function parseCSV(filePath) {
    if (!fs.existsSync(filePath)) return [];
    const content = fs.readFileSync(filePath, 'utf-8').replace(/^\uFEFF/, ''); // remove BOM
    const lines = content.trim().split('\n');
    if (lines.length < 2) return [];

    const headers = parseCSVLine(lines[0]);
    return lines.slice(1).map(line => {
        const values = parseCSVLine(line);
        const obj = {};
        headers.forEach((h, i) => { obj[h.trim()] = (values[i] || '').trim(); });
        return obj;
    }).filter(row => Object.values(row).some(v => v !== ''));
}

function parseCSVLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
        if (line[i] === '"') {
            inQuotes = !inQuotes;
        } else if (line[i] === ',' && !inQuotes) {
            result.push(current);
            current = '';
        } else {
            current += line[i];
        }
    }
    result.push(current);
    return result;
}

// ── Paths ─────────────────────────────────────────────────────
const exportDir = path.join(__dirname, '..', 'linkedin-export');
const profilePath = path.join(__dirname, '..', 'src', 'data', 'profile.ts');

// ── Check export folder exists ────────────────────────────────
if (!fs.existsSync(exportDir)) {
    fs.mkdirSync(exportDir);
    console.log('📁 Created linkedin-export/ folder.');
    console.log('   ➡  Download your LinkedIn data and unzip it into this folder, then re-run this script.\n');
    console.log('   How to download:');
    console.log('   1. LinkedIn → Me → Settings & Privacy');
    console.log('   2. Data Privacy → Get a copy of your data');
    console.log('   3. Download the ZIP and unzip it into: linkedin-export/\n');
    process.exit(0);
}

const files = fs.readdirSync(exportDir);
console.log(`\n📂 Found ${files.length} file(s) in linkedin-export/`);

// ── Read existing profile.ts to preserve unchanged fields ─────
const existingContent = fs.readFileSync(profilePath, 'utf-8');

function extractField(content, field) {
    const regex = new RegExp(`${field}:\\s*['"\`]([^'"\`]*?)['"\`]`);
    const match = content.match(regex);
    return match ? match[1] : '';
}

// ── Parse Profile / Basic Info ────────────────────────────────
let name = extractField(existingContent, 'name');
let location = extractField(existingContent, 'location');
let tagline = extractField(existingContent, 'tagline');

const profileFiles = ['Profile.csv', 'Basic_ProfileInfo.csv', 'BasicProfileInfo.csv'];
for (const pf of profileFiles) {
    const rows = parseCSV(path.join(exportDir, pf));
    if (rows.length > 0) {
        const row = rows[0];
        name = [row['First Name'], row['Last Name']].filter(Boolean).join(' ') || name;
        location = row['Geo Location'] || row['Location'] || location;
        tagline = row['Headline'] || tagline;
        console.log(`✅ Profile: ${name}, ${tagline}`);
        break;
    }
}

// ── Parse Work Experience ─────────────────────────────────────
let experience = [];
const posRows = parseCSV(path.join(exportDir, 'Positions.csv'));
if (posRows.length > 0) {
    experience = posRows.map(row => ({
        role: row['Title'] || '',
        company: row['Company Name'] || '',
        location: row['Location'] || '',
        duration: [row['Started On'], row['Finished On'] || 'Present'].filter(Boolean).join(' - '),
        current: !row['Finished On'] || row['Finished On'].trim() === '',
        description: row['Description']
            ? row['Description'].split('\n').map(s => s.trim()).filter(Boolean)
            : [],
        skills: [],
    })).filter(e => e.role || e.company);
    console.log(`✅ Experience: ${experience.length} position(s)`);
} else {
    console.log('⚠️  No Positions.csv found — keeping existing experience data.');
    // Extract existing experience from profile.ts
    experience = [];
}

// ── Parse Education ───────────────────────────────────────────
let education = [];
const eduRows = parseCSV(path.join(exportDir, 'Education.csv'));
if (eduRows.length > 0) {
    education = eduRows.map(row => ({
        degree: [row['Degree Name'], row['Field Of Study']].filter(Boolean).join(' in ') || row['School Name'],
        institution: row['School Name'] || '',
        location: '',
        duration: [row['Start Date'], row['End Date']].filter(Boolean).join(' - '),
        score: row['Grade'] ? `Grade: ${row['Grade']}` : '',
        description: row['Activities and Societies'] || row['Notes'] || '',
    })).filter(e => e.institution);
    console.log(`✅ Education: ${education.length} institution(s)`);
} else {
    console.log('⚠️  No Education.csv found — keeping existing education data.');
    education = null;
}

// ── Parse Certifications ──────────────────────────────────────
let certifications = [];
const certRows = parseCSV(path.join(exportDir, 'Certifications.csv'));
if (certRows.length > 0) {
    certifications = certRows.map(row => ({
        title: row['Name'] || '',
        issuer: row['Authority'] || '',
        date: row['Started On'] || row['Issued On'] || '',
        credentialLink: row['License Number'] ? `https://linkedin.com` : 'https://linkedin.com',
        description: '',
    })).filter(c => c.title);
    console.log(`✅ Certifications: ${certifications.length} certification(s)`);
} else {
    console.log('⚠️  No Certifications.csv found — keeping existing certifications.');
    certifications = null;
}

// ── Parse Skills ──────────────────────────────────────────────
let rawSkills = [];
const skillRows = parseCSV(path.join(exportDir, 'Skills.csv'));
if (skillRows.length > 0) {
    rawSkills = skillRows.map(r => r['Name']).filter(Boolean);
    console.log(`✅ Skills: ${rawSkills.length} skill(s) found`);
}

// ── Parse Languages ───────────────────────────────────────────
let languages = [];
const langRows = parseCSV(path.join(exportDir, 'Languages.csv'));
if (langRows.length > 0) {
    languages = langRows.map(row => ({
        name: row['Name'] || row['Language'] || '',
        proficiency: row['Proficiency'] || '',
    })).filter(l => l.name);
    console.log(`✅ Languages: ${languages.length} language(s)`);
} else {
    languages = null;
}

// ── Helper: JSON serialise preserving icons ───────────────────
function toTS(value, indent = 2) {
    return JSON.stringify(value, null, indent)
        .replace(/"([a-zA-Z_][a-zA-Z0-9_]*)"\s*:/g, '$1:') // unquote keys
        .replace(/"/g, "'");                                 // double → single quotes
}

// ── Read existing profile.ts and patch sections ───────────────
let output = existingContent;

function patchSection(content, sectionName, newValue) {
    // Replace the array value for a top-level key like `experience: [...]`
    const regex = new RegExp(
        `(\\s*${sectionName}:\\s*\\[)[\\s\\S]*?(\\] as \\{[\\s\\S]*?\\}\\[\\]|\\],)`,
        'm'
    );
    const fallbackRegex = new RegExp(`(\\s*${sectionName}:\\s*\\[)[\\s\\S]*?(\\],)`, 'm');

    const replacement = `$1\n${newValue.map(v => `    ${JSON.stringify(v)},`).join('\n')}\n  $2`;

    if (regex.test(content)) return content.replace(regex, replacement);
    if (fallbackRegex.test(content)) return content.replace(fallbackRegex, replacement);
    return content;
}

// Patch name
if (name) output = output.replace(/name:\s*'[^']*'/, `name: '${name}'`);
// Patch location
if (location) output = output.replace(/location:\s*'[^']*'/, `location: '${location}'`);
// Patch tagline
if (tagline) output = output.replace(/tagline:\s*'[^']*'/, `tagline: '${tagline}'`);

// Patch experience
if (experience.length > 0) {
    const expStr = experience.map(e => `    {
      role: '${e.role.replace(/'/g, "\\'")}',
      company: '${e.company.replace(/'/g, "\\'")}',
      location: '${e.location.replace(/'/g, "\\'")}',
      duration: '${e.duration}',
      current: ${e.current},
      description: ${JSON.stringify(e.description)},
      skills: [],
    }`).join(',\n');
    output = output.replace(
        /(experience:\s*\[)[^]*?(\] as \{)/,
        `$1\n${expStr},\n  $2`
    );
}

// Patch education
if (education && education.length > 0) {
    const eduStr = education.map(e => `    {
      degree: '${(e.degree || '').replace(/'/g, "\\'")}',
      institution: '${e.institution.replace(/'/g, "\\'")}',
      location: '${e.location}',
      duration: '${e.duration}',
      score: '${e.score}',
      description: '${(e.description || '').replace(/'/g, "\\'").replace(/\n/g, ' ')}',
    }`).join(',\n');
    output = output.replace(
        /(education:\s*\[)[^]*?(\],\n\n)/,
        `$1\n${eduStr},\n  $2`
    );
}

// Patch certifications
if (certifications && certifications.length > 0) {
    const certStr = certifications.map(c => `    {
      title: '${c.title.replace(/'/g, "\\'")}',
      issuer: '${c.issuer.replace(/'/g, "\\'")}',
      date: '${c.date}',
      credentialLink: '${c.credentialLink}',
      description: '${c.description}',
    }`).join(',\n');
    output = output.replace(
        /(certifications:\s*\[)[^]*?(\],\n\n)/,
        `$1\n${certStr},\n  $2`
    );
}

// Patch languages
if (languages && languages.length > 0) {
    const langStr = languages.map(l => `    { name: '${l.name}', proficiency: '${l.proficiency}' }`).join(',\n');
    output = output.replace(
        /(languages:\s*\[)[^]*?(\],)/,
        `$1\n${langStr},\n  $2`
    );
}

// ── Write updated profile.ts ──────────────────────────────────
fs.writeFileSync(profilePath, output, 'utf-8');

console.log('\n🎉 profile.ts has been updated successfully!');
console.log('   Run `npm run dev` to see your changes live.\n');

if (experience.length === 0 && !certifications && !education) {
    console.log('ℹ️  Tip: Make sure your LinkedIn export contains these CSV files:');
    console.log('   - Positions.csv       (Work Experience)');
    console.log('   - Education.csv       (Education)');
    console.log('   - Certifications.csv  (Certifications)');
    console.log('   - Skills.csv          (Skills)');
    console.log('   - Languages.csv       (Languages)\n');
}
