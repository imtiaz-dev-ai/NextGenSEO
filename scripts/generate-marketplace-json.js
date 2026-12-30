import fs from 'node:fs';

const source = process.argv[2];
const output = process.argv[3];

if (!source || !output) {
  throw new Error('Usage: node scripts/generate-marketplace-json.js <source.txt> <output.json>');
}

const text = fs.readFileSync(source, 'utf8');
const domainPattern = /(?:https?:\/\/)?(?:www\.)?([a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.[a-z]{2,}(?:\.[a-z]{2,})?)/gi;
const seen = new Set();
const listings = [];

for (const chunk of text.replace(/\r/g, '').split('$')) {
  const normalizedChunk = chunk.replace(/^\s*url\s*dr\s*price\s*/i, '');
  domainPattern.lastIndex = 0;
  const match = domainPattern.exec(normalizedChunk);
  if (!match) continue;

  const remainder = normalizedChunk.slice(match.index + match[0].length);
  const metrics = remainder.match(/(\d{2})(\d{2,3})\s*$/);
  if (!metrics) continue;

  const domain = match[1].trim().toLowerCase();
  if (!domain || seen.has(domain)) continue;
  seen.add(domain);

  listings.push({
    id: `bulk-${listings.length + 1}`,
    domain,
    dr: Number(metrics[1]),
    traffic: '',
    niche: 'General',
    price: Number(metrics[2]),
    turnaround: '3-5 days',
    guestPost: true,
    linkInsertion: true,
  });
}

fs.writeFileSync(output, `${JSON.stringify(listings, null, 2)}\n`);
console.log(`Generated ${listings.length} marketplace listings.`);
