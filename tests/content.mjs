import assert from 'node:assert/strict';
import {chapters,questions,core,archivedQuestions,allQuestions,testQuestions,correct,blank,earned,shop,spent,parseNumber,chapterRoute} from '../public/course.mjs';
import {coreGlossary,futureGlossary} from '../public/glossary.mjs';
assert.equal(new Set(allQuestions.map(q=>q.id)).size,allQuestions.length);
assert.equal(core.length,72);assert.equal(questions.length,78);assert.equal(testQuestions.length,8);
assert.deepEqual([1,2,3].map(a=>core.filter(q=>q.afb===a).length),[18,36,18]);
for(const ch of chapters)for(const a of [1,2,3])assert.ok(ch.questions.filter(q=>!q.bonus&&q.afb===a).length>=2);
for(const q of allQuestions){assert.ok(q.p&&q.solution);if(q.bonus)assert.ok(q.afb>=2);if(q.type==='free')continue;const a=q.type==='match'?q.pairs.map(x=>x[1]):q.answer;assert.ok(correct(q,a),q.id);assert.equal(correct(q, q.type==='number'?'':q.type==='single'?'unbekannt':[]),false,q.id);if(q.type==='single')assert.ok(q.options.includes(q.answer));if(q.type==='multi')assert.ok(q.answer.every(a=>q.options.includes(a)));if(q.type==='match'&&q.options)assert.ok(a.every(v=>q.options.includes(v)));}
assert.equal(parseNumber('12.000 €'),12000);assert.equal(parseNumber('50,00 %'),50);assert.equal(parseNumber(''),NaN);assert.equal(earned(blank()),0);assert.equal(spent(blank()),0);assert.equal(new Set(shop.map(x=>x.id)).size,shop.length);
const find=id=>allQuestions.find(q=>q.id===id);
const release='Innenfinanzierung durch Kapitalfreisetzung';
for(const id of ['c7-7','c5-3-v13','c5-4-v13','c9-6-v13']){assert.equal(find(id).answer,release);assert.ok(!correct(find(id),'Innen- und Eigenfinanzierung'));}
for(const id of ['c1-2','c9-1']){const q=find(id),answers=q.pairs.map(p=>p[1]);assert.equal(answers.length,6);assert.deepEqual(answers.slice(-2),[release,release]);assert.ok(!correct(q,[...answers.slice(0,4),'Innen- und Eigenfinanzierung','Innen- und Eigenfinanzierung']));assert.ok(!correct(q,answers.slice(0,4)));}
assert.ok(find('c5-8').solution.includes('2.000 €'));
assert.ok(find('c9-12').solution.includes(release));
assert.equal(chapters.length,2);
assert.deepEqual(chapters.map(c=>c.title),['Finanzierungsarten unterscheiden und zuordnen','Finanzierungsarten beurteilen']);
assert.deepEqual(chapters.map(c=>c.questions.length),[44,34]);
for(const id of ['c2','c3','c4','c5','c6','c8'])assert.equal(chapterRoute(id),'c1');assert.equal(chapterRoute('c9'),'c7');
for(const ch of chapters)assert.deepEqual(ch.questions,ch.sections.flatMap(s=>s.questions));
assert.deepEqual(chapters[1].sections.at(-1).questions,testQuestions);
assert.ok(chapters[1].sections.at(-1).test);
assert.ok(archivedQuestions.length>34);
const futurePattern=/Disagio|Effektivzins|Annuität|Ratentilgung|Fälligkeitsdarlehen|Tilgungsplan|Sicherungsübereignung|Grundschuld|Hypothek|Bürgschaft|\bSkonto\b/iu;
for(const q of questions)assert.ok(!futurePattern.test(q.p+' '+JSON.stringify(q.options)+' '+JSON.stringify(q.pairs)),q.id);
for(const term of ['Kontokorrentkredit','Lieferantenkredit','Disagio','Effektivzins','Annuitätendarlehen','Ratentilgungsdarlehen','Fälligkeitsdarlehen','Grundschuld','Hypothek','Bürgschaft','Blankokredit','Sicherungsübereignung','Verpfändung','Skonto','Tilgungsplan'])assert.ok(futureGlossary.some(([t])=>t.includes(term)),term);
console.log('78 aktive Aufgaben, 72 regulär, 6 Bonus, 8 Testaufgaben; 2 Kapitel; AFB 18/36/18; alle Lösungsschlüssel, Kapitalfreisetzung, Abgrenzung Darlehen und Glossar geprüft.');
