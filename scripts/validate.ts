/**
 * Data sanity check. Run: npm run validate
 * 1. Every stance references real options; every question has a stance.
 * 2. Each tradition, answering with its own top options, ranks itself #1.
 */
import { denominations } from '../src/data/denominations';
import { questions } from '../src/data/questions';
import { rankAll, idealAnswers } from '../src/lib/scoring';

let failures = 0;

for (const d of denominations) {
  for (const q of questions) {
    const st = d.stances[q.id];
    if (!st) { console.log(`MISSING ${d.id}.${q.id}`); failures++; continue; }
    for (const k of Object.keys(st)) {
      if (!q.options.some((o) => o.id === k)) { console.log(`BAD OPTION ${d.id}.${q.id}.${k}`); failures++; }
    }
  }
  const r = rankAll(denominations, questions, idealAnswers(d, questions));
  const self = r.find((x) => x.id === d.id)!;
  const rank = r.indexOf(self) + 1;
  const next = r.find((x) => x.id !== d.id)!;
  const ok = rank === 1;
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${d.id.padEnd(15)} self ${String(self.percent).padStart(3)}%  rank ${rank}  next: ${next.id} ${next.percent}%`);
}

process.exit(failures ? 1 : 0);
