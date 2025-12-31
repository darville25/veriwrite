
import React, { useState } from 'react';
import { AppStatus, User } from './types';
import LandingPage from './components/LandingPage';
import DashboardLayout from './components/DashboardLayout';
import WriterDashboard from './components/WriterDashboard';
import TrainingPage from './components/TrainingPage';
import JobFeed from './components/JobFeed';
import EvaluationPage from './components/EvaluationPage';
import MessagesPage from './components/MessagesPage';
import VerificationGate from './components/VerificationGate';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentStatus, setCurrentStatus] = useState<AppStatus>(AppStatus.LANDING);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'training' | 'jobs' | 'messages'>('jobs');
  const [showGate, setShowGate] = useState(false);

  const handleRegister = (name: string, email: string) => {
    const newUser: User = {
      name,
      email,
      status: AppStatus.REGISTERED,
      progress: 0,
      completedLessons: []
    };
    setUser(newUser);
    setCurrentStatus(AppStatus.REGISTERED);
    setActiveTab('jobs'); // Direct to jobs immediately to show potential
  };

  const handleApplyClick = () => {
    if (currentStatus !== AppStatus.VERIFIED) {
      setShowGate(true);
    } else {
      // Logic for verified application handled in JobFeed
    }
  };

  const handlePaymentSuccess = () => {
    setCurrentStatus(AppStatus.TRAINING);
    if (user) {
      setUser({ ...user, status: AppStatus.TRAINING, progress: 20 });
    }
    setShowGate(false);
    setActiveTab('training');
  };

  const handleEvaluationPass = () => {
    setCurrentStatus(AppStatus.VERIFIED);
    if (user) setUser({ ...user, status: AppStatus.VERIFIED });
    setActiveTab('jobs');
  };

  if (currentStatus === AppStatus.LANDING) {
    return <LandingPage onRegister={handleRegister} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <WriterDashboard 
            user={user} 
            onStartTraining={() => setActiveTab('training')} 
            onStartEvaluation={() => setActiveTab('training')} 
          />
        );
      case 'training':
        if (currentStatus === AppStatus.REGISTERED) {
          return <VerificationGate onPay={handlePaymentSuccess} />;
        }
        if (user?.progress === 100 && currentStatus !== AppStatus.VERIFIED) {
           return <EvaluationPage onPass={handleEvaluationPass} onBack={() => setActiveTab('dashboard')} />;
        }
        return <TrainingPage user={user} onCompleteLesson={(id) => {
          if (!user) return;
          const newCompleted = [...user.completedLessons, id];
          const newProgress = Math.min(100, (newCompleted.length / 8) * 100);
          setUser({ ...user, completedLessons: newCompleted, progress: newProgress });
        }} />;
      case 'jobs':
        return <JobFeed isVerified={currentStatus === AppStatus.VERIFIED} onApplyAttempt={handleApplyClick} />;
      case 'messages':
        return <MessagesPage />;
      default:
        return <JobFeed isVerified={currentStatus === AppStatus.VERIFIED} onApplyAttempt={handleApplyClick} />;
    }
  };

  return (
    <DashboardLayout 
      user={user} 
      activeTab={activeTab} 
      onTabChange={setActiveTab}
      status={currentStatus}
    >
      {renderContent()}
      {showGate && <VerificationGate onPay={handlePaymentSuccess} onClose={() => setShowGate(false)} isModal />}
    </DashboardLayout>
  );
};

export default App;
