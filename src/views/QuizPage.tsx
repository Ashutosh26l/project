import React, { useState, useEffect } from 'react';
import { MCQQuestion } from '../components/MCQQuestion';
import { ProgressBar } from '../components/ProgressBar';
import { CompletionCelebration } from '../components/CompletionCelebration';
import { questions } from '../data/modules';
import { useApp } from '../context/AppContext';
import { ArrowLeft } from 'lucide-react';

interface QuizPageProps {
  lessonId: string;
  lessonTitle: string;
  onBack: () => void;
}

export const QuizPage: React.FC<QuizPageProps> = ({ lessonId, lessonTitle, onBack }) => {
  const { updateProgress, playSound } = useApp();
  const lessonQuestions = questions[lessonId] || [];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showCompletion, setShowCompletion] = useState(false);

  const currentQuestion = lessonQuestions[currentQuestionIndex];
  const totalPoints = lessonQuestions.reduce((sum, q) => sum + q.points, 0);
  const isLastQuestion = currentQuestionIndex === lessonQuestions.length - 1;

  useEffect(() => {
    if (lessonQuestions.length === 0) {
      onBack();
    }
  }, [lessonQuestions.length, onBack]);

  const handleAnswer = (correct: boolean, points: number) => {
    if (correct) {
      playSound('correct');
      setScore((prev) => prev + points);
    } else {
      playSound('incorrect');
    }

    if (isLastQuestion) {
      const finalScore = correct ? score + points : score;
      const percentage = Math.round((finalScore / totalPoints) * 100);
      const completed = percentage >= 60;

      updateProgress(lessonId, finalScore, completed);
      playSound('complete');

      setTimeout(() => {
        setShowCompletion(true);
      }, 1000);
    } else {
      setTimeout(() => {
        setCurrentQuestionIndex((prev) => prev + 1);
      }, 1000);
    }
  };

  const handleContinue = () => {
    onBack();
  };

  if (!currentQuestion) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-2xl font-bold text-gray-700
            hover:text-gray-900 transition-colors bg-white px-6 py-3 rounded-full shadow-lg
            hover:shadow-xl transform hover:scale-105 active:scale-95"
        >
          <ArrowLeft className="w-6 h-6" />
          Back to Lessons
        </button>

        <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white rounded-3xl
          shadow-2xl p-6 mb-8 border-4 border-white">
          <h1 className="text-3xl md:text-4xl font-bold text-center">
            {lessonTitle}
          </h1>
        </div>

        <ProgressBar
          current={currentQuestionIndex + 1}
          total={lessonQuestions.length}
          score={score}
        />

        <MCQQuestion question={currentQuestion} onAnswer={handleAnswer} />

        {showCompletion && (
          <CompletionCelebration
            score={score}
            totalPoints={totalPoints}
            onContinue={handleContinue}
          />
        )}
      </div>
    </div>
  );
};
