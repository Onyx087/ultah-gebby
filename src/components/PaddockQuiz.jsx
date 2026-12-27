import { useState } from 'react';

const QUESTIONS = [
  {
    id: 'q1',
    tag: 'Q01 // GRID IDENTITY',
    question:
      'Saat kucing menjatuhkan gelas dari meja sambil menatap tajam, reaksi paling mirip pembalap mana?',
    options: [
      {
        key: 'A',
        label: 'Oscar Piastri — tetap datar dan tenang seolah tidak terjadi apa-apa',
        correct: true,
        reply: 'Copy, understood. Cool as Piastri after a clean overtake.',
      },
      {
        key: 'B',
        label: 'Panik dan langsung minta virtual safety car',
        correct: false,
        reply: 'Box, box. We need to review that telemetry carefully.',
      },
      {
        key: 'C',
        label: 'Langsung pura-pura tidur di garasi',
        correct: false,
        reply: 'Interesting strategy. Definitely not on the optimum lap.',
      },
    ],
  },
  {
    id: 'q2',
    tag: 'Q02 // NUMBER CHECK',
    question: 'Berapa total gabungan nomor balap George Russell dan Oscar Piastri?',
    options: [
      {
        key: 'A',
        label: '121',
        correct: false,
        reply: 'Negative. Check your delta on the steering wheel.',
      },
      {
        key: 'B',
        label: '144',
        correct: true,
        reply: 'Spot on. 63 plus 81 equals 144. Good pace.',
      },
      {
        key: 'C',
        label: '138',
        correct: false,
        reply: 'Copy. That math is slightly off the racing line.',
      },
    ],
  },
  {
    id: 'q3',
    tag: 'Q03 // PODIUM PROTOCOL',
    question: 'Apa pose wajib sebelum masuk tikungan perayaan ulang tahun ke-21 ala GR63?',
    options: [
      {
        key: 'A',
        label: 'Sembunyi di balik helm sepanjang sore',
        correct: false,
        reply: 'We are checking... maybe on the next stint.',
      },
      {
        key: 'B',
        label: 'Lari kecil ke pit wall sambil bawa snack kucing',
        correct: false,
        reply: 'Not quite. Stay focused on the chicane ahead.',
      },
      {
        key: 'C',
        label: 'T-pose simetris dengan penuh keyakinan',
        correct: true,
        reply: 'Blimey, textbook execution. Iconic T-pose cleared for launch.',
      },
    ],
  },
];

export default function PaddockQuiz() {
  const [answers, setAnswers] = useState({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUESTIONS.reduce((acc, q) => {
    const picked = answers[q.id];
    const opt = q.options.find((o) => o.key === picked);
    return acc + (opt?.correct ? 1 : 0);
  }, 0);

  const allDone = answeredCount === QUESTIONS.length;

  const handlePick = (qId, optKey) => {
    if (answers[qId]) return;
    setAnswers((prev) => ({ ...prev, [qId]: optKey }));
  };

  const handleReset = () => setAnswers({});

  return (
    <section id="quiz" className="py-11 md:py-16 border-b border-line">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] items-baseline gap-1.5 lg:gap-4 pb-3.5 border-b border-ink mb-8">
          <span className="font-mono text-[0.75rem] tracking-[0.06em] uppercase font-semibold text-accent">
            05 // STRATEGY CHECK
          </span>
          <h2 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.94] text-[clamp(2rem,4.5vw,2.85rem)]">
            PADDOCK &amp; PURR QUIZ
          </h2>
          <p className="font-mono text-[0.75rem] tracking-[0.06em] uppercase text-muted">
            3 QUESTIONS &mdash; NO FIA APPEAL
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_0.65fr] gap-7 items-start">
          <div className="flex flex-col gap-[18px]">
            {QUESTIONS.map((q) => {
              const pickedKey = answers[q.id];
              const pickedOpt = q.options.find((o) => o.key === pickedKey);
              const isAnswered = Boolean(pickedKey);

              return (
                <article
                  key={q.id}
                  className="border border-ink rounded-[3px] bg-paper p-5"
                >
                  <div className="flex justify-between pb-2.5 border-b border-line mb-3.5 font-mono text-[0.72rem] tracking-[0.06em] uppercase text-muted">
                    <span>{q.tag}</span>
                    <span className={isAnswered ? 'text-accent font-semibold' : ''}>
                      {isAnswered ? (pickedOpt?.correct ? 'VERIFIED' : 'REVIEWED') : 'UNANSWERED'}
                    </span>
                  </div>

                  <h3 className="text-[1.05rem] font-semibold leading-[1.4] mb-4">
                    {q.question}
                  </h3>

                  <div className="flex flex-col gap-2">
                    {q.options.map((opt) => {
                      const isPicked = pickedKey === opt.key;
                      const showCorrect = isAnswered && opt.correct;
                      const showWrong = isAnswered && isPicked && !opt.correct;

                      let btnClasses =
                        'border-line bg-paper text-ink hover:border-ink hover:bg-surface';
                      let keyClasses = 'border-ink text-ink';

                      if (showCorrect) {
                        btnClasses = 'border-accent bg-accent text-accent-contrast';
                        keyClasses = 'border-accent-contrast text-accent-contrast';
                      } else if (showWrong) {
                        btnClasses = 'border-ink bg-surface text-muted';
                        keyClasses = 'border-ink bg-ink text-paper';
                      }

                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handlePick(q.id, opt.key)}
                          className={`flex items-center gap-3 w-full text-left border rounded-[3px] px-3 py-2.5 text-[0.92rem] transition-colors cursor-pointer disabled:cursor-default ${btnClasses}`}
                        >
                          <span
                            className={`grid place-items-center w-6 h-6 shrink-0 border rounded-[2px] font-mono text-[0.72rem] font-semibold ${keyClasses}`}
                          >
                            {opt.key}
                          </span>
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-3 min-h-[1.1em] font-mono text-[0.72rem] tracking-[0.04em] text-accent-secondary" aria-live="polite">
                    {pickedOpt ? `RADIO: "${pickedOpt.reply}"` : ''}
                  </p>
                </article>
              );
            })}
          </div>

          <aside className="lg:sticky lg:top-[88px] border border-ink rounded-[3px] bg-surface p-5">
            <span className="font-mono text-[0.65rem] tracking-[0.06em] uppercase text-muted">
              SCRUTINEERING STATUS
            </span>
            <p className="font-display font-extrabold text-[3.4rem] leading-none mt-2 mb-1">
              {correctCount} / {QUESTIONS.length}
            </p>
            <p className="font-mono text-[0.68rem] tracking-[0.06em] uppercase text-muted mb-4">
              {allDone
                ? 'ALL SECTORS COMPLETED'
                : `${QUESTIONS.length - answeredCount} QUESTION(S) LEFT`}
            </p>

            {allDone && (
              <div className="border-2 border-accent text-accent p-3 rounded-[2px] text-center flex flex-col gap-1 mb-4 -rotate-3">
                <span className="font-display font-extrabold text-[1.65rem] leading-none">
                  P1 &mdash; CERTIFIED
                </span>
                <span className="font-mono text-[0.7rem] tracking-[0.06em] uppercase">
                  GEBBY // SEASON 21
                </span>
              </div>
            )}

            {answeredCount > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="border border-ink rounded-[3px] bg-transparent text-ink px-3.5 py-2 font-mono text-[0.7rem] font-medium tracking-[0.07em] uppercase hover:bg-paper transition-colors cursor-pointer"
              >
                RESET QUIZ
              </button>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
