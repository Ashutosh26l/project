import React from 'react';
import { Achievement } from '../types';

interface AchievementBadgeProps {
  achievement: Achievement;
}

export const AchievementBadge: React.FC<AchievementBadgeProps> = ({ achievement }) => {
  return (
    <div className="bg-gradient-to-br from-yellow-300 to-orange-400 rounded-2xl p-6 shadow-lg
      border-4 border-white transform hover:scale-105 transition-transform">
      <div className="text-center">
        <div className="text-6xl mb-3">{achievement.icon}</div>
        <h3 className="text-xl font-bold text-white mb-2">{achievement.title}</h3>
        <p className="text-sm text-white opacity-90">{achievement.description}</p>
      </div>
    </div>
  );
};
