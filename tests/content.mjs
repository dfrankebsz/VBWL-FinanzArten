import assert from 'node:assert/strict';
import {chapters,questions,core,correct,blank,earned,shop,spent,parseNumber,chapterRoute} from '../public/course.mjs';
assert.equal(new Set(questions.map(q=>q.id)).size,questions.length);
assert.equal(core.length,104);assert.equal(questions.length,112);
assert.deepEqual([1,2,3].map(a=>core.filter(q=>q.afb===a).length),[26,52,26]);
for(const ch of chapters)for(const a of [1,2,3])assert.ok(ch.questions.filter(q=>!q.bonus&&q.afb===a).length>=2);
for(const q of questions){assert.ok(q.p&&q.solution);if(q.bonus)assert.ok(q.afb>=2);if(q.type==='free')continue;const a=q.type==='match'?q.pairs.map(x=>x[1]):q.answer;assert.ok(correct(q,a),q.id);assert.equal(correct(q, q.type==='number'?'':q.type==='single'?'unbekannt':[]),false,q.id);if(q.type==='single')assert.ok(q.options.includes(q.answer));if(q.type==='multi')assert.ok(q.answer.every(a=>q.options.includes(a)));}
assert.equal(parseNumber('12.000 €'),12000);assert.equal(parseNumber('50,00 %'),50);assert.equal(parseNumber(''),NaN);assert.equal(earned(blank()),0);assert.equal(spent(blank()),0);assert.equal(new Set(shop.map(x=>x.id)).size,shop.length);
console.log('112 Aufgaben, 104 regulär, AFB-Verteilung und alle automatischen Lösungsschlüssel geprüft.');

// Regression: the former classification must never be accepted as a current solution.
const find=id=>questions.find(q=>q.id===id);
const release='Innenfinanzierung durch Kapitalfreisetzung';
assert.equal(find('c7-7').answer,release);
assert.ok(correct(find('c7-7'),release));
assert.ok(!correct(find('c7-7'),'Innen- und Eigenfinanzierung'));
for(const id of ['c1-2','c9-1']){
 const q=find(id),answers=q.pairs.map(p=>p[1]);
 assert.equal(answers.length,6);
 assert.deepEqual(answers.slice(-2),[release,release]);
 assert.ok(!correct(q,[...answers.slice(0,4),'Innen- und Eigenfinanzierung','Innen- und Eigenfinanzierung']));
 assert.ok(!correct(q,answers.slice(0,4)));
}
assert.ok(find('c5-8').solution.includes('2.000 €'));
assert.ok(find('c9-12').solution.includes(release));
console.log('Neue Systematik: Kapitalfreisetzung und Ablehnung der alten Zuordnungen geprüft.');

assert.equal(chapters.length,5);
assert.equal(chapterRoute('c3'),'c2');assert.equal(chapterRoute('c6'),'c4');assert.equal(chapterRoute('c8'),'c2');
assert.equal(chapters.find(c=>c.id==='c7').questions.filter(q=>!q.bonus).length,24);
for(const ch of chapters)assert.deepEqual(ch.questions,ch.sections.flatMap(s=>s.questions));
assert.equal(questions.filter(q=>q.id.startsWith('extra-')).length,16);
console.log('Fünf Kapitel, stabile Aufgaben-IDs und 16 neue Aufgaben geprüft.');
