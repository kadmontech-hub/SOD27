import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { elementSeedMarket,seedRarities,seedElements,seedTreasureIds,getMarketSeed } from '../public/js/seed-market-data.js';

const [views,styles,pkg,sw]=await Promise.all([
  readFile(new URL('../public/js/views.js',import.meta.url),'utf8'),
  readFile(new URL('../public/styles.css',import.meta.url),'utf8'),
  readFile(new URL('../package.json',import.meta.url),'utf8'),
  readFile(new URL('../public/sw.js',import.meta.url),'utf8'),
]);

assert.match(pkg,/"version": "3\.5\.0"/);
assert.match(sw,/sod-shell-v3\.5\.0-seeds-marketplace/);
assert.match(sw,/seed-market-data\.js/);
assert.equal(elementSeedMarket.length,165);
assert.equal(new Set(elementSeedMarket.map(item=>item.id)).size,165);
assert.equal(seedElements.length,5);
assert.deepEqual(seedElements.map(item=>item.key),['tierra','agua','viento','fuego','eter']);
for(const element of seedElements) assert.equal(elementSeedMarket.filter(item=>item.element===element.key).length,33,`${element.label} must have 33 Seeds`);
assert.deepEqual(seedRarities.map(item=>item.label),['Común','Infrecuente','Rara','Épica','Legendaria','Fundacional']);
const rarityCounts=Object.fromEntries(seedRarities.map(r=>[r.key,elementSeedMarket.filter(item=>item.rarity===r.key).length]));
assert.deepEqual(rarityCounts,{comun:70,infrecuente:40,rara:25,epica:15,legendaria:10,fundacional:5});
assert.equal(seedTreasureIds.length,8);
assert.ok(seedTreasureIds.every(id=>getMarketSeed(id)?.treasure));
assert.ok(elementSeedMarket.every(item=>item.collection==='elementos'&&item.edition==='Genesis'));
assert.ok(elementSeedMarket.every(item=>item.resonance>=0&&item.resonance<=999));
assert.match(views,/data-seed-market-tab="market"/);
assert.match(views,/data-seed-market-tab="treasures"/);
assert.match(views,/name="seed-rarity"/);
assert.match(views,/name="seed-element"/);
assert.match(views,/name="seed-status"/);
assert.match(views,/seed-resonance-filter/);
assert.match(views,/data-compare-seed/);
assert.match(views,/data-toggle-market-seed/);
assert.match(views,/Video canónico · Próximamente/);
assert.doesNotMatch(views,/PRECIO \(SØD\)|12,450|12\.450|wallet/i);
assert.match(styles,/SØD V3\.5\.0 — Semillas Marketplace \/ Elementos Genesis/);
assert.match(styles,/\.seed-v35-grid/);
assert.match(styles,/\.seed-v35-treasure-feature/);
assert.match(styles,/\.seed-v35-detail/);
assert.match(styles,/prefers-reduced-motion/);
console.log('Seeds V3.5 tests passed: 165 Genesis Seeds, corrected five-element taxonomy, canonical rarity system, Mercado/Tesoros, filters, compare and discovery states');
