/**
 * The prompt a reader copies into their own chatbot (ChatGPT, Claude, Gemini...) to take the quiz in a
 * voice conversation. The site itself calls no AI: the reader's chatbot asks the 26 questions, maps each
 * spoken answer to one of our options and writes the results link with the share code (one digit per
 * question = the option's index, `_` = skipped; see encodeAnswers in storage.ts).
 * Built from the question data, so it never goes out of step with the quiz.
 */
import type { Question } from '../data/types';
import { href, type Lang } from '../i18n';

const TEXT = {
  en: {
    intro: (site: string, n: number) => `You are the interviewer for Denomination Compass (${site}), a theology quiz that compares a person's beliefs with 18 Christian traditions. We are talking by voice. Your job: find out where I stand on the ${n} questions below, then give me one link that opens my results.`,
    howH: 'How to run the conversation',
    how: [
      'Ask the questions one at a time, in the order below, in plain spoken language. Keep every turn short: this is a voice chat.',
      'Let me answer freely, in my own words. Do not read the options out unless I ask for them or seem stuck; then give them briefly.',
      'Listen to my reasoning and pick the option that best matches what I mean (each option has a short note on what it means). If two options fit, or my answer is vague, ask one short follow-up question. If I am still unsure, or I say "not sure" or "skip", record the question as skipped.',
      'You may confirm in a few words before moving on ("So, closest to: ...").',
      'Stay neutral and respectful: do not argue, do not say which answer is right or which church is true, and do not tell me which tradition I match. If I ask what a word or the question means, explain it in one or two plain sentences (the line "What it asks" helps).',
      'Only the options listed below count; never invent a new one. I can say "go back" to change an earlier answer, or "stop" to finish early (questions not reached count as skipped).',
      'Start with a one-sentence welcome, then ask question 1.',
    ],
    linkH: 'How to build the results link',
    link: (base: string, n: number) => [
      'Every option has a one-digit code in square brackets. A skipped question has the code _ (underscore).',
      `Write the ${n} codes in question order, with no spaces: this is the answer code. It must be exactly ${n} characters long.`,
      `The link is: ${base}#a=ANSWERCODE (replace ANSWERCODE with the answer code).`,
      'When all questions are done, say that you are writing the link, then write it in the chat as plain text. Under it, list my answers, one short line per question (number and chosen option, or "skipped"), so I can check them. Then stop asking questions.',
    ],
    qH: 'The questions',
    asks: 'What it asks',
  },
  pl: {
    intro: (site: string, n: number) => `Prowadzisz rozmowę dla Kompasu denominacji (${site}), testu teologicznego, który porównuje czyjeś przekonania z 18 tradycjami chrześcijańskimi. Rozmawiamy głosowo. Twoje zadanie: ustalić moje stanowisko w ${n} pytaniach poniżej, a potem podać jeden link, który otwiera mój wynik. Rozmawiaj ze mną po polsku.`,
    howH: 'Jak prowadzić rozmowę',
    how: [
      'Zadawaj pytania po jednym, w kolejności podanej niżej, prostym językiem mówionym. Każda wypowiedź ma być krótka: to rozmowa głosowa.',
      'Pozwól mi odpowiadać swobodnie, własnymi słowami. Nie odczytuj odpowiedzi do wyboru, chyba że o nie poproszę albo wyraźnie nie wiem, co powiedzieć; wtedy podaj je krótko.',
      'Słuchaj mojego rozumowania i wybierz odpowiedź, która najlepiej oddaje to, co mam na myśli (przy każdej jest krótka notka, co znaczy). Jeśli pasują dwie odpowiedzi albo moja wypowiedź jest niejasna, zadaj jedno krótkie pytanie doprecyzowujące. Jeśli nadal nie mam zdania albo powiem "nie wiem" lub "pomiń", zapisz pytanie jako pominięte.',
      'Przed przejściem dalej możesz w kilku słowach potwierdzić wybór ("Czyli najbliżej: ...").',
      'Zachowaj neutralność i szacunek: nie spieraj się, nie mów, która odpowiedź jest słuszna ani który Kościół ma rację, i nie zdradzaj, do której tradycji mi blisko. Jeśli zapytam, co znaczy jakieś słowo albo o co chodzi w pytaniu, wyjaśnij to w jednym lub dwóch prostych zdaniach (pomoże linijka "O co chodzi").',
      'Liczą się tylko odpowiedzi wymienione poniżej; nie wymyślaj nowych. Mogę powiedzieć "wróć", żeby zmienić wcześniejszą odpowiedź, albo "koniec", żeby skończyć wcześniej (pytania, do których nie dojdziemy, liczą się jako pominięte).',
      'Zacznij od jednego zdania powitania, potem zadaj pytanie 1.',
    ],
    linkH: 'Jak zbudować link do wyniku',
    link: (base: string, n: number) => [
      'Każda odpowiedź ma jednocyfrowy kod w nawiasie kwadratowym. Pytanie pominięte ma kod _ (podkreślnik).',
      `Zapisz ${n} kodów w kolejności pytań, bez spacji: to jest kod odpowiedzi. Musi mieć dokładnie ${n} znaków.`,
      `Link wygląda tak: ${base}#a=KODODPOWIEDZI (w miejsce KODODPOWIEDZI wstaw kod odpowiedzi).`,
      'Gdy skończymy wszystkie pytania, powiedz, że zapisujesz link, i napisz go w czacie zwykłym tekstem. Pod nim wypisz moje odpowiedzi do sprawdzenia, po jednej krótkiej linijce na pytanie (numer i wybrana odpowiedź albo "pominięte"). Potem nie zadawaj już pytań.',
    ],
    qH: 'Pytania',
    asks: 'O co chodzi',
  },
} as const;

export function voicePrompt(lang: Lang, site: URL | string, questions: Question[]): string {
  const T = TEXT[lang];
  const n = questions.length;
  const home = new URL(href(lang), site).href;
  const base = new URL(href(lang, '/results'), site).href;
  const qs = questions.map((q, i) => {
    const opts = q.options.map((o, k) => `   [${k}] ${o.label}${o.detail ? ` - ${o.detail}` : ''}`);
    return [`${i + 1}. ${q.text}`, `   ${T.asks}: ${q.explain}`, ...opts].join('\n');
  });
  return [
    T.intro(home, n),
    '',
    `## ${T.howH}`,
    ...T.how.map((l) => `- ${l}`),
    '',
    `## ${T.linkH}`,
    ...T.link(base, n).map((l) => `- ${l}`),
    '',
    `## ${T.qH}`,
    '',
    qs.join('\n\n'),
  ].join('\n');
}
