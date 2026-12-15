import React, { useState, useCallback, useEffect } from 'react';
import Landing from './components/Landing.jsx';
import Quiz from './components/Quiz.jsx';
import ShareCode from './components/ShareCode.jsx';
import Report from './components/Report.jsx';
import { encodeSubmission } from './utils/codec.js';

const DRAFT_KEY = 'raport-hubungan-draft-v1';

function readCodeFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('kode') || '';
  } catch {
    return '';
  }
}

function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const urlCode = readCodeFromUrl();
  const [view, setView] = useState('landing'); // landing | quiz | share | report
  const [role, setRole] = useState('1');
  const [playerName, setPlayerName] = useState('');
  const [draft, setDraft] = useState({ answers: {}, essay: '' });
  const [firstData, setFirstData] = useState(null);
  const [secondData, setSecondData] = useState(null);
  const [shareCode, setShareCode] = useState('');
  const [firstCompleted, setFirstCompleted] = useState(false);

  // Auto-save quiz progress locally so refresh won't lose answers
  useEffect(() => {
    if (view !== 'quiz') return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ role, playerName, draft }));
    } catch {
      // ignore storage quota errors
    }
  }, [view, role, playerName, draft]);

  const clearDraft = () => {
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore
    }
  };

  const handleStartFirst = ({ name }) => {
    const saved = loadDraft();
    setRole('1');
    setPlayerName(name);
    setFirstData(null);
    if (saved && saved.role === '1' && saved.draft?.answers) {
      setDraft(saved.draft);
    } else {
      setDraft({ answers: {}, essay: '' });
    }
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartSecond = ({ name, partnerData }) => {
    setRole('2');
    setPlayerName(name);
    setFirstData(partnerData);
    setDraft({ answers: {}, essay: '' });
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeDraft = useCallback((nextDraft) => {
    setDraft(nextDraft);
  }, []);

  const handleQuizComplete = ({ answers, essay }) => {
    clearDraft();
    if (role === '1') {
      const data = { name: playerName || 'Pihak 1', answers, essay };
      const code = encodeSubmission(data);
      setFirstData(data);
      setShareCode(code);
      setFirstCompleted(true);
      setView('share');
    } else {
      setSecondData({ name: playerName || 'Pihak 2', answers, essay });
      setView('report');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestart = () => {
    clearDraft();
    setView('landing');
    setFirstData(null);
    setSecondData(null);
    setShareCode('');
    setFirstCompleted(false);
    setDraft({ answers: {}, essay: '' });
    if (window.location.search) {
      window.history.replaceState({}, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (view === 'quiz') {
    return (
      <Quiz
        role={role}
        playerName={playerName}
        partnerName={firstData?.name}
        initialAnswers={draft.answers}
        initialEssay={draft.essay}
        onChangeDraft={handleChangeDraft}
        onComplete={handleQuizComplete}
        onExit={() => setView('landing')}
      />
    );
  }

  if (view === 'share') {
    return (
      <ShareCode
        playerName={firstData?.name || playerName}
        code={shareCode}
        onBackToHome={handleBackToHome}
        onRestart={handleRestart}
      />
    );
  }

  if (view === 'report' && firstData && secondData) {
    return (
      <Report
        first={firstData}
        second={secondData}
        onRestart={handleRestart}
      />
    );
  }

  return (
    <Landing
      initialCode={urlCode}
      firstCompleted={firstCompleted}
      onStartFirst={handleStartFirst}
      onStartSecond={handleStartSecond}
    />
  );
}
