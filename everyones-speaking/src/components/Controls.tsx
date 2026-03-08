import React from 'react';
import { useStore } from '../store/useStore';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';

export const Controls: React.FC = () => {
    const {
        isPlaying,
        nextSentence,
        prevSentence,
    } = useStore();

    const togglePlay = useStore((state) => state.togglePlay);

    // Keyboard shortcuts are handled in App.tsx or a global hook, 
    // but we can add tooltips or visual indicators here.

    return (
        <div className="flex flex-col items-center gap-6 mt-8">
            {/* Playback Controls */}
            <div className="flex items-center gap-6">
                <button
                    onClick={prevSentence}
                    className="p-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                    aria-label="Previous Sentence"
                >
                    <SkipBack size={24} />
                </button>

                <button
                    onClick={togglePlay}
                    className="p-4 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl active:scale-95 transform"
                    aria-label={isPlaying ? "Pause" : "Play"}
                >
                    {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" />}
                </button>

                <button
                    onClick={nextSentence}
                    className="p-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                    aria-label="Next Sentence"
                >
                    <SkipForward size={24} />
                </button>
            </div>


        </div>
    );
};
