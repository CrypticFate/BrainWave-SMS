import React from 'react';
import { Zap, Gift, Trophy, ArrowLeft, BookOpen, GraduationCap, Sparkles, Star, ChevronRight, Bot } from 'lucide-react';

interface RewardsSelectionPageProps {
  onBack: () => void;
  onSelectCourses: () => void;
  onSelectBooks: () => void;
  onSelectAI: () => void;
  userPoints?: number;
}

export const RewardsSelectionPage: React.FC<RewardsSelectionPageProps> = ({ 
  onBack, 
  onSelectCourses, 
  onSelectBooks,
  onSelectAI,
  userPoints = 2450 
}) => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={onBack}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-slate-600" />
              </button>
              <div className="flex items-center space-x-3">
                <Zap className="text-yellow-400 w-8 h-8 fill-current" />
                <span className="text-xl font-bold text-slate-800">BrainWave SMS</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-yellow-100 to-amber-100 px-4 py-2 rounded-full border border-yellow-200">
                <div className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5 text-yellow-600" />
                  <span className="font-bold text-yellow-700">{userPoints.toLocaleString()} Points</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative py-20 overflow-hidden bg-slate-900 text-white">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20"></div>
          <div className="absolute top-[50%] left-[50%] w-[400px] h-[400px] bg-pink-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-15"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/20 border border-indigo-400/30 rounded-full mb-6">
            <Gift className="w-5 h-5 text-indigo-300" />
            <span className="font-medium text-indigo-300">Exclusive Rewards Program</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Redeem Your Points for<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">Amazing Rewards!</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Play quizzes, earn points, and unlock exclusive discounts on premium educational courses and books. 
            Choose your reward category below!
          </p>
        </div>
      </div>

      {/* Selection Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-slate-800 text-center mb-12">
          Choose Your Reward Category
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Courses Card */}
          <button
            onClick={onSelectCourses}
            className="group relative bg-white rounded-3xl border-2 border-slate-200 shadow-lg hover:shadow-2xl hover:border-indigo-300 transition-all duration-300 overflow-hidden text-left"
          >
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Content */}
            <div className="relative p-8">
              {/* Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform duration-300">
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
              
              {/* Title & Description */}
              <h3 className="text-2xl font-bold text-slate-800 mb-3 flex items-center gap-3">
                Online Courses
                <ChevronRight className="w-6 h-6 text-indigo-500 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-slate-600 mb-6">
                Get exclusive discounts on premium educational courses including Engineering, Medical, Varsity Admission, and BCS preparation programs.
              </p>
              
              {/* Features */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Star className="w-3 h-3 text-emerald-600" />
                  </div>
                  <span>Up to 30% discount on courses</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-blue-600" />
                  </div>
                  <span>Engineering, Medical, Varsity & BCS</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center">
                    <Trophy className="w-3 h-3 text-purple-600" />
                  </div>
                  <span>Premium study materials included</span>
                </div>
              </div>
              
              {/* CTA */}
              <div className="mt-8 flex items-center justify-between">
                <span className="text-indigo-600 font-semibold">Browse Courses</span>
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                  <ChevronRight className="w-5 h-5 text-indigo-600 group-hover:text-white transition-colors" />
                </div>
              </div>
            </div>
          </button>

          {/* Books Card */}
          <button
            onClick={onSelectBooks}
            className="group relative bg-white rounded-3xl border-2 border-slate-200 shadow-lg hover:shadow-2xl hover:border-amber-300 transition-all duration-300 overflow-hidden text-left"
          >
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Content */}
            <div className="relative p-8">
              {/* Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-amber-200 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="w-10 h-10 text-white" />
              </div>
              
              {/* Title & Description */}
              <h3 className="text-2xl font-bold text-slate-800 mb-3 flex items-center gap-3">
                Books
                <ChevronRight className="w-6 h-6 text-amber-500 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-slate-600 mb-6">
                Redeem points for promo codes to buy books at discounted prices from Rokomari.com. BCS, Engineering, Medical & more!
              </p>
              
              {/* Features */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Star className="w-3 h-3 text-emerald-600" />
                  </div>
                  <span>Up to 45% discount on books</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-orange-600" />
                  </div>
                  <span>Exclusive Rokomari.com promo codes</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                    <Gift className="w-3 h-3 text-red-600" />
                  </div>
                  <span>BCS, BUET, Medical admission books</span>
                </div>
              </div>
              
              {/* CTA */}
              <div className="mt-8 flex items-center justify-between">
                <span className="text-amber-600 font-semibold">Browse Books</span>
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center group-hover:bg-amber-600 transition-colors">
                  <ChevronRight className="w-5 h-5 text-amber-600 group-hover:text-white transition-colors" />
                </div>
              </div>
            </div>
          </button>

          {/* AI Services Card */}
          <button
            onClick={onSelectAI}
            className="group relative bg-white rounded-3xl border-2 border-slate-200 shadow-lg hover:shadow-2xl hover:border-violet-300 transition-all duration-300 overflow-hidden text-left"
          >
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-pink-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Content */}
            <div className="relative p-8">
              {/* Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-violet-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-violet-200 group-hover:scale-110 transition-transform duration-300">
                <Bot className="w-10 h-10 text-white" />
              </div>
              
              {/* Title & Description */}
              <h3 className="text-2xl font-bold text-slate-800 mb-3 flex items-center gap-3">
                AI Services
                <ChevronRight className="w-6 h-6 text-violet-500 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-slate-600 mb-6">
                Get premium subscriptions to ChatGPT, Claude, Gemini, Perplexity, and more AI services for 1 month to 1 year!
              </p>
              
              {/* Features */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Star className="w-3 h-3 text-emerald-600" />
                  </div>
                  <span>ChatGPT, Claude, Gemini & more</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-6 h-6 bg-violet-100 rounded-full flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-violet-600" />
                  </div>
                  <span>1 Month, 6 Months, or 1 Year plans</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-6 h-6 bg-pink-100 rounded-full flex items-center justify-center">
                    <Gift className="w-3 h-3 text-pink-600" />
                  </div>
                  <span>Save up to 17% on annual plans</span>
                </div>
              </div>
              
              {/* CTA */}
              <div className="mt-8 flex items-center justify-between">
                <span className="text-violet-600 font-semibold">Browse AI Services</span>
                <div className="w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center group-hover:bg-violet-600 transition-colors">
                  <ChevronRight className="w-5 h-5 text-violet-600 group-hover:text-white transition-colors" />
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* How It Works */}
        <div className="mt-16 bg-white rounded-2xl border border-slate-200 p-8">
          <h2 className="text-2xl font-bold text-slate-800 text-center mb-8">How to Earn & Redeem Points</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-7 h-7 text-indigo-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">1. Play Quizzes</h3>
              <p className="text-slate-500 text-sm">Answer questions correctly to earn points</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">2. Earn Points</h3>
              <p className="text-slate-500 text-sm">Accumulate points with each correct answer</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Gift className="w-7 h-7 text-amber-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">3. Choose Reward</h3>
              <p className="text-slate-500 text-sm">Select from courses, books, or AI</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Star className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">4. Get Promo Code</h3>
              <p className="text-slate-500 text-sm">Receive exclusive discount codes</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
            <p className="text-3xl font-bold text-indigo-600">50+</p>
            <p className="text-sm text-slate-500">Courses</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
            <p className="text-3xl font-bold text-amber-600">100+</p>
            <p className="text-sm text-slate-500">Books</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
            <p className="text-3xl font-bold text-violet-600">8+</p>
            <p className="text-sm text-slate-500">AI Services</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
            <p className="text-3xl font-bold text-emerald-600">45%</p>
            <p className="text-sm text-slate-500">Max Discount</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
            <p className="text-3xl font-bold text-pink-600">10K+</p>
            <p className="text-sm text-slate-500">Rewards Claimed</p>
          </div>
        </div>
      </div>
    </div>
  );
};
