// Copies career-ops' scan results into src/data/careerOps.json.
// Usage: node scripts/sync-career-ops.js [path-to-career-ops]
const fs = require('fs');
const path = require('path');

const source = process.argv[2] || path.resolve(__dirname, '../../career-ops');
const pipeline = fs.readFileSync(path.join(source, 'data/pipeline.md'), 'utf8');

const offers = pipeline
    .split(/\r?\n/)
    .filter((line) => /^- \[[ x]\] https:\/\//.test(line))
    .map((line) => {
        const [first, company, title, location, ...rest] = line.slice(6).split(' | ');
        const posted = rest.find((part) => part.startsWith('posted: '));
        return {
            url: first.trim(),
            company,
            title,
            location,
            posted: posted ? posted.replace('posted: ', '') : '',
        };
    });

const out = { updated: new Date().toISOString().slice(0, 10), offers };
fs.writeFileSync(path.resolve(__dirname, '../src/data/careerOps.json'), `${JSON.stringify(out, null, 2)}\n`);
console.log(`${offers.length} offers`);
