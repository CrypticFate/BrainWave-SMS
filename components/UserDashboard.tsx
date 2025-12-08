import React, { useState, useEffect } from 'react';
import { Zap, Trophy, Target, TrendingUp, CheckCircle, XCircle, LogOut, Home, Award, BarChart3, Star, Gift, Lock, Sparkles, Crown, Gem, Rocket, Shield, Wifi, Phone } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { QuizCategory, UserStats } from '../types';

interface UserDashboardProps {
  onLogout: () => void;
  onHome: () => void;
}

// Level System Configuration - Unlimited levels with dynamic generation
interface Level {
  level: number;
  name: string;
  pointsRequired: number;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  borderColor: string;
  reward: string;
  rewardDescription: string;
  rewardType: 'data' | 'discount' | 'special';
}

// Base levels with Banglalink data packages for starters
const BASE_LEVELS: Level[] = [
  { level: 1, name: 'Newcomer', pointsRequired: 0, icon: Star, color: 'text-slate-500', bgColor: 'bg-slate-100', borderColor: 'border-slate-300', reward: 'Welcome Bonus', rewardDescription: '25MB Banglalink Data', rewardType: 'data' },
  { level: 2, name: 'Starter', pointsRequired: 100, icon: Zap, color: 'text-orange-500', bgColor: 'bg-orange-100', borderColor: 'border-orange-300', reward: '50MB Data', rewardDescription: 'Banglalink 50MB (1 day)', rewardType: 'data' },
  { level: 3, name: 'Player', pointsRequired: 250, icon: Target, color: 'text-green-600', bgColor: 'bg-green-100', borderColor: 'border-green-300', reward: '100MB Data', rewardDescription: 'Banglalink 100MB (3 days)', rewardType: 'data' },
  { level: 4, name: 'Learner', pointsRequired: 500, icon: Rocket, color: 'text-blue-600', bgColor: 'bg-blue-100', borderColor: 'border-blue-300', reward: '200MB Data', rewardDescription: 'Banglalink 200MB (7 days)', rewardType: 'data' },
  { level: 5, name: 'Explorer', pointsRequired: 800, icon: Wifi, color: 'text-cyan-600', bgColor: 'bg-cyan-100', borderColor: 'border-cyan-300', reward: '500MB Data', rewardDescription: 'Banglalink 500MB (7 days)', rewardType: 'data' },
  { level: 6, name: 'Achiever', pointsRequired: 1200, icon: Award, color: 'text-purple-600', bgColor: 'bg-purple-100', borderColor: 'border-purple-300', reward: '1GB Data', rewardDescription: 'Banglalink 1GB (15 days)', rewardType: 'data' },
  { level: 7, name: 'Pro', pointsRequired: 1800, icon: Shield, color: 'text-indigo-600', bgColor: 'bg-indigo-100', borderColor: 'border-indigo-300', reward: '2GB Data', rewardDescription: 'Banglalink 2GB (30 days)', rewardType: 'data' },
  { level: 8, name: 'Expert', pointsRequired: 2500, icon: Gem, color: 'text-pink-600', bgColor: 'bg-pink-100', borderColor: 'border-pink-300', reward: '3GB + 5% Off', rewardDescription: 'Banglalink 3GB + Course discount', rewardType: 'data' },
  { level: 9, name: 'Master', pointsRequired: 3500, icon: Trophy, color: 'text-amber-600', bgColor: 'bg-amber-100', borderColor: 'border-amber-300', reward: '5GB + 10% Off', rewardDescription: 'Banglalink 5GB + Course discount', rewardType: 'data' },
  { level: 10, name: 'Champion', pointsRequired: 5000, icon: Crown, color: 'text-yellow-600', bgColor: 'bg-yellow-100', borderColor: 'border-yellow-300', reward: '10GB + 15% Off', rewardDescription: 'Banglalink 10GB + Premium discount', rewardType: 'special' },
];

// Function to generate unlimited levels beyond base levels
const generateLevel = (levelNum: number): Level => {
  const icons = [Star, Zap, Target, Rocket, Wifi, Award, Shield, Gem, Trophy, Crown];
  const colors = [
    { color: 'text-emerald-600', bgColor: 'bg-emerald-100', borderColor: 'border-emerald-300' },
    { color: 'text-teal-600', bgColor: 'bg-teal-100', borderColor: 'border-teal-300' },
    { color: 'text-sky-600', bgColor: 'bg-sky-100', borderColor: 'border-sky-300' },
    { color: 'text-violet-600', bgColor: 'bg-violet-100', borderColor: 'border-violet-300' },
    { color: 'text-fuchsia-600', bgColor: 'bg-fuchsia-100', borderColor: 'border-fuchsia-300' },
    { color: 'text-rose-600', bgColor: 'bg-rose-100', borderColor: 'border-rose-300' },
  ];
  
  const tierNum = Math.floor((levelNum - 10) / 5); // Every 5 levels is a new tier
  const tierNames = ['Elite', 'Legendary', 'Mythic', 'Divine', 'Celestial', 'Eternal', 'Immortal', 'Transcendent', 'Supreme', 'Ultimate'];
  const tierName = tierNames[Math.min(tierNum, tierNames.length - 1)];
  const tierLevel = ((levelNum - 10) % 5) + 1;
  
  const basePoints = 5000;
  const pointsRequired = basePoints + (levelNum - 10) * 1500 + Math.floor((levelNum - 10) / 5) * 2500;
  
  const colorIndex = (levelNum - 10) % colors.length;
  const iconIndex = levelNum % icons.length;
  
  // Generate rewards - alternating between data, discounts, and special
  let reward: string;
  let rewardDescription: string;
  let rewardType: 'data' | 'discount' | 'special';
  
  const dataAmount = 10 + (levelNum - 10) * 2; // GB increases
  const discountPercent = 15 + Math.floor((levelNum - 10) / 2) * 5; // Discount increases
  
  if (levelNum % 3 === 0) {
    reward = `${Math.min(discountPercent, 50)}% Course Discount`;
    rewardDescription = `On all premium courses`;
    rewardType = 'discount';
  } else if (levelNum % 3 === 1) {
    reward = `${dataAmount}GB Data Bundle`;
    rewardDescription = `Banglalink ${dataAmount}GB (30 days)`;
    rewardType = 'data';
  } else {
    reward = `${dataAmount}GB + ${Math.min(discountPercent, 50)}% Off`;
    rewardDescription = `Data + Course combo reward`;
    rewardType = 'special';
  }
  
  return {
    level: levelNum,
    name: `${tierName} ${tierLevel}`,
    pointsRequired,
    icon: icons[iconIndex],
    ...colors[colorIndex],
    reward,
    rewardDescription,
    rewardType,
  };
};

// Get level by number (works for any level)
const getLevel = (levelNum: number): Level => {
  if (levelNum <= BASE_LEVELS.length) {
    return BASE_LEVELS[levelNum - 1];
  }
  return generateLevel(levelNum);
};

// Get levels to display (current ± range)
const getDisplayLevels = (currentLevelNum: number, range: number = 3): Level[] => {
  const levels: Level[] = [];
  const start = Math.max(1, currentLevelNum - range);
  const end = currentLevelNum + range + 2; // Show a few more ahead
  
  for (let i = start; i <= end; i++) {
    levels.push(getLevel(i));
  }
  return levels;
};

interface UserDashboardProps {
  onLogout: () => void;
  onHome: () => void;
}

// Mock data - Replace with actual Firebase data later
const mockUserStats: UserStats = {
  totalPoints: 2450,
  rank: 15,
  selectedCategories: [QuizCategory.GENERAL, QuizCategory.SCIENCE, QuizCategory.ISLAMIC],
  answeredQuestions: [
    { category: QuizCategory.GENERAL, total: 45, correct: 38, wrong: 7 },
    { category: QuizCategory.SCIENCE, total: 32, correct: 25, wrong: 7 },
    { category: QuizCategory.ISLAMIC, total: 28, correct: 24, wrong: 4 },
  ],
  weeklyProgress: [
    { day: 'Sat', correct: 8, wrong: 2 },
    { day: 'Sun', correct: 12, wrong: 3 },
    { day: 'Mon', correct: 10, wrong: 4 },
    { day: 'Tue', correct: 15, wrong: 2 },
    { day: 'Wed', correct: 9, wrong: 5 },
    { day: 'Thu', correct: 14, wrong: 3 },
    { day: 'Fri', correct: 11, wrong: 2 },
  ],
  monthlyProgress: [
    { week: 'Week 1', correct: 45, wrong: 12, points: 450 },
    { week: 'Week 2', correct: 52, wrong: 8, points: 520 },
    { week: 'Week 3', correct: 48, wrong: 15, points: 480 },
    { week: 'Week 4', correct: 60, wrong: 10, points: 600 },
  ],
};

const COLORS = ['#10B981', '#EF4444', '#3B82F6', '#F59E0B', '#8B5CF6'];
const CATEGORY_COLORS: Record<string, string> = {
  [QuizCategory.GENERAL]: '#3B82F6',
  [QuizCategory.SPORTS]: '#10B981',
  [QuizCategory.SCIENCE]: '#8B5CF6',
  [QuizCategory.HISTORY]: '#F59E0B',
  [QuizCategory.ISLAMIC]: '#06B6D4',
};

export const UserDashboard: React.FC<UserDashboardProps> = ({ onLogout, onHome }) => {
  const [userStats, setUserStats] = useState<UserStats>(mockUserStats);
  const [activeTab, setActiveTab] = useState<'overview' | 'levels' | 'categories' | 'progress'>('overview');
  const [animatedProgress, setAnimatedProgress] = useState(0);

  // Calculate totals
  const totalAnswered = userStats.answeredQuestions.reduce((sum, q) => sum + q.total, 0);
  const totalCorrect = userStats.answeredQuestions.reduce((sum, q) => sum + q.correct, 0);
  const totalWrong = userStats.answeredQuestions.reduce((sum, q) => sum + q.wrong, 0);
  const accuracy = totalAnswered > 0 ? ((totalCorrect / totalAnswered) * 100).toFixed(1) : 0;

  // Level calculations - using dynamic level system
  const getCurrentLevel = (points: number): Level => {
    // Binary search approach for efficiency
    let levelNum = 1;
    while (true) {
      const level = getLevel(levelNum);
      const nextLevel = getLevel(levelNum + 1);
      if (points < nextLevel.pointsRequired) {
        return level;
      }
      levelNum++;
      // Safety check for very high points
      if (levelNum > 1000) break;
    }
    return getLevel(levelNum);
  };

  const getNextLevel = (points: number): Level => {
    const currentLevel = getCurrentLevel(points);
    return getLevel(currentLevel.level + 1);
  };

  const getProgressToNextLevel = (points: number): number => {
    const currentLevel = getCurrentLevel(points);
    const nextLevel = getNextLevel(points);
    if (!nextLevel) return 100;
    const pointsInCurrentLevel = points - currentLevel.pointsRequired;
    const pointsNeededForNext = nextLevel.pointsRequired - currentLevel.pointsRequired;
    return (pointsInCurrentLevel / pointsNeededForNext) * 100;
  };

  const currentLevel = getCurrentLevel(userStats.totalPoints);
  const nextLevel = getNextLevel(userStats.totalPoints);
  const progressToNext = getProgressToNextLevel(userStats.totalPoints);
  const pointsToNextLevel = nextLevel ? nextLevel.pointsRequired - userStats.totalPoints : 0;

  // Animate progress bar
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedProgress(progressToNext);
    }, 300);
    return () => clearTimeout(timer);
  }, [progressToNext]);

  // Pie chart data for correct vs wrong
  const accuracyPieData = [
    { name: 'Correct', value: totalCorrect },
    { name: 'Wrong', value: totalWrong },
  ];

  // Category performance data
  const categoryPerformanceData = userStats.answeredQuestions.map(q => ({
    category: q.category.split(' ')[0], // Shorten name
    correct: q.correct,
    wrong: q.wrong,
    accuracy: ((q.correct / q.total) * 100).toFixed(0),
  }));

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div 
              className="flex items-center space-x-3 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={onHome}
            >
              <Zap className="text-yellow-400 w-8 h-8 fill-current" />
              <span className="text-xl font-bold text-slate-800">BrainWave SMS</span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={onHome}
                className="flex items-center space-x-2 px-4 py-2 text-slate-600 hover:text-slate-900 transition-colors"
              >
                <Home className="w-5 h-5" />
                <span>Home</span>
              </button>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-500 text-sm">Total Points</p>
                <p className="text-3xl font-bold text-slate-800 mt-1">{userStats.totalPoints.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                <Trophy className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-500 text-sm">Your Rank</p>
                <p className="text-3xl font-bold text-slate-800 mt-1">#{userStats.rank}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-500 text-sm">Questions Answered</p>
                <p className="text-3xl font-bold text-slate-800 mt-1">{totalAnswered}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-500 text-sm">Accuracy</p>
                <p className="text-3xl font-bold text-slate-800 mt-1">{accuracy}%</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Level Progress Card */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Current Level */}
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 ${currentLevel.bgColor} rounded-2xl flex items-center justify-center border-2 ${currentLevel.borderColor} relative`}>
                <currentLevel.icon className={`w-8 h-8 ${currentLevel.color}`} />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {currentLevel.level}
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-500">Current Level</p>
                <h3 className={`text-2xl font-bold ${currentLevel.color}`}>{currentLevel.name}</h3>
                <p className="text-sm text-slate-600 mt-1">🎁 {currentLevel.reward}</p>
              </div>
            </div>

            {/* Progress to Next Level */}
            {nextLevel && (
              <div className="flex-1 lg:max-w-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-600">Progress to {nextLevel.name}</span>
                  <span className="text-sm font-bold text-indigo-600">{pointsToNextLevel} pts to go</span>
                </div>
                <div className="h-4 bg-slate-100 rounded-full overflow-hidden relative">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full transition-all duration-1000 ease-out relative"
                    style={{ width: `${animatedProgress}%` }}
                  >
                    <div className="absolute inset-0 bg-white/30 animate-pulse" />
                  </div>
                  <Sparkles className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400" />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-slate-400">{currentLevel.pointsRequired} pts</span>
                  <span className="text-xs text-slate-400">{nextLevel.pointsRequired} pts</span>
                </div>
              </div>
            )}

            {/* Next Level Preview */}
            {nextLevel && (
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                <div className={`w-12 h-12 ${nextLevel.bgColor} rounded-xl flex items-center justify-center border ${nextLevel.borderColor} opacity-60`}>
                  <nextLevel.icon className={`w-6 h-6 ${nextLevel.color}`} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Next Reward</p>
                  <p className="text-sm font-semibold text-slate-700">{nextLevel.reward}</p>
                  <p className="text-xs text-slate-500">{nextLevel.rewardDescription}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-6">
          {(['overview', 'levels', 'categories', 'progress'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
                activeTab === tab
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab === 'levels' && <Trophy className="w-4 h-4" />}
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Correct vs Wrong Pie Chart */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                <BarChart3 className="w-5 h-5 mr-2 text-indigo-600" />
                Answer Analytics
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={accuracyPieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      <Cell fill="#10B981" />
                      <Cell fill="#EF4444" />
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                      labelStyle={{ color: '#334155' }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center space-x-8 mt-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <span className="text-slate-600">{totalCorrect} Correct</span>
                </div>
                <div className="flex items-center space-x-2">
                  <XCircle className="w-5 h-5 text-red-500" />
                  <span className="text-slate-600">{totalWrong} Wrong</span>
                </div>
              </div>
            </div>

            {/* Weekly Progress Line Chart */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-purple-600" />
                Weekly Progress
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={userStats.weeklyProgress}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="day" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                      labelStyle={{ color: '#334155' }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="correct" stroke="#10B981" strokeWidth={2} dot={{ fill: '#10B981' }} />
                    <Line type="monotone" dataKey="wrong" stroke="#EF4444" strokeWidth={2} dot={{ fill: '#EF4444' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'levels' && (
          <div className="space-y-8">
            {/* Level Roadmap Header */}
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-14 h-14 ${currentLevel.bgColor} rounded-2xl flex items-center justify-center`}>
                    <currentLevel.icon className={`w-7 h-7 ${currentLevel.color}`} />
                  </div>
                  <div>
                    <p className="text-indigo-200 text-sm">You are currently</p>
                    <h2 className="text-3xl font-bold">Level {currentLevel.level} - {currentLevel.name}</h2>
                  </div>
                </div>
                <p className="text-indigo-100 max-w-xl">
                  Keep playing quizzes to level up and unlock amazing rewards! Each level brings you closer to exclusive discounts and VIP benefits.
                </p>
              </div>
            </div>

            {/* Level Roadmap */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Rocket className="w-6 h-6 text-indigo-600" />
                Level Roadmap
                <span className="text-sm font-normal text-slate-500 ml-2">
                  (Showing levels {Math.max(1, currentLevel.level - 3)} - {currentLevel.level + 5})
                </span>
              </h3>
              
              <div className="relative">
                {/* Connection Line */}
                <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-slate-200 via-indigo-200 to-yellow-200" />
                
                {/* Level Items */}
                <div className="space-y-6">
                  {getDisplayLevels(currentLevel.level, 3).map((level, index) => {
                    const isUnlocked = userStats.totalPoints >= level.pointsRequired;
                    const isCurrent = currentLevel.level === level.level;
                    const Icon = level.icon;
                    
                    return (
                      <div 
                        key={level.level}
                        className={`relative flex items-start gap-6 p-4 rounded-xl transition-all duration-300 ${
                          isCurrent 
                            ? 'bg-indigo-50 border-2 border-indigo-300 shadow-lg shadow-indigo-100' 
                            : isUnlocked 
                              ? 'bg-slate-50 border border-slate-200' 
                              : 'bg-slate-50/50 border border-dashed border-slate-200 opacity-60'
                        }`}
                      >
                        {/* Level Icon */}
                        <div className={`relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                          isCurrent 
                            ? `${level.bgColor} border-2 ${level.borderColor} shadow-lg animate-pulse` 
                            : isUnlocked 
                              ? `${level.bgColor} border ${level.borderColor}` 
                              : 'bg-slate-200 border border-slate-300'
                        }`}>
                          {isUnlocked ? (
                            <Icon className={`w-8 h-8 ${level.color}`} />
                          ) : (
                            <Lock className="w-6 h-6 text-slate-400" />
                          )}
                          {isCurrent && (
                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-600 rounded-full flex items-center justify-center">
                              <Sparkles className="w-3 h-3 text-white" />
                            </div>
                          )}
                        </div>

                        {/* Level Info */}
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h4 className={`text-lg font-bold ${isUnlocked ? level.color : 'text-slate-400'}`}>
                              Level {level.level}: {level.name}
                            </h4>
                            {isCurrent && (
                              <span className="px-2 py-0.5 bg-indigo-600 text-white text-xs font-bold rounded-full">
                                CURRENT
                              </span>
                            )}
                            {isUnlocked && !isCurrent && (
                              <CheckCircle className="w-5 h-5 text-emerald-500" />
                            )}
                          </div>
                          <p className="text-sm text-slate-500 mb-2">
                            Required: <span className="font-semibold text-slate-700">{level.pointsRequired.toLocaleString()} points</span>
                          </p>
                          
                          {/* Reward Badge */}
                          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${
                            isUnlocked 
                              ? 'bg-emerald-50 border border-emerald-200' 
                              : 'bg-slate-100 border border-slate-200'
                          }`}>
                            <Gift className={`w-4 h-4 ${isUnlocked ? 'text-emerald-600' : 'text-slate-400'}`} />
                            <span className={`text-sm font-medium ${isUnlocked ? 'text-emerald-700' : 'text-slate-400'}`}>
                              {level.reward}
                            </span>
                            <span className={`text-xs ${isUnlocked ? 'text-emerald-600' : 'text-slate-400'}`}>
                              - {level.rewardDescription}
                            </span>
                          </div>
                        </div>

                        {/* Points Progress for current level */}
                        {isCurrent && nextLevel && (
                          <div className="text-right">
                            <p className="text-2xl font-bold text-indigo-600">{Math.round(progressToNext)}%</p>
                            <p className="text-xs text-slate-500">to next level</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Daily Tips */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-bold text-amber-800 mb-1">Pro Tip: Level Up Faster!</h4>
                  <p className="text-sm text-amber-700">
                    Answer questions correctly to earn more points. Maintain a high accuracy rate and play daily to climb the leaderboard faster. 
                    Top 10 players receive bonus points every week!
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="space-y-6">
            {/* Selected Categories */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Your Categories</h3>
              <div className="flex flex-wrap gap-3">
                {userStats.selectedCategories.map((category) => (
                  <span
                    key={category}
                    className="px-4 py-2 rounded-full text-sm font-medium"
                    style={{ backgroundColor: `${CATEGORY_COLORS[category]}20`, color: CATEGORY_COLORS[category] }}
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>

            {/* Category Performance */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Category Performance</h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryPerformanceData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis type="number" stroke="#64748b" />
                    <YAxis dataKey="category" type="category" stroke="#64748b" width={80} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                      labelStyle={{ color: '#334155' }}
                    />
                    <Legend />
                    <Bar dataKey="correct" fill="#10B981" name="Correct" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="wrong" fill="#EF4444" name="Wrong" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Detailed Category Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {userStats.answeredQuestions.map((q) => (
                <div
                  key={q.category}
                  className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-slate-800">{q.category}</h4>
                    <span
                      className="px-2 py-1 rounded-full text-xs font-medium"
                      style={{ backgroundColor: `${CATEGORY_COLORS[q.category]}20`, color: CATEGORY_COLORS[q.category] }}
                    >
                      {((q.correct / q.total) * 100).toFixed(0)}% Accuracy
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Total Questions</span>
                      <span className="text-slate-800">{q.total}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-emerald-600">Correct</span>
                      <span className="text-emerald-600">{q.correct}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-red-500">Wrong</span>
                      <span className="text-red-500">{q.wrong}</span>
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-3 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"
                      style={{ width: `${(q.correct / q.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'progress' && (
          <div className="space-y-6">
            {/* Monthly Progress Chart */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-indigo-600" />
                Monthly Progress
              </h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={userStats.monthlyProgress}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="week" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                      labelStyle={{ color: '#334155' }}
                    />
                    <Legend />
                    <Bar dataKey="correct" fill="#10B981" name="Correct Answers" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="wrong" fill="#EF4444" name="Wrong Answers" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Points Progress */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
                Points Earned Per Week
              </h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={userStats.monthlyProgress}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="week" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                      labelStyle={{ color: '#334155' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="points" 
                      stroke="#F59E0B" 
                      strokeWidth={3} 
                      dot={{ fill: '#F59E0B', strokeWidth: 2, r: 6 }}
                      activeDot={{ r: 8, stroke: '#F59E0B', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Weekly Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {userStats.monthlyProgress.map((week, index) => (
                <div
                  key={week.week}
                  className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm"
                >
                  <h4 className="text-slate-500 text-sm mb-2">{week.week}</h4>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-600 text-sm">Correct</span>
                      <span className="text-slate-800 font-medium">{week.correct}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-red-500 text-sm">Wrong</span>
                      <span className="text-slate-800 font-medium">{week.wrong}</span>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-yellow-600 text-sm">Points</span>
                      <span className="text-yellow-600 font-bold">{week.points}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
