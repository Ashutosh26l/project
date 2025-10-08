import React from 'react';
import { Trophy, Star, Award } from 'lucide-react';

interface CompletionCelebrationProps {
  score: number;
  totalPoints: number;
  onContinue: () => void;
}

export const CompletionCelebration: React.FC<CompletionCelebrationProps> = ({
  score,
  totalPoints,
  onContinue,
}) => {
  const percentage = Math.round((score / totalPoints) * 100);
  const isPerfect = percentage === 100;
  const isGood = percentage >= 80;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-yellow-300 via-orange-300 to-pink-300 rounded-3xl
        shadow-2xl p-8 md:p-12 max-w-2xl w-full border-8 border-white animate-bounce-slow">
        <div className="text-center">
          <div className="flex justify-center gap-4 mb-6">
            {isPerfect ? (
              <>
                <Trophy className="w-20 h-20 text-yellow-600 animate-bounce" />
                <Award className="w-20 h-20 text-yellow-600 animate-bounce" style={{ animationDelay: '0.1s' }} />
                <Trophy className="w-20 h-20 text-yellow-600 animate-bounce" style={{ animationDelay: '0.2s' }} />
              </>
            ) : (
              <Star className="w-20 h-20 text-yellow-600 fill-yellow-600 animate-spin-slow" />
            )}
          </div>

          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            {isPerfect ? 'Perfect Score!' : isGood ? 'Great Job!' : 'Good Effort!'}
          </h2>

          <div className="text-8xl mb-6">
            {isPerfect ? '🏆' : isGood ? '🌟' : '😊'}
          </div>

          <div className="bg-white bg-opacity-50 rounded-2xl p-6 mb-6">
            <div className="text-6xl font-bold text-white mb-2">{percentage}%</div>
            <div className="text-2xl text-white font-semibold">
              {score} out of {totalPoints} points
            </div>
          </div>

          <button
            onClick={onContinue}
            className="bg-gradient-to-r from-green-400 to-blue-500 text-white text-3xl font-bold
              px-12 py-6 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105
              active:scale-95 transition-all duration-300 border-4 border-white"
          >
            Continue Learning! 🚀
          </button>
        </div>
      </div>
    </div>
  );
};
