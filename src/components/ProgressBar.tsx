import React from 'react';
import { Star } from 'lucide-react';

interface ProgressBarProps {
  current: number;
  total: number;
  score: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ current, total, score }) => {
  const progress = (current / total) * 100;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
          <span className="text-3xl font-bold text-gray-800">{score}</span>
          <span className="text-xl text-gray-600">Points</span>
        </div>
        <div className="text-2xl font-bold text-gray-800">
          {current} / {total}
        </div>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-500 ease-out
            flex items-center justify-end px-2"
          style={{ width: `${progress}%` }}
        >
          {progress > 10 && (
            <span className="text-white font-bold text-sm">{Math.round(progress)}%</span>
          )}
        </div>
      </div>
    </div>
  );
};
