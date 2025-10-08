import React, { useState } from 'react';
import { Question } from '../types';
import { Check, X } from 'lucide-react';

interface MCQQuestionProps {
  question: Question;
  onAnswer: (correct: boolean, points: number) => void;
}

export const MCQQuestion: React.FC<MCQQuestionProps> = ({ question, onAnswer }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleOptionClick = (optionId: string) => {
    if (showResult) return;

    setSelectedOption(optionId);
    const correct = optionId === question.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);

    setTimeout(() => {
      onAnswer(correct, correct ? question.points : 0);
      setShowResult(false);
      setSelectedOption(null);
    }, 1500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-yellow-400">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-800">
          {question.questionText}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {question.options.map((option) => {
            const isSelected = selectedOption === option.id;
            const isCorrectOption = option.id === question.correctAnswer;

            let bgColor = 'bg-gradient-to-br from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600';

            if (showResult && isSelected) {
              bgColor = isCorrect
                ? 'bg-gradient-to-br from-green-400 to-green-500'
                : 'bg-gradient-to-br from-red-400 to-red-500';
            } else if (showResult && isCorrectOption) {
              bgColor = 'bg-gradient-to-br from-green-400 to-green-500';
            }

            return (
              <button
                key={option.id}
                onClick={() => handleOptionClick(option.id)}
                disabled={showResult}
                className={`${bgColor} text-white rounded-2xl p-8 text-2xl md:text-3xl font-bold
                  shadow-lg transform transition-all duration-300 hover:scale-105
                  active:scale-95 disabled:cursor-not-allowed border-4 border-white
                  flex flex-col items-center justify-center min-h-[180px] relative`}
              >
                {option.icon && (
                  <div className="text-6xl mb-4">{option.icon}</div>
                )}
                <div>{option.text}</div>

                {showResult && isSelected && (
                  <div className="absolute top-4 right-4">
                    {isCorrect ? (
                      <Check className="w-12 h-12 text-white animate-bounce" />
                    ) : (
                      <X className="w-12 h-12 text-white animate-bounce" />
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {showResult && (
          <div className="mt-8 text-center animate-bounce">
            {isCorrect ? (
              <div className="text-5xl">🎉 Great Job! 🎉</div>
            ) : (
              <div className="text-5xl">😊 Try Again! 😊</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
