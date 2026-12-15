import React, { useState } from 'react';
import LovePuzzle from './LovePuzzle.jsx';

export default function ShareCode({ playerName, code, onBackToHome, onRestart }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <main className="share-page">
      <div className="share-card fade-slide">
        <LovePuzzle filledCount={40} essayDone={true} size="md" />

        <span className="eyebrow">Puzzle {playerName} Sudah Utuh</span>
        <h1 className="share-title">Sekarang giliran dia yang bercerita</h1>
        <p className="share-desc">
          Kirimkan <strong>key rahasia</strong> di bawah ini ke pasanganmu.
          Begitu dia memasukkan key ini dan selesai menjawab, raport hati kalian akan terbuka bersama.
        </p>

        <div className="code-box">
          <div className="code-label">Key Rahasia ({code.length} digit angka)</div>
          <code className="code-value">{code}</code>
        </div>

        <div className="share-actions">
          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={handleCopy}
          >
            {copied ? 'Key Tersalin ✓' : 'Salin Key Rahasia'}
          </button>
        </div>

        <div className="divider-note">
          <span>Simpan atau kirimkan key ini kepada pasanganmu sebelum membuka halaman berikutnya.</span>
        </div>

        <div className="share-footer-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={onBackToHome}
          >
            Kembali ke Beranda
          </button>
          <button type="button" className="btn-ghost" onClick={onRestart}>
            Ulangi dari awal
          </button>
        </div>
      </div>
    </main>
  );
}
