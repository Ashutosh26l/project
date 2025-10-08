import React from 'react';
import { Lesson } from '../types';
import { CheckCircle, Circle, Star } from 'lucide-react';

interface LessonCardProps {
  lesson: Lesson;
  onClick: () => void;
  completed: boolean;
  score?: number;
}

export const LessonCard: React.FC<LessonCardProps> = ({ lesson, onClick, completed, score }) => {
  const difficultyStars = Array.from({ length: lesson.difficultyLevel }, (_, i) => i);

  return (
    <button
      onClick={onClick}
      className={`bg-white rounded-2xl p-6 shadow-lg border-4
        ${completed ? 'border-green-400' : 'border-gray-200'}
        transform transition-all duration-300 hover:scale-105 active:scale-95
        w-full text-left relative overflow-hidden group`}
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-yellow-200 to-orange-200
        opacity-20 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500"></div>

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{lesson.title}</h3>
            <p className="text-lg text-gray-600">{lesson.description}</p>
          </div>

          <div className="flex flex-col items-center gap-2 ml-4">
            {completed ? (
              <CheckCircle className="w-12 h-12 text-green-500 fill-green-100" />
            ) : (
              <Circle className="w-12 h-12 text-gray-300" />
            )}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {difficultyStars.map((i) => (
              <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            ))}
          </div>

          {score !== undefined && score > 0 && (
            <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full">
              <Star className="w-5 h-5 text-yellow-600 fill-yellow-600" />
              <span className="text-lg font-bold text-yellow-700">{score}</span>
            </div>
          )}
        </div>

        {completed && (
          <div className="mt-4 text-center text-green-600 font-bold text-xl">
            ✓ Completed!
          </div>
        )}
      </div>
    </button>
  );
};
