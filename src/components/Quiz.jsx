import React, { useState, useEffect, useCallback, useRef } from 'react';
import { QUESTIONS, ANSWER_OPTIONS, ESSAY_PROMPTS } from '../data/questions.js';
import LovePuzzle from './LovePuzzle.jsx';

export default function Quiz({
  role,
  playerName,
  partnerName,
  initialAnswers = {},
  initialEssay = '',
  onChangeDraft,
  onComplete,
  onExit,
}) {
  const firstUnanswered = QUESTIONS.findIndex((q) => !initialAnswers[q.id]);
  const [step, setStep] = useState(firstUnanswered === -1 ? QUESTIONS.length : firstUnanswered);
  const [answers, setAnswers] = useState(initialAnswers);
  const [essay, setEssay] = useState(initialEssay);
  const [latestIndex, setLatestIndex] = useState(-1);
  const advanceTimer = useRef(null);

  const isEssayStep = step === QUESTIONS.length;
  const currentQuestion = QUESTIONS[step];
  const answeredCount = QUESTIONS.reduce((acc, q) => acc + (answers[q.id] ? 1 : 0), 0);
  const allQuestionsDone = answeredCount === QUESTIONS.length;

  useEffect(() => {
    onChangeDraft?.({ answers, essay });
  }, [answers, essay, onChangeDraft]);

  useEffect(() => {
    return () => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
    };
  }, []);

  const handleSelect = useCallback(
    (value) => {
      if (!currentQuestion) return;
      const qIdx = step;
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
      setLatestIndex(qIdx);

      if (advanceTimer.current) clearTimeout(advanceTimer.current);
      advanceTimer.current = setTimeout(() => {
        setStep((prev) => {
          if (prev !== qIdx) return prev;
          return Math.min(QUESTIONS.length, prev + 1);
        });
      }, 360);
    },
    [currentQuestion, step]
  );

  // Keyboard shortcuts: 1/2/3 to answer, left/right arrow to navigate
  useEffect(() => {
    if (isEssayStep) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === '1') handleSelect('setuju');
      if (e.key === '2') handleSelect('belum');
      if (e.key === '3') handleSelect('tidak');
      if (e.key === 'ArrowLeft') setStep((s) => Math.max(0, s - 1));
      if (e.key === 'ArrowRight' && answers[currentQuestion?.id]) {
        setStep((s) => Math.min(QUESTIONS.length, s + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isEssayStep, handleSelect, answers, currentQuestion]);

  const handleFinish = (e) => {
    e.preventDefault();
    if (!allQuestionsDone) {
      const missingIdx = QUESTIONS.findIndex((q) => !answers[q.id]);
      if (missingIdx !== -1) setStep(missingIdx);
      return;
    }
    onComplete({ answers, essay: essay.trim() });
  };

  const roleLabel = role === '1' ? 'Pihak 1' : 'Pihak 2';
  const showCustomName = playerName && playerName !== roleLabel;

  return (
    <main className="quiz-shell">
      <div className="quiz-sticky-head">
        <header className="quiz-topbar">
          <button type="button" className="btn-ghost topbar-back" onClick={onExit}>
            ← Kembali
          </button>
          <div className="quiz-role-badge">
            <span className="dot" />
            <span className="role-badge-text">
              {showCustomName ? `${roleLabel} · ${playerName}` : roleLabel}
              {role === '2' && partnerName ? ` & ${partnerName}` : ''}
            </span>
          </div>
          <div className="quiz-step-label">
            {isEssayStep ? 'Esai' : `${step + 1}/${QUESTIONS.length}`}
          </div>
        </header>

        <div className="progress-track" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ width: `${((answeredCount + (isEssayStep && essay.trim() ? 1 : 0)) / 41) * 100}%` }}
          />
        </div>
      </div>

      <div className="quiz-layout">
        {/* Sticky heart puzzle companion — always visible on mobile & desktop */}
        <aside className="quiz-puzzle-panel" aria-label="Progres puzzle hati">
          <LovePuzzle
            filledCount={answeredCount}
            essayDone={isEssayStep && essay.trim().length > 0}
            latestIndex={latestIndex}
            size="md"
          />
          <p className="puzzle-tip">
            {isEssayStep
              ? 'Tulis ceritamu untuk menyalakan segel tengah puzzle.'
              : 'Setiap jawaban menambah 1 keping puzzle hati hingga utuh.'}
          </p>
        </aside>

        {/* Question or Essay card */}
        <section className="quiz-card-wrap">
          {!isEssayStep ? (
            <article key={currentQuestion.id} className="quiz-card fade-slide">
              <div className="q-meta">
                <span className="q-chip">{currentQuestion.category}</span>
                <span className="q-number">#{String(currentQuestion.id).padStart(2, '0')}</span>
              </div>

              <h2 className="q-text">{currentQuestion.text}</h2>

              <div className="answer-group" role="radiogroup" aria-label="Pilihan jawaban">
                {ANSWER_OPTIONS.map((opt) => {
                  const selected = answers[currentQuestion.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={`answer-btn answer-${opt.value} ${selected ? 'selected' : ''}`}
                      onClick={() => handleSelect(opt.value)}
                    >
                      <span className="answer-key">{opt.key}</span>
                      <span className="answer-label">{opt.label}</span>
                      <span className="answer-check" aria-hidden="true">
                        {selected ? '♥' : '○'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="quiz-nav">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                >
                  ← Sebelumnya
                </button>
                <span className="kbd-hint">Shortcut keyboard: 1 · 2 · 3</span>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setStep((s) => Math.min(QUESTIONS.length, s + 1))}
                  disabled={!answers[currentQuestion.id]}
                >
                  {step === QUESTIONS.length - 1 ? 'Lanjut ke Esai →' : 'Berikutnya →'}
                </button>
              </div>
            </article>
          ) : (
            <form className="quiz-card essay-card fade-slide" onSubmit={handleFinish}>
              <div className="q-meta">
                <span className="q-chip">Keping ke-41 · Esai</span>
                <span className="q-number">40/40 selesai</span>
              </div>

              <h2 className="q-text">Ceritakan isi hatimu</h2>

              <p className="essay-lead">Kamu bisa bercerita tentang:</p>
              <ul className="essay-prompts">
                {ESSAY_PROMPTS.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              <textarea
                className="essay-input"
                rows={6}
                maxLength={1200}
                placeholder="Tulis dengan jujur dan santai di sini... (akan muncul di raport bersama)"
                value={essay}
                onChange={(e) => setEssay(e.target.value)}
              />
              <div className="essay-meta">
                <span>{essay.length} / 1200 karakter</span>
                <span>Boleh dikosongkan jika belum ingin bercerita</span>
              </div>

              <div className="quiz-nav essay-nav">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setStep(QUESTIONS.length - 1)}
                >
                  ← Cek Soal 40
                </button>
                <button type="submit" className="btn btn-primary btn-lg">
                  {role === '1'
                    ? 'Lengkapi Puzzle & Buat Kode ♥'
                    : 'Lengkapi Puzzle & Buka Raport ♥'}
                </button>
              </div>
            </form>
          )}

          {/* Compact jump dots for quick review */}
          <div className="jump-strip" aria-label="Navigasi cepat pertanyaan">
            {QUESTIONS.map((q, idx) => {
              const done = Boolean(answers[q.id]);
              const active = idx === step;
              return (
                <button
                  key={q.id}
                  type="button"
                  title={`Soal ${q.id}`}
                  className={`jump-dot ${done ? 'done' : ''} ${active ? 'active' : ''}`}
                  onClick={() => setStep(idx)}
                  aria-label={`Ke soal ${q.id}${done ? ' (sudah dijawab)' : ''}`}
                />
              );
            })}
            <button
              type="button"
              title="Esai"
              className={`jump-dot jump-essay ${isEssayStep ? 'active' : ''} ${essay.trim() ? 'done' : ''}`}
              onClick={() => setStep(QUESTIONS.length)}
              aria-label="Ke bagian esai"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
