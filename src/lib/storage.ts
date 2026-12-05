import type { Answers } from '../data/types';

const KEY_PROGRESS = 'dc:progress:v1';
const KEY_HISTORY = 'dc:history:v1';

export interface Progress {
  answers: Answers;
  index: number;
  updatedAt: number;
}

export interface HistoryEntry {
  answers: Answers;
  topId: string;
  topPercent: number;
  finishedAt: number;
}

function read<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable - app still works for this session */
  }
}

export const loadProgress = () => read<Progress>(KEY_PROGRESS);
export const saveProgress = (p: Progress) => write(KEY_PROGRESS, p);
export const clearProgress = () => {
  try { localStorage.removeItem(KEY_PROGRESS); } catch { /* noop */ }
};

export const loadHistory = () => read<HistoryEntry[]>(KEY_HISTORY) ?? [];
export function pushHistory(entry: HistoryEntry) {
  const list = loadHistory();
  list.unshift(entry);
  write(KEY_HISTORY, list.slice(0, 10));
}
export const latestResult = () => loadHistory()[0] ?? null;
export function clearHistory() {
  try { localStorage.removeItem(KEY_HISTORY); } catch { /* noop */ }
}

/** Encode answers into a compact, shareable URL hash: one char per question. */
export function encodeAnswers(answers: Answers, order: { id: string; options: { id: string }[] }[]) {
  return order
    .map((q) => {
      const a = answers[q.id];
      if (!a || a === 'skip') return '_';
      const i = q.options.findIndex((o) => o.id === a);
      return i < 0 ? '_' : String(i);
    })
    .join('');
}

export function decodeAnswers(code: string, order: { id: string; options: { id: string }[] }[]): Answers | null {
  // Older links may be shorter (questions are only ever appended): missing answers count as skipped.
  if (!code || code.length > order.length || !/^[0-9_]+$/.test(code)) return null;
  code = code.padEnd(order.length, '_');
  const out: Answers = {};
  order.forEach((q, i) => {
    const c = code[i];
    if (c === '_') { out[q.id] = 'skip'; return; }
    const opt = q.options[Number(c)];
    out[q.id] = opt ? opt.id : 'skip';
  });
  return out;
}
