import React from 'react';
import { LessonCard } from '../components/LessonCard';
import { lessons } from '../data/modules';
import { useApp } from '../context/AppContext';
import { ArrowLeft } from 'lucide-react';

interface LessonsPageProps {
  moduleId: string;
  moduleName: string;
  moduleColor: string;
  onSelectLesson: (lessonId: string) => void;
  onBack: () => void;
}

export const LessonsPage: React.FC<LessonsPageProps> = ({
  moduleId,
  moduleName,
  moduleColor,
  onSelectLesson,
  onBack,
}) => {
  const { progress } = useApp();
  const moduleLessons = lessons[moduleId] || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-2xl font-bold text-gray-700
            hover:text-gray-900 transition-colors bg-white px-6 py-3 rounded-full shadow-lg
            hover:shadow-xl transform hover:scale-105 active:scale-95"
        >
          <ArrowLeft className="w-6 h-6" />
          Back to Modules
        </button>

        <div className={`${moduleColor} text-white rounded-3xl shadow-2xl p-8 mb-12 border-4 border-white`}>
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-2">
            {moduleName}
          </h1>
          <p className="text-xl text-center opacity-90">
            Choose a lesson to start learning!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {moduleLessons.map((lesson) => {
            const lessonProgress = progress[lesson.id];
            return (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                onClick={() => onSelectLesson(lesson.id)}
                completed={lessonProgress?.completed || false}
                score={lessonProgress?.score}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
