import React, { useState, useEffect } from 'react';
import LovePuzzle from './LovePuzzle.jsx';
import { decodeSubmission } from '../utils/codec.js';

export default function Landing({
  initialCode = '',
  firstCompleted = false,
  onStartFirst,
  onStartSecond,
}) {
  const [role, setRole] = useState(initialCode || firstCompleted ? '2' : '1');
  const [name, setName] = useState('');
  const [code, setCode] = useState(initialCode);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialCode) {
      setRole('2');
      setCode(initialCode);
    }
  }, [initialCode]);

  const handleCodeChange = (e) => {
    // Allow digits only so key stays strictly numeric (0-9)
    const digitsOnly = e.target.value.replace(/\D+/g, '');
    setCode(digitsOnly);
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const trimmedName = name.trim();

    if (role === '1') {
      onStartFirst({ name: trimmedName || 'Pihak 1' });
      return;
    }

    try {
      const partnerData = decodeSubmission(code);
      onStartSecond({
        name: trimmedName || 'Pihak 2',
        partnerData,
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="landing">
      <header className="brand-bar">
        <span className="brand-mark">♥</span>
        <span className="brand-name">Raport Hubungan</span>
      </header>

      <section className="hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Ruang Kecil Untuk Berdua</span>
          <h1 className="hero-title">
            Mengenal hati, satu keping demi satu keping.
          </h1>
          <p className="hero-desc">
            Luangkan sebentar waktu untuk saling mendengar lebih jujur. Ada 40 pertanyaan kecil
            tentang mimpi, kebiasaan, dan masa depan yang ingin kita jaga. Setiap jawabanmu
            merangkai satu keping <strong>puzzle hati</strong> sampai cerita kalian utuh.
          </p>

          <div className="steps-row">
            <div className="step-pill">
              <span className="step-num">1</span>
              <span>Kamu jawab dulu &amp; dapat key rahasia</span>
            </div>
            <div className="step-pill">
              <span className="step-num">2</span>
              <span>Kirim key itu ke pasanganmu</span>
            </div>
            <div className="step-pill">
              <span className="step-num">3</span>
              <span>Buka raport hati kalian berdua</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <LovePuzzle filledCount={40} essayDone={true} size="lg" showCaption={false} />
          <p className="visual-note">Hanya untuk kalian berdua, tenang dan penuh rahasia.</p>
        </div>
      </section>

      <section className="entry-card">
        <div className="role-tabs" role="tablist" aria-label="Pilih peran">
          <button
            type="button"
            role="tab"
            aria-selected={role === '1'}
            className={`role-tab ${role === '1' ? 'active' : ''}`}
            onClick={() => {
              setRole('1');
              setError('');
            }}
          >
            <span className="role-tab-title">Aku Mulai Duluan</span>
            <span className="role-tab-sub">Isi dulu &amp; kirim key untuk pasanganmu</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={role === '2'}
            className={`role-tab ${role === '2' ? 'active' : ''}`}
            onClick={() => {
              setRole('2');
              setError('');
            }}
          >
            <span className="role-tab-title">Aku Punya Key</span>
            <span className="role-tab-sub">Masukkan key dari pasangan tersayang</span>
          </button>
        </div>

        <form className="entry-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="player-name">Nama panggilanmu <span className="optional">(opsional)</span></label>
            <input
              id="player-name"
              type="text"
              maxLength={40}
              placeholder={role === '1' ? 'Contoh: Raka' : 'Contoh: Nadia'}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {role === '2' && (
            <div className="field">
              <label htmlFor="partner-code">Key rahasia dari pasanganmu</label>
              <textarea
                id="partner-code"
                inputMode="numeric"
                pattern="[0-9]*"
                rows={3}
                placeholder="Tempel atau ketik key angka (0–9) dari pasanganmu"
                value={code}
                onChange={handleCodeChange}
                required
              />
              {firstCompleted && !initialCode && (
                <p className="field-hint-warn">
                  Cerita pertama sudah selesai. Masukkan key angka tadi untuk melanjutkan ya.
                </p>
              )}
              {initialCode && (
                <p className="field-hint">Key rahasia sudah siap dipakai.</p>
              )}
            </div>
          )}

          {error && <p className="form-error" role="alert">{error}</p>}

          <button type="submit" className="btn btn-primary btn-lg">
            {role === '1' ? 'Mulai Bercerita →' : 'Buka Pertanyaan Bersama →'}
          </button>
        </form>
      </section>
    </main>
  );
}
