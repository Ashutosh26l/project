import React from 'react';
import { LearningModule } from '../types';
import { Calculator, BookOpen, Sparkles, Leaf, Home, ArrowRight } from 'lucide-react';

interface ModuleCardProps {
  module: LearningModule;
  onClick: () => void;
  progress?: number;
}

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Calculator,
  BookOpen,
  Sparkles,
  Leaf,
  Home,
};

export const ModuleCard: React.FC<ModuleCardProps> = ({ module, onClick, progress = 0 }) => {
  const Icon = iconMap[module.icon] || BookOpen;

  return (
    <button
      onClick={onClick}
      className={`${module.color} text-white rounded-3xl p-8 shadow-2xl
        transform transition-all duration-300 hover:scale-105 active:scale-95
        border-4 border-white w-full min-h-[280px] flex flex-col justify-between
        relative overflow-hidden group`}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16
        group-hover:scale-150 transition-transform duration-500"></div>

      <div className="flex flex-col items-center gap-4 relative z-10">
        <div className="bg-white bg-opacity-20 rounded-full p-6">
          <Icon className="w-16 h-16" />
        </div>
        <h3 className="text-3xl font-bold text-center leading-tight">
          {module.displayName}
        </h3>
        <p className="text-lg text-center opacity-90 leading-relaxed">
          {module.description}
        </p>
      </div>

      <div className="relative z-10">
        {progress > 0 && (
          <div className="mb-4">
            <div className="bg-white bg-opacity-30 rounded-full h-3 overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-sm text-center mt-2 font-semibold">{Math.round(progress)}% Complete</p>
          </div>
        )}

        <div className="flex items-center justify-center gap-2 text-xl font-bold">
          <span>Start Learning</span>
          <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
        </div>
      </div>
    </button>
  );
};
