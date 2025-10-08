export interface LearningModule {
  id: string;
  name: string;
  displayName: string;
  description: string;
  icon: string;
  color: string;
  orderIndex: number;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  difficultyLevel: number;
  orderIndex: number;
}

export interface Question {
  id: string;
  lessonId: string;
  questionText: string;
  questionType: 'mcq' | 'matching' | 'drag_drop' | 'click_learn';
  options: QuestionOption[];
  correctAnswer: string;
  points: number;
  orderIndex: number;
}

export interface QuestionOption {
  id: string;
  text: string;
  image?: string;
  icon?: string;
}

export interface UserProgress {
  userId: string;
  lessonId: string;
  completed: boolean;
  score: number;
  attempts: number;
  lastAttemptAt: Date;
}

export interface Achievement {
  id: string;
  type: string;
  title: string;
  description: string;
  icon: string;
  earnedAt: Date;
}
