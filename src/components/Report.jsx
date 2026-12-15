import React, { useMemo, useState } from 'react';
import LovePuzzle from './LovePuzzle.jsx';
import { ANSWER_LABEL } from '../data/questions.js';
import { computeCompatibility } from '../utils/codec.js';

const FILTER_OPTIONS = [
  { key: 'all', label: 'Semua' },
  { key: 'same', label: 'Sepakat' },
  { key: 'discuss', label: 'Perlu Diskusi' },
  { key: 'diff', label: 'Berbeda' },
];

const STATUS_LABEL = {
  same: 'Sepakat',
  discuss: 'Perlu Diskusi',
  diff: 'Berbeda',
};

export default function Report({ first, second, onRestart }) {
  const [filter, setFilter] = useState('all');
  const [copied, setCopied] = useState(false);

  const result = useMemo(
    () => computeCompatibility(first.answers, second.answers),
    [first.answers, second.answers]
  );

  const filteredItems = useMemo(() => {
    if (filter === 'all') return result.items;
    return result.items.filter((item) => item.status === filter);
  }, [result.items, filter]);

  const formattedDate = useMemo(
    () =>
      new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date()),
    []
  );

  const handleCopySummary = async () => {
    const text = [
      `Raport Hubungan: ${first.name} & ${second.name}`,
      `Skor Keselarasan: ${result.score}% (${result.verdict.title})`,
      `Sepakat: ${result.sameCount} | Perlu Diskusi: ${result.discussCount} | Berbeda: ${result.diffCount}`,
      '',
      'Dibuat dengan Raport Hubungan',
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore if clipboard blocked
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="report-page">
      <header className="report-header">
        <div className="report-brand-row">
          <span className="eyebrow">Raport Hubungan • {formattedDate}</span>
          <div className="report-actions-top no-print">
            <button type="button" className="btn btn-outline btn-sm" onClick={handleCopySummary}>
              {copied ? 'Ringkasan Tersalin ✓' : 'Salin Ringkasan'}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => window.print()}>
              Cetak / Simpan PDF
            </button>
            <button type="button" className="btn-ghost" onClick={onRestart}>
              Main Lagi
            </button>
          </div>
        </div>

        <div className="report-hero">
          <div className="report-puzzle">
            <LovePuzzle filledCount={40} essayDone={true} size="md" showCaption={false} />
          </div>

          <div className="report-score-block">
            <p className="couple-names">
              {first.name} <span>&amp;</span> {second.name}
            </p>
            <div className="score-row">
              <span className="score-number">{result.score}%</span>
              <span className="verdict-pill">{result.verdict.badge}</span>
            </div>
            <h1 className="verdict-title">{result.verdict.title}</h1>
            <p className="verdict-summary">{result.verdict.summary}</p>
          </div>
        </div>
      </header>

      <section className="stat-grid" aria-label="Ringkasan jawaban">
        <div className="stat-card stat-same">
          <span className="stat-num">{result.sameCount}</span>
          <span className="stat-label">Sepakat (Sama)</span>
        </div>
        <div className="stat-card stat-discuss">
          <span className="stat-num">{result.discussCount}</span>
          <span className="stat-label">Perlu Diskusi (1 Belum Pasti)</span>
        </div>
        <div className="stat-card stat-diff">
          <span className="stat-num">{result.diffCount}</span>
          <span className="stat-label">Berbeda Pendapat</span>
        </div>
      </section>

      <section className="report-section">
        <h2 className="section-title">Keselarasan per Aspek</h2>
        <div className="category-list">
          {result.categories.map((cat) => (
            <div key={cat.category} className="category-row">
              <div className="category-info">
                <span className="category-name">{cat.category}</span>
                <span className="category-score">{cat.score}%</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${cat.score}%` }} />
              </div>
              <div className="category-sub">
                {cat.same} sepakat · {cat.discuss} belum pasti · {cat.diff} berbeda
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="report-section">
        <h2 className="section-title">Cerita dari Hati</h2>
        <div className="essay-compare">
          <article className="essay-box">
            <div className="essay-author">{first.name} (Pihak 1)</div>
            <p className="essay-body">
              {first.essay ? first.essay : <em>Belum menuliskan cerita.</em>}
            </p>
          </article>
          <article className="essay-box">
            <div className="essay-author">{second.name} (Pihak 2)</div>
            <p className="essay-body">
              {second.essay ? second.essay : <em>Belum menuliskan cerita.</em>}
            </p>
          </article>
        </div>
      </section>

      <section className="report-section">
        <div className="compare-head">
          <h2 className="section-title">Perbandingan 40 Jawaban</h2>
          <div className="filter-pills no-print" role="tablist" aria-label="Filter jawaban">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={filter === opt.key}
                className={`filter-pill ${filter === opt.key ? 'active' : ''}`}
                onClick={() => setFilter(opt.key)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="compare-list">
          {filteredItems.map((item) => (
            <article key={item.id} className={`compare-item status-${item.status}`}>
              <div className="compare-top">
                <div className="compare-meta">
                  <span className="compare-num">#{String(item.id).padStart(2, '0')}</span>
                  <span className="compare-cat">{item.category}</span>
                </div>
                <span className={`status-badge badge-${item.status}`}>
                  <span className="status-dot" aria-hidden="true" />
                  {STATUS_LABEL[item.status]}
                </span>
              </div>
              <p className="compare-question">{item.text}</p>
              <div className="compare-answers">
                <div className="ans-col">
                  <span className="ans-who">{first.name}</span>
                  <span className={`ans-val val-${item.a1}`}>{ANSWER_LABEL[item.a1]}</span>
                </div>
                <div className="ans-col">
                  <span className="ans-who">{second.name}</span>
                  <span className={`ans-val val-${item.a2}`}>{ANSWER_LABEL[item.a2]}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="report-footer no-print">
        <button type="button" className="btn btn-primary" onClick={() => window.print()}>
          Cetak / Simpan sebagai PDF
        </button>
        <button type="button" className="btn btn-outline" onClick={onRestart}>
          Mulai Sesi Baru
        </button>
      </footer>
    </main>
  );
}
