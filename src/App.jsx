import { useState, useEffect, useRef } from 'react';
import SetupScreen from './components/SetupScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';

function App() {
  const [gameState, setGameState] = useState('setup'); // 'setup', 'quiz', 'result'
  const [config, setConfig] = useState(null); // { language, questionCount }
  const [results, setResults] = useState(null); // { score, incorrectAnswers }
  const topRef = useRef(null);

  const startQuiz = (language, questionCount) => {
    setConfig({ language, questionCount });
    setGameState('quiz');
  };

  const endQuiz = (score, incorrectAnswers) => {
    setResults({ score, incorrectAnswers, total: config.questionCount });
    setGameState('result');
  };

  const restartQuiz = () => {
    setGameState('setup');
    setConfig(null);
    setResults(null);
  };

  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Scroll to top whenever screen changes (setup → quiz → result)
  useEffect(() => {
    // Use multiple methods to guarantee scroll reset on all browsers/devices
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    // Also use ref-based scrollIntoView after DOM paint
    setTimeout(() => {
      topRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
      window.scrollTo(0, 0);
    }, 0);
  }, [gameState]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0A0A0A] text-slate-800 dark:text-slate-100 flex flex-col w-full selection:bg-indigo-500/30 selection:text-indigo-200 antialiased font-sans transition-colors duration-300">
      {/* Scroll anchor */}
      <div ref={topRef} style={{ position: 'absolute', top: 0, left: 0, width: 0, height: 0 }} />

      {/* Global Dark Mode Toggle */}
      <button
        onClick={() => setIsDarkMode(!isDarkMode)}
        className={`fixed top-6 right-6 z-[9999] rounded-full bg-white/50 dark:bg-black/50 backdrop-blur-md border border-slate-200 dark:border-white/10 shadow-sm hover:scale-105 transition-all text-slate-600 dark:text-slate-300 flex items-center gap-2 ${gameState === 'setup' ? 'pl-4 pr-5 py-3' : 'p-3'}`}
        aria-label="Toggle Dark Mode"
      >
        {isDarkMode ? (
          <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
        ) : (
          <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
        )}

        {/* Helper Text - Only show on Setup Screen */}
        {gameState === 'setup' && (
          <span className="text-sm font-semibold tracking-wide whitespace-nowrap">
            {config?.language === 'en' ? (isDarkMode ? 'Light Mode' : 'Dark Mode') : (isDarkMode ? '라이트모드로 변경하기' : '다크모드로 변경하기')}
          </span>
        )}
      </button>

      {gameState === 'setup' && <SetupScreen onStart={startQuiz} />}
      {gameState === 'quiz' && <QuizScreen config={config} onEnd={endQuiz} />}
      {gameState === 'result' && <ResultScreen results={results} config={config} onRestart={restartQuiz} />}
    </div>
  );
}

export default App;
