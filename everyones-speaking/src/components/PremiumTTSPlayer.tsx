import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { Volume2 } from 'lucide-react';
import { clsx } from 'clsx';

export const PremiumTTSPlayer: React.FC = () => {
    const {
        sentences,
        currentIndex,
        isPlaying,
        isTextVisible,
        gender,
        setGender,
        playCurrent,
        stopCurrent,
    } = useStore();

    const currentSentence = sentences[currentIndex];
    const [isInteracting, setIsInteracting] = useState(false);
    const [hasPlayedOnce, setHasPlayedOnce] = useState(false);

    // Mark as played once playback starts
    useEffect(() => {
        if (isPlaying) {
            setHasPlayedOnce(true);
        }
    }, [isPlaying]);

    // Reset when sentence changes
    useEffect(() => {
        setHasPlayedOnce(false);
        setIsInteracting(false);
    }, [currentIndex]);

    const handleSpeakerClick = () => {
        if (isPlaying) {
            stopCurrent();
        } else {
            playCurrent();
        }
    };

    const handleStartInteraction = () => {
        if (!hasPlayedOnce) return;
        setIsInteracting(true);
    };

    const handleEndInteraction = () => {
        setIsInteracting(false);
    };

    // Window listeners for interaction reliability
    useEffect(() => {
        if (isInteracting) {
            const cleanup = () => setIsInteracting(false);
            window.addEventListener('mouseup', cleanup);
            window.addEventListener('touchend', cleanup);
            return () => {
                window.removeEventListener('mouseup', cleanup);
                window.removeEventListener('touchend', cleanup);
            };
        }
    }, [isInteracting]);

    if (!currentSentence) {
        return (
            <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-xl min-h-[300px] border border-gray-100 italic text-gray-400">
                Loading...
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[240px] md:min-h-[300px] w-full p-4 md:p-8 bg-white rounded-2xl shadow-sm border border-gray-100 transition-all duration-300">

            {/* Gender Selection */}
            <div className="mb-6 flex bg-gray-100 p-1.5 rounded-full scale-90 md:scale-100 shadow-inner">
                <button
                    id="gender-female"
                    onClick={() => setGender('female')}
                    className={clsx(
                        "p-2.5 rounded-full transition-all duration-200 flex items-center justify-center",
                        gender === 'female'
                            ? "bg-white text-pink-500 shadow-md ring-1 ring-pink-100"
                            : "text-gray-400 hover:text-gray-600"
                    )}
                >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z" />
                        <path d="M5 21v-1a7 7 0 0 1 14 0v2" />
                    </svg>
                </button>
                <div className="w-[1px] h-4 bg-gray-200 self-center mx-1" />
                <button
                    id="gender-male"
                    onClick={() => setGender('male')}
                    className={clsx(
                        "p-2.5 rounded-full transition-all duration-200 flex items-center justify-center",
                        gender === 'male'
                            ? "bg-white text-blue-500 shadow-md ring-1 ring-blue-100"
                            : "text-gray-400 hover:text-gray-600"
                    )}
                >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="8" r="4" />
                        <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
                    </svg>
                </button>
            </div>

            {/* Play Button */}
            <button
                onClick={handleSpeakerClick}
                className={clsx(
                    "mb-10 md:mb-15 p-4 rounded-full transition-all duration-500",
                    isPlaying
                        ? "bg-blue-100 scale-110 shadow-blue-200 shadow-xl"
                        : "bg-blue-50 scale-100 hover:bg-blue-100 active:scale-90 shadow-sm"
                )}
            >
                <Volume2 size={32} className={clsx(
                    "text-blue-500 transition-all",
                    isPlaying && "animate-pulse"
                )} />
            </button>

            {/* English Text (Blur toggle) */}
            <div
                className={clsx(
                    "w-full flex flex-col items-center justify-center text-center transition-all duration-300",
                    !isTextVisible && "blur-md select-none grayscale"
                )}
            >
                <p className="text-xl md:text-3xl font-medium text-gray-800 leading-relaxed mb-4 md:mb-6 break-words">
                    {currentSentence.en}
                </p>

                {/* Korean Text (Hold to reveal) */}
                <div className="mt-2 md:mt-4 w-full flex justify-center">
                    {currentSentence.ko ? (
                        <div
                            className={clsx(
                                "relative overflow-hidden rounded-xl touch-manipulation transition-all duration-200 select-none bg-gray-50 border border-gray-100 p-4 active:scale-95 min-w-[200px]",
                                hasPlayedOnce ? "cursor-pointer opacity-100" : "cursor-not-allowed opacity-40 grayscale pointer-events-none"
                            )}
                            onMouseDown={handleStartInteraction}
                            onMouseUp={handleEndInteraction}
                            onMouseLeave={handleEndInteraction}
                            onTouchStart={handleStartInteraction}
                            onTouchEnd={handleEndInteraction}
                        >
                            <p className={clsx(
                                "text-base md:text-xl font-medium text-[#495057] transition-all duration-300",
                                isInteracting ? "blur-0 opacity-100 scale-100" : "blur-md opacity-40 scale-95"
                            )}>
                                {currentSentence.ko}
                            </p>
                        </div>
                    ) : (
                        <p className="text-sm text-gray-400 italic opacity-50">(No translation)</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PremiumTTSPlayer;
