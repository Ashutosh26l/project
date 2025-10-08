import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { HomePage } from './views/HomePage';
import { LessonsPage } from './views/LessonsPage';
import { QuizPage } from './views/QuizPage';
import { modules, lessons } from './data/modules';

type View = 'home' | 'lessons' | 'quiz';

interface AppState {
  view: View;
  selectedModuleId: string | null;
  selectedLessonId: string | null;
}

function App() {
  const [appState, setAppState] = useState<AppState>({
    view: 'home',
    selectedModuleId: null,
    selectedLessonId: null,
  });

  const handleSelectModule = (moduleId: string) => {
    setAppState({
      view: 'lessons',
      selectedModuleId: moduleId,
      selectedLessonId: null,
    });
  };

  const handleSelectLesson = (lessonId: string) => {
    setAppState((prev) => ({
      ...prev,
      view: 'quiz',
      selectedLessonId: lessonId,
    }));
  };

  const handleBackToHome = () => {
    setAppState({
      view: 'home',
      selectedModuleId: null,
      selectedLessonId: null,
    });
  };

  const handleBackToLessons = () => {
    setAppState((prev) => ({
      ...prev,
      view: 'lessons',
      selectedLessonId: null,
    }));
  };

  const selectedModule = modules.find((m) => m.id === appState.selectedModuleId);
  const selectedLesson = appState.selectedModuleId
    ? lessons[appState.selectedModuleId]?.find((l) => l.id === appState.selectedLessonId)
    : null;

  return (
    <AppProvider>
      {appState.view === 'home' && <HomePage onSelectModule={handleSelectModule} />}

      {appState.view === 'lessons' && selectedModule && (
        <LessonsPage
          moduleId={selectedModule.id}
          moduleName={selectedModule.displayName}
          moduleColor={selectedModule.color}
          onSelectLesson={handleSelectLesson}
          onBack={handleBackToHome}
        />
      )}

      {appState.view === 'quiz' && selectedLesson && (
        <QuizPage
          lessonId={selectedLesson.id}
          lessonTitle={selectedLesson.title}
          onBack={handleBackToLessons}
        />
      )}
    </AppProvider>
  );
}

export default App;
