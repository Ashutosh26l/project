import React from 'react';
import { ModuleCard } from '../components/ModuleCard';
import { AchievementBadge } from '../components/AchievementBadge';
import { modules } from '../data/modules';
import { useApp } from '../context/AppContext';
import { Star, Trophy } from 'lucide-react';

interface HomePageProps {
  onSelectModule: (moduleId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onSelectModule }) => {
  const { totalScore, achievements } = useApp();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text
            bg-gradient-to-r from-blue-600 to-purple-600 mb-4 animate-pulse">
            Kids Learning Hub
          </h1>
          <p className="text-2xl md:text-3xl text-gray-700 font-semibold">
            Learn, Play, and Grow!
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-6 mb-12 border-4 border-yellow-400">
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="flex items-center gap-3">
              <Star className="w-12 h-12 text-yellow-500 fill-yellow-500" />
              <div>
                <div className="text-4xl font-bold text-gray-800">{totalScore}</div>
                <div className="text-lg text-gray-600">Total Points</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Trophy className="w-12 h-12 text-orange-500 fill-orange-500" />
              <div>
                <div className="text-4xl font-bold text-gray-800">{achievements.length}</div>
                <div className="text-lg text-gray-600">Achievements</div>
              </div>
            </div>
          </div>
        </div>

        {achievements.length > 0 && (
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">
              Your Achievements
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {achievements.slice(-4).map((achievement) => (
                <AchievementBadge key={achievement.id} achievement={achievement} />
              ))}
            </div>
          </div>
        )}

        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">
            Choose Your Adventure
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => (
            <ModuleCard
              key={module.id}
              module={module}
              onClick={() => onSelectModule(module.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
