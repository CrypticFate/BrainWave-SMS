import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { UserDashboard } from './components/UserDashboard';
import { RewardsSelectionPage } from './components/RewardsSelectionPage';
import { CoursesRewardsPage } from './components/CoursesRewardsPage';
import { BooksRewardsPage } from './components/BooksRewardsPage';
import { AIServicesRewardsPage } from './components/AIServicesRewardsPage';
import { ViewState } from './types';
import { authService } from './services/authService';

function App() {
  // URL-based routing
  const getInitialView = (): ViewState => {
    const path = window.location.pathname;
    if (path === '/admin') {
      return ViewState.DASHBOARD;
    }
    if (path === '/dashboard') {
      return ViewState.USER_DASHBOARD;
    }
    if (path === '/rewards') {
      return ViewState.REWARDS;
    }
    if (path === '/rewards/courses') {
      return ViewState.REWARDS_COURSES;
    }
    if (path === '/rewards/books') {
      return ViewState.REWARDS_BOOKS;
    }
    if (path === '/rewards/ai') {
      return ViewState.REWARDS_AI;
    }
    if (path === '/login') {
      return authService.isLoggedIn() ? ViewState.USER_DASHBOARD : ViewState.LANDING;
    }
    return ViewState.LANDING;
  };

  const [view, setView] = useState<ViewState>(getInitialView());

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setView(getInitialView());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (newView: ViewState, path: string) => {
    window.history.pushState({}, '', path);
    setView(newView);
  };

  const handleGoToLogin = () => {
    // Skip login for now, go directly to user dashboard
    navigateTo(ViewState.USER_DASHBOARD, '/dashboard');
  };

  const handleGoToRewards = () => {
    navigateTo(ViewState.REWARDS, '/rewards');
  };

  const handleGoToCourses = () => {
    navigateTo(ViewState.REWARDS_COURSES, '/rewards/courses');
  };

  const handleGoToBooks = () => {
    navigateTo(ViewState.REWARDS_BOOKS, '/rewards/books');
  };

  const handleGoToAI = () => {
    navigateTo(ViewState.REWARDS_AI, '/rewards/ai');
  };

  const handleBackToRewards = () => {
    navigateTo(ViewState.REWARDS, '/rewards');
  };

  const handleLoginSuccess = () => {
    navigateTo(ViewState.USER_DASHBOARD, '/dashboard');
  };

  const handleBackToHome = () => {
    navigateTo(ViewState.LANDING, '/');
  };

  const handleLogout = () => {
    authService.logout();
    navigateTo(ViewState.LANDING, '/');
  };

  return (
    <>
      {view === ViewState.LANDING && (
        <LandingPage onLogin={handleGoToLogin} onRewards={handleGoToRewards} />
      )}
      {view === ViewState.DASHBOARD && (
        <Dashboard onLogout={handleBackToHome} />
      )}
      {view === ViewState.USER_DASHBOARD && (
        <UserDashboard onLogout={handleLogout} onHome={handleBackToHome} />
      )}
      {view === ViewState.REWARDS && (
        <RewardsSelectionPage 
          onBack={handleBackToHome} 
          onSelectCourses={handleGoToCourses}
          onSelectBooks={handleGoToBooks}
          onSelectAI={handleGoToAI}
        />
      )}
      {view === ViewState.REWARDS_COURSES && (
        <CoursesRewardsPage onBack={handleBackToRewards} />
      )}
      {view === ViewState.REWARDS_BOOKS && (
        <BooksRewardsPage onBack={handleBackToRewards} />
      )}
      {view === ViewState.REWARDS_AI && (
        <AIServicesRewardsPage onBack={handleBackToRewards} />
      )}
    </>
  );
}

export default App;