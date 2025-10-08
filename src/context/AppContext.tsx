import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProgress, Achievement } from '../types';

interface AppContextType {
  userId: string;
  progress: Record<string, UserProgress>;
  achievements: Achievement[];
  totalScore: number;
  updateProgress: (lessonId: string, score: number, completed: boolean) => void;
  addAchievement: (achievement: Achievement) => void;
  playSound: (type: 'correct' | 'incorrect' | 'complete') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userId] = useState(() => {
    const stored = localStorage.getItem('kidsLearning_userId');
    if (stored) return stored;
    const newId = `user_${Date.now()}`;
    localStorage.setItem('kidsLearning_userId', newId);
    return newId;
  });

  const [progress, setProgress] = useState<Record<string, UserProgress>>(() => {
    const stored = localStorage.getItem('kidsLearning_progress');
    return stored ? JSON.parse(stored) : {};
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    const stored = localStorage.getItem('kidsLearning_achievements');
    return stored ? JSON.parse(stored) : [];
  });

  const [totalScore, setTotalScore] = useState(0);

  useEffect(() => {
    localStorage.setItem('kidsLearning_progress', JSON.stringify(progress));
    const total = Object.values(progress).reduce((sum, p) => sum + p.score, 0);
    setTotalScore(total);
  }, [progress]);

  useEffect(() => {
    localStorage.setItem('kidsLearning_achievements', JSON.stringify(achievements));
  }, [achievements]);

  const updateProgress = (lessonId: string, score: number, completed: boolean) => {
    setProgress((prev) => {
      const existing = prev[lessonId];
      return {
        ...prev,
        [lessonId]: {
          userId,
          lessonId,
          completed,
          score: Math.max(existing?.score || 0, score),
          attempts: (existing?.attempts || 0) + 1,
          lastAttemptAt: new Date(),
        },
      };
    });

    if (completed && score >= 80) {
      const hasAchievement = achievements.some(
        (a) => a.type === 'lesson_complete' && a.id === lessonId
      );
      if (!hasAchievement) {
        addAchievement({
          id: lessonId,
          type: 'lesson_complete',
          title: 'Lesson Master!',
          description: 'You completed a lesson with great score!',
          icon: '🌟',
          earnedAt: new Date(),
        });
      }
    }
  };

  const addAchievement = (achievement: Achievement) => {
    setAchievements((prev) => [...prev, achievement]);
  };

  const playSound = (type: 'correct' | 'incorrect' | 'complete') => {
    const frequencies = {
      correct: [523.25, 659.25, 783.99],
      incorrect: [300, 250],
      complete: [523.25, 587.33, 659.25, 783.99, 880.0],
    };

    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const notes = frequencies[type];
    const duration = type === 'complete' ? 0.15 : 0.1;

    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = 'sine';

      const startTime = audioContext.currentTime + index * duration;
      gainNode.gain.setValueAtTime(0.3, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

      oscillator.start(startTime);
      oscillator.stop(startTime + duration);
    });
  };

  return (
    <AppContext.Provider
      value={{
        userId,
        progress,
        achievements,
        totalScore,
        updateProgress,
        addAchievement,
        playSound,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
