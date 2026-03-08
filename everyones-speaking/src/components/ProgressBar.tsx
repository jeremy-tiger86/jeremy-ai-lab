import React from 'react';
import { useStore } from '../store/useStore';

export const ProgressBar: React.FC = () => {
    const { currentIndex, sentences } = useStore();
    const progress = ((currentIndex + 1) / sentences.length) * 100;

    return (
        <div className="w-full max-w-md mx-auto mb-8">
            <div className="flex justify-between text-sm text-gray-500 mb-2">
                <span>Progress</span>
                <span>{currentIndex + 1} / {sentences.length}</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                    className="h-full bg-blue-600 transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
};
