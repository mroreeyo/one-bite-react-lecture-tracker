import { AppProvider } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { ProgressTracker } from './components/ProgressTracker';
import { NextLectureCard } from './components/NextLectureCard';
import { DailyGoal } from './components/DailyGoal';
import { MotivationPanel } from './components/MotivationPanel';
import { CourseContent } from './components/CourseContent';
import { StampModal } from './components/StampModal';
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <div className="app">
          <Header />
          <ProgressTracker />
          <div className="action-cards">
            <NextLectureCard />
            <DailyGoal />
          </div>
          <MotivationPanel />
          <CourseContent />
          <StampModal />
        </div>
      </AppProvider>
    </ErrorBoundary>
  );
}

export default App;
