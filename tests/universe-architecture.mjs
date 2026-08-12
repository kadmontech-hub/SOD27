import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const [views,content,store,ui,scene,styles,pkg,sw]=await Promise.all([
  readFile(new URL('../public/js/views.js',import.meta.url),'utf8'),
  readFile(new URL('../public/js/content.js',import.meta.url),'utf8'),
  readFile(new URL('../public/js/store.js',import.meta.url),'utf8'),
  readFile(new URL('../public/js/ui.js',import.meta.url),'utf8'),
  readFile(new URL('../public/js/hub-scene.js',import.meta.url),'utf8'),
  readFile(new URL('../public/styles.css',import.meta.url),'utf8'),
  readFile(new URL('../package.json',import.meta.url),'utf8'),
  readFile(new URL('../public/sw.js',import.meta.url),'utf8'),
]);
assert.match(pkg,/"version": "3\.5\.0"/);
assert.match(scene,/slug:'habits'.*visualKey:'habits'/);
assert.doesNotMatch(scene,/slug:'sod'.*visualKey:'hubTalkIcon'/);
assert.match(scene,/this\.core=\{slug:'__orb',title:'Hablar con SØD'/);
assert.match(content,/destination:'\/habitos'/);
assert.match(content,/title:'Dashboard'/);
for(const token of ['data-library-mode="events"','function habitsView','data-habits-tab="tracker"','data-habits-tab="routine"','data-habits-tab="goals"','function dashboardView','data-dashboard-tab="metrics"','data-dashboard-tab="dreams"','data-dashboard-tab="community"','function toolsView','data-tools-tab="settings"','data-tools-tab="navigation"','data-tools-tab="subscription"','seed-v35','data-seed-market-tab=\"market\"','data-seed-market-tab=\"treasures\"']) assert.match(views,new RegExp(token.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
for(const token of ['habitSystem','mediaProgress','visionBoard','subscription','hubHelpSeen']) assert.match(store,new RegExp(token));
assert.match(ui,/href=\"\/tools\"/);
assert.match(styles,/SØD V3\.3\.0 — UNIVERSE ARCHITECTURE ITERATION/);
assert.match(styles,/SØD V3\.3\.1 — RUNTIME STABLE/);
assert.match(styles,/SØD V3\.4\.0 — HÁBITOS \/ LOOP DIARIO/);
assert.match(views,/if\(state\(\)\.onboarding\.completed&&!state\(\)\.onboarding\.hubHelpSeen\)/);
assert.match(views,/mediaProgress\.videosSeen/);
assert.match(views,/eventsAttended/);
assert.match(sw,/sod-shell-v3\.5\.0-seeds-marketplace/);
console.log('Universe architecture tests passed: OUN support, Library Events, Seeds Marketplace, Habits, Dashboard and Tools');
