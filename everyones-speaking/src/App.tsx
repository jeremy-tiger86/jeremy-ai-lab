import { useEffect } from 'react';
import { useStore } from './store/useStore';
import { PremiumTTSPlayer } from './components/PremiumTTSPlayer';
import { Controls } from './components/Controls';
import { ChevronDown } from 'lucide-react';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  const {
    togglePlay,
    nextSentence,
    prevSentence,
    selectedPart,
    availableParts,
    setPart,
    currentIndex,
    sentences
  } = useStore();

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowRight') {
        nextSentence();
      } else if (e.code === 'ArrowLeft') {
        prevSentence();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, nextSentence, prevSentence]);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 selection:bg-blue-100">

        {/* Header */}
        <header className="mb-5 flex flex-col items-center gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg shadow-blue-200 bg-[#2563eb] flex items-center justify-center">
              <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              모두의 스피킹 - EN
            </h1>
          </div>

          <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            v1.0
          </span>
        </header>

        {/* Main Content */}
        <main className="w-full max-w-2xl mx-auto px-4 py-3 md:py-6 flex flex-col gap-0 flex-1 justify-center">

          {/* Part Selection Dropdown */}
          <div className="flex justify-center mb-5">
            <div className="relative group w-[276px]">
              <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-blue-500">
                <ChevronDown size={16} />
              </div>
              <select
                value={selectedPart}
                onChange={(e) => setPart(e.target.value)}
                className="appearance-none w-full bg-white border border-gray-200 text-gray-700 font-medium py-1 pl-4 pr-10 rounded-full shadow-sm hover:border-blue-300 hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer text-sm text-left"
              >
                {availableParts.map((part) => (
                  <option key={part} value={part}>
                    {part}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <PremiumTTSPlayer />

          {/* Sentence Counter */}
          <div className="text-center text-[14px] text-[#000000] mt-5 font-medium">
            {currentIndex + 1} / {sentences.length}
          </div>

          <Controls />
        </main>

        {/* Footer / Instructions */}
        <footer className="mt-auto pt-6 text-center text-gray-400 text-sm">
          <p>Copyright 2026. 목동호랭이 All rights reserved.</p>
        </footer>
      </div>
    </ErrorBoundary>
  );
}

export default App;
