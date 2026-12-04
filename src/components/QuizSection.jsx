import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, HelpCircle, ArrowRight, RotateCcw, Award } from 'lucide-react';
import { saveQuizScore } from '../utils/storage';

export default function QuizSection({ moduleId, questions = [], onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submittedAnswers, setSubmittedAnswers] = useState({});
  const [showHint, setShowHint] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = questions[currentIndex];
  if (!currentQ) return null;

  const isCurrentSubmitted = submittedAnswers[currentIndex] !== undefined;
  const currentSelected = selectedAnswers[currentIndex];

  const handleSelect = (index) => {
    if (isCurrentSubmitted) return;
    setSelectedAnswers({ ...selectedAnswers, [currentIndex]: index });
  };

  const handleCheck = () => {
    if (currentSelected === undefined) return;
    setSubmittedAnswers({
      ...submittedAnswers,
      [currentIndex]: currentSelected
    });
    setShowHint(false);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowHint(false);
    } else {
      // Calculate score and finish
      let score = 0;
      questions.forEach((q, idx) => {
        if (submittedAnswers[idx] === q.correctIndex) {
          score += 1;
        }
      });

      saveQuizScore(moduleId, score, questions.length);

      if (score / questions.length >= 0.7) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      setIsFinished(true);
      if (onComplete) onComplete(score, questions.length);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setSubmittedAnswers({});
    setShowHint(false);
    setIsFinished(false);
  };

  // Calculate final stats
  const correctCount = Object.keys(submittedAnswers).reduce((acc, idx) => {
    return submittedAnswers[idx] === questions[idx].correctIndex ? acc + 1 : acc;
  }, 0);
  const percentage = Math.round((correctCount / questions.length) * 100);

  if (isFinished) {
    return (
      <div className="math-card" style={{ marginTop: '2rem', textAlign: 'center', padding: '2.5rem' }}>
        <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', background: percentage >= 70 ? 'rgba(72, 217, 176, 0.15)' : 'rgba(245, 158, 11, 0.15)', color: percentage >= 70 ? 'var(--color-mint)' : 'var(--color-amber)', marginBottom: '1rem' }}>
          <Award size={48} />
        </div>
        <h3 style={{ marginBottom: '0.5rem' }}>
          {percentage >= 70 ? 'Selamat! Anda Menguasai Modul Ini!' : 'Latihan Selesai, Terus Berlatih!'}
        </h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          Skor Anda: <strong>{correctCount} / {questions.length}</strong> ({percentage}%)
        </p>

        <div style={{ maxWidth: '350px', margin: '0 auto 1.5rem auto' }}>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${percentage}%` }}></div>
          </div>
        </div>

        <button className="btn btn-primary" onClick={handleRestart}>
          <RotateCcw size={16} /> Ulangi Latihan
        </button>
      </div>
    );
  }

  return (
    <div className="math-card" style={{ marginTop: '2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
        <div>
          <span className="badge badge-primary">Latihan & Evaluasi</span>
          <span style={{ marginLeft: '0.75rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Soal {currentIndex + 1} dari {questions.length}
          </span>
        </div>
        <button
          className="btn btn-outline btn-sm"
          onClick={() => setShowHint(!showHint)}
          style={{ fontSize: '0.8rem', padding: '0.3rem 0.6rem' }}
        >
          <HelpCircle size={14} /> {showHint ? 'Tutup Petunjuk' : 'Petunjuk'}
        </button>
      </div>

      {/* Hint Alert */}
      {showHint && (
        <div style={{ padding: '0.75rem 1rem', background: 'rgba(251, 191, 36, 0.1)', border: '1px solid rgba(251, 191, 36, 0.3)', borderRadius: 'var(--radius-md)', marginBottom: '1rem', fontSize: '0.85rem', color: 'var(--color-amber)' }}>
          💡 <strong>Petunjuk:</strong> {currentQ.hint}
        </div>
      )}

      {/* Question Text */}
      <h4 style={{ marginBottom: '1.25rem', lineHeight: '1.5', fontWeight: '600' }}>
        {currentQ.question}
      </h4>

      {/* Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
        {currentQ.options.map((opt, idx) => {
          const isSelected = currentSelected === idx;
          let btnStyle = {
            padding: '0.85rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-glass)',
            color: 'var(--text-main)',
            textAlign: 'left',
            cursor: isCurrentSubmitted ? 'default' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transition: 'all 0.2s ease'
          };

          if (isSelected) {
            btnStyle.borderColor = 'var(--color-primary)';
            btnStyle.background = 'rgba(85, 119, 255, 0.15)';
          }

          if (isCurrentSubmitted) {
            if (idx === currentQ.correctIndex) {
              btnStyle.borderColor = '#10B981';
              btnStyle.background = 'rgba(16, 185, 129, 0.15)';
              btnStyle.color = '#FFFFFF';
            } else if (isSelected && idx !== currentQ.correctIndex) {
              btnStyle.borderColor = '#EF4444';
              btnStyle.background = 'rgba(239, 68, 68, 0.15)';
              btnStyle.color = '#FFFFFF';
            }
          }

          return (
            <div
              key={idx}
              style={btnStyle}
              onClick={() => handleSelect(idx)}
            >
              <span>{opt}</span>
              {isCurrentSubmitted && idx === currentQ.correctIndex && (
                <CheckCircle2 size={18} color="#10B981" />
              )}
              {isCurrentSubmitted && isSelected && idx !== currentQ.correctIndex && (
                <XCircle size={18} color="#EF4444" />
              )}
            </div>
          );
        })}
      </div>

      {/* Explanation after submission */}
      {isCurrentSubmitted && (
        <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', background: currentSelected === currentQ.correctIndex ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', border: `1px solid ${currentSelected === currentQ.correctIndex ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`, marginBottom: '1.25rem' }}>
          <p style={{ margin: 0, fontWeight: '600', color: currentSelected === currentQ.correctIndex ? '#10B981' : '#EF4444' }}>
            {currentSelected === currentQ.correctIndex ? 'Jawaban Benar!' : 'Jawaban Belum Tepat'}
          </p>
          <p style={{ margin: '0.4rem 0 0 0', fontSize: '0.88rem', color: 'var(--text-main)' }}>
            <strong>Pembahasan:</strong> {currentQ.explanation}
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
        {!isCurrentSubmitted ? (
          <button
            className="btn btn-primary"
            onClick={handleCheck}
            disabled={currentSelected === undefined}
            style={{ opacity: currentSelected === undefined ? 0.6 : 1 }}
          >
            Periksa Jawaban
          </button>
        ) : (
          <button className="btn btn-mint" onClick={handleNext}>
            {currentIndex < questions.length - 1 ? 'Soal Berikutnya' : 'Lihat Hasil Akhir'} <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
