import React, { useState } from 'react';
import { Zap, Gift, Trophy, ArrowLeft, Sparkles, Clock, Users, BookOpen, CheckCircle, Tag, Star, GraduationCap } from 'lucide-react';

interface CoursesRewardsPageProps {
  onBack: () => void;
  userPoints?: number;
}

interface Course {
  id: string;
  category: 'engineering' | 'varsity-a' | 'varsity-b' | 'medical' | 'bcs';
  title: string;
  subtitle: string;
  features: string[];
  startDate: string;
  originalPrice: number;
  pointsRequired: number;
  discountPercent: number;
  badge?: string;
  gradient: string;
  borderColor: string;
}

const COURSES: Course[] = [
  // Engineering Model Test Packages
  {
    id: 'eng-model-2025',
    category: 'engineering',
    title: 'ইঞ্জিনিয়ারিং মডেল টেস্ট প্যাকেজ',
    subtitle: 'ভর্তি প্রস্তুতি ২০২৫-২৬',
    features: [
      'পেপার ফাইনাল, সাবজেক্ট ফাইনাল',
      'কম্বাইন্ড পেপার ফাইনাল',
      'ফাইনাল মডেল টেস্ট',
      'স্পেশাল মডেল টেস্ট',
      'সল্যুশন বুক'
    ],
    startDate: '২৯ নভেম্বর, ২০২৫',
    originalPrice: 1500,
    pointsRequired: 500,
    discountPercent: 20,
    badge: 'Model Test',
    gradient: 'from-emerald-500 to-teal-600',
    borderColor: 'border-emerald-200'
  },
  {
    id: 'varsity-a-model-2025',
    category: 'varsity-a',
    title: "ভার্সিটি 'ক' মডেল টেস্ট প্যাকেজ",
    subtitle: 'ভর্তি প্রস্তুতি ২০২৫-২৬',
    features: [
      'পেপার ফাইনাল',
      'সাবজেক্ট ফাইনাল',
      'ফাইনাল মডেল টেস্ট',
      'স্পেশাল মডেল টেস্ট',
      'সল্যুশন বুক'
    ],
    startDate: '২৯ নভেম্বর, ২০২৫',
    originalPrice: 1500,
    pointsRequired: 500,
    discountPercent: 20,
    badge: 'Model Test',
    gradient: 'from-blue-500 to-indigo-600',
    borderColor: 'border-blue-200'
  },
  {
    id: 'varsity-b-model-2025',
    category: 'varsity-b',
    title: "ভার্সিটি 'খ' মডেল টেস্ট প্যাকেজ",
    subtitle: 'ভর্তি প্রস্তুতি ২০২৫-২৬',
    features: [
      'পেপার ফাইনাল, সাবজেক্ট ফাইনাল',
      'ফাইনাল মডেল টেস্ট, স্পেশাল মডেল টেস্ট',
      'পেপার ফাইনাল সল্যুশন বুক',
      'সাবজেক্ট ফাইনাল সল্যুশন বুক',
      "ভার্সিটি 'খ' Final Touch রিভিশন বুক"
    ],
    startDate: '১৯ নভেম্বর, ২০২৫',
    originalPrice: 1800,
    pointsRequired: 600,
    discountPercent: 25,
    badge: 'Model Test',
    gradient: 'from-amber-500 to-orange-600',
    borderColor: 'border-amber-200'
  },
  // HSC'26 Double Preparation Programs
  {
    id: 'medical-dp-2026',
    category: 'medical',
    title: 'মেডিকেল এডমিশন প্রোগ্রাম ২০২৬',
    subtitle: "HSC'26 ডাবল প্রিপারেশন (DP ব্যাচ)",
    features: [
      'মেধাবী ও অভিজ্ঞ শিক্ষক দ্বারা ক্লাস',
      'লাইভ ম্যারাথন ক্লাস',
      'প্রশ্নব্যাংক মাস্টার ক্লাস ও কুইজ',
      'পর্যাপ্ত সংখ্যক স্ট্যান্ডার্ড এক্সাম',
      'মানসম্মত সকল স্টাডি ম্যাটেরিয়ালস',
      'ডাউট সলভিংয়ে সার্বক্ষণিক Q & A সেবা'
    ],
    startDate: 'Early Mover Batch',
    originalPrice: 8000,
    pointsRequired: 2000,
    discountPercent: 30,
    badge: 'DP Batch',
    gradient: 'from-rose-500 to-pink-600',
    borderColor: 'border-rose-200'
  },
  {
    id: 'engineering-dp-2026',
    category: 'engineering',
    title: 'ইঞ্জিনিয়ারিং এডমিশন প্রোগ্রাম ২০২৬',
    subtitle: "HSC'26 ডাবল প্রিপারেশন (DP ব্যাচ)",
    features: [
      'মেধাবী ও অভিজ্ঞ শিক্ষক দ্বারা ক্লাস',
      'লাইভ ম্যারাথন ক্লাস',
      'প্রশ্নব্যাংক মাস্টার ক্লাস ও কুইজ',
      'পর্যাপ্ত সংখ্যক স্ট্যান্ডার্ড এক্সাম',
      'মানসম্মত সকল স্টাডি ম্যাটেরিয়ালস',
      'ডাউট সলভিংয়ে সার্বক্ষণিক Q & A সেবা'
    ],
    startDate: 'Early Mover Batch',
    originalPrice: 8000,
    pointsRequired: 2000,
    discountPercent: 30,
    badge: 'DP Batch',
    gradient: 'from-cyan-500 to-blue-600',
    borderColor: 'border-cyan-200'
  },
  {
    id: 'varsity-a-dp-2026',
    category: 'varsity-a',
    title: "ভার্সিটি 'ক' & GST এডমিশন প্রোগ্রাম ২০২৬",
    subtitle: "HSC'26 ডাবল প্রিপারেশন (DP ব্যাচ)",
    features: [
      'মেধাবী ও অভিজ্ঞ শিক্ষক দ্বারা ক্লাস',
      'লাইভ ম্যারাথন ক্লাস',
      'প্রশ্নব্যাংক মাস্টার ক্লাস ও কুইজ',
      'পর্যাপ্ত সংখ্যক স্ট্যান্ডার্ড এক্সাম',
      'মানসম্মত সকল স্টাডি ম্যাটেরিয়ালস',
      'ডাউট সলভিংয়ে সার্বক্ষণিক Q & A সেবা'
    ],
    startDate: 'Early Mover Batch',
    originalPrice: 8000,
    pointsRequired: 2000,
    discountPercent: 30,
    badge: 'DP Batch',
    gradient: 'from-violet-500 to-purple-600',
    borderColor: 'border-violet-200'
  },
  {
    id: 'varsity-b-dp-2026',
    category: 'varsity-b',
    title: "ভার্সিটি 'খ' & GST এডমিশন প্রোগ্রাম ২০২৬",
    subtitle: "HSC'26 ডাবল প্রিপারেশন (DP ব্যাচ)",
    features: [
      'মেধাবী ও অভিজ্ঞ শিক্ষক দ্বারা ক্লাস',
      'লাইভ ম্যারাথন ক্লাস',
      'প্রশ্নব্যাংক মাস্টার ক্লাস ও কুইজ',
      'পর্যাপ্ত সংখ্যক স্ট্যান্ডার্ড এক্সাম',
      'মানসম্মত সকল স্টাডি ম্যাটেরিয়ালস',
      'ডাউট সলভিংয়ে সার্বক্ষণিক Q & A সেবা'
    ],
    startDate: 'Early Mover Batch',
    originalPrice: 8000,
    pointsRequired: 2000,
    discountPercent: 30,
    badge: 'DP Batch',
    gradient: 'from-amber-500 to-yellow-600',
    borderColor: 'border-yellow-200'
  },
  // BCS Courses
  {
    id: 'bcs-51-pioneer-free',
    category: 'bcs',
    title: '৫১তম বিসিএস Pioneer Batch',
    subtitle: 'ফ্রি কোর্স',
    features: [
      'লাইভ ক্লাস: ৪টি',
      'ডেইলি প্রিলি এক্সাম: ৪টি',
      'উইকলি প্রিলি এক্সাম: ১টি',
      'পাক্ষিক লিখিত এক্সাম: ১টি',
      'সম্পূর্ণ ফ্রি রেজিস্ট্রেশন',
      'Analysis রিপোর্ট ও SMS রেজাল্ট'
    ],
    startDate: '২৬ ডিসেম্বর, ২০২৫',
    originalPrice: 0,
    pointsRequired: 100,
    discountPercent: 100,
    badge: 'ফ্রি কোর্স',
    gradient: 'from-emerald-400 to-green-500',
    borderColor: 'border-emerald-200'
  },
  {
    id: 'bcs-51-pioneer-full',
    category: 'bcs',
    title: '৫১তম বিসিএস Pioneer Batch',
    subtitle: 'প্রিলি-লিখিত কম্বাইন্ড প্রস্তুতি',
    features: [
      'সাবজেক্ট হ্যাক্স ক্লাস, লাইভ ক্লাস',
      'ইন্টেনসিভ ক্লাস, প্রশ্নব্যাংক মাস্টার ক্লাস',
      'ডেইলি এক্সাম, উইকলি এক্সাম',
      'পাক্ষিক এক্সাম লিখিত স্ট্যান্ডার্ড',
      'প্রিলি সাবজেক্ট ফাইনাল ও ফাইনাল মডেল টেস্ট',
      'সার্বক্ষণিক Q&A সার্ভিস'
    ],
    startDate: '১৬ জানুয়ারি, ২০২৬',
    originalPrice: 5000,
    pointsRequired: 1500,
    discountPercent: 25,
    badge: 'Full Course',
    gradient: 'from-indigo-500 to-blue-600',
    borderColor: 'border-indigo-200'
  },
  {
    id: 'bcs-50-preli-exclusive',
    category: 'bcs',
    title: '৫০তম বিসিএস প্রিলি Exclusive Exam Batch',
    subtitle: 'এক্সক্লুসিভ এক্সাম ব্যাচ',
    features: [
      'টপিক টেস্ট, সাবজেক্ট ফাইনাল এক্সাম',
      'ফাইনাল মডেল টেস্ট',
      'প্রিন্টেড মডেল টেস্ট বুক, আপডেট ইনফো',
      'Analysis রিপোর্ট ও SMS রেজাল্ট',
      'সার্বক্ষণিক Q & A সার্ভিস'
    ],
    startDate: '২৯ নভেম্বর, ২০২৫',
    originalPrice: 2500,
    pointsRequired: 800,
    discountPercent: 20,
    badge: 'Exam Batch',
    gradient: 'from-purple-500 to-violet-600',
    borderColor: 'border-purple-200'
  },
  {
    id: 'bcs-50-written',
    category: 'bcs',
    title: '৫০তম বিসিএস লিখিত কোর্স',
    subtitle: 'লিখিত প্রস্তুতি',
    features: [
      'রেকর্ডেড ক্লাস: ৭০টি',
      'টপিক টেস্ট: ২৮টি (অনলাইন)',
      'Analysis রিপোর্ট ও SMS রেজাল্ট',
      'সার্বক্ষণিক Q & A সার্ভিস'
    ],
    startDate: '২ ডিসেম্বর, ২০২৫',
    originalPrice: 3000,
    pointsRequired: 1000,
    discountPercent: 20,
    badge: 'Written',
    gradient: 'from-rose-500 to-red-600',
    borderColor: 'border-rose-200'
  },
  {
    id: 'bcs-46-viva',
    category: 'bcs',
    title: '৪৬তম বিসিএস ভাইভা কোর্স',
    subtitle: 'ভাইভা প্রস্তুতি',
    features: [
      'Subjectwise Lecture Class: ১২টি',
      'Viva Observation Class: ১০টি',
      'Physically Mock Viva: ২টি',
      'সার্বক্ষণিক Q & A সার্ভিস'
    ],
    startDate: '১২ ডিসেম্বর, ২০২৫',
    originalPrice: 4000,
    pointsRequired: 1200,
    discountPercent: 25,
    badge: 'Viva',
    gradient: 'from-teal-500 to-cyan-600',
    borderColor: 'border-teal-200'
  }
];

const CATEGORIES = [
  { id: 'all', label: 'All Courses', icon: BookOpen },
  { id: 'engineering', label: 'Engineering', icon: Sparkles },
  { id: 'medical', label: 'Medical', icon: Star },
  { id: 'varsity-a', label: "Varsity 'ক'", icon: Trophy },
  { id: 'varsity-b', label: "Varsity 'খ'", icon: Trophy },
  { id: 'bcs', label: 'BCS', icon: Users },
];

export const CoursesRewardsPage: React.FC<CoursesRewardsPageProps> = ({ onBack, userPoints = 2450 }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [claimingId, setClaimingId] = useState<string | null>(null);

  const filteredCourses = selectedCategory === 'all' 
    ? COURSES 
    : COURSES.filter(c => c.category === selectedCategory);

  const handleClaim = (course: Course) => {
    if (userPoints >= course.pointsRequired) {
      setClaimingId(course.id);
      setTimeout(() => {
        alert(`🎉 Congratulations! You've claimed ${course.discountPercent}% discount on "${course.title}"!\n\nA coupon code has been sent to your registered phone number.`);
        setClaimingId(null);
      }, 1500);
    } else {
      alert(`You need ${course.pointsRequired - userPoints} more points to claim this reward.`);
    }
  };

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
      <div className="relative py-16 overflow-hidden bg-slate-900 text-white">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/20 border border-indigo-400/30 rounded-full mb-6">
            <GraduationCap className="w-5 h-5 text-indigo-300" />
            <span className="font-medium text-indigo-300">Course Rewards</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Get Discounts on<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Premium Online Courses!</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Redeem your points to unlock exclusive discounts on Engineering, Medical, Varsity & BCS courses. 
            The more you play, the more you save!
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600'
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const canClaim = userPoints >= course.pointsRequired;
            const discountedPrice = course.originalPrice - (course.originalPrice * course.discountPercent / 100);
            
            return (
              <div 
                key={course.id} 
                className={`bg-white rounded-2xl border ${course.borderColor} shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group`}
              >
                {/* Card Header with Gradient */}
                <div className={`bg-gradient-to-br ${course.gradient} p-6 text-white relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2" />
                  
                  {course.badge && (
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold mb-3">
                      {course.badge}
                    </span>
                  )}
                  <h3 className="text-xl font-bold mb-1 relative z-10">{course.title}</h3>
                  <p className="text-sm text-white/80 relative z-10">{course.subtitle}</p>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {course.features.slice(0, 5).map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                        <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Start Date */}
                  <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
                    <Clock className="w-4 h-4" />
                    <span>কোর্স শুরু: {course.startDate}</span>
                  </div>

                  {/* Pricing */}
                  <div className="bg-slate-50 rounded-xl p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-indigo-600" />
                        <span className="text-sm font-medium text-slate-700">Discount</span>
                      </div>
                      <span className="text-2xl font-bold text-indigo-600">{course.discountPercent}% OFF</span>
                    </div>
                    {course.originalPrice > 0 && (
                      <div className="flex items-center gap-3">
                        <span className="text-slate-400 line-through text-sm">৳{course.originalPrice}</span>
                        <span className="text-lg font-bold text-emerald-600">৳{discountedPrice.toFixed(0)}</span>
                      </div>
                    )}
                  </div>

                  {/* Points Required */}
                  <div className={`flex items-center justify-between p-3 rounded-lg mb-4 ${canClaim ? 'bg-emerald-50' : 'bg-amber-50'}`}>
                    <div className="flex items-center gap-2">
                      <Trophy className={`w-5 h-5 ${canClaim ? 'text-emerald-600' : 'text-amber-600'}`} />
                      <span className={`font-medium ${canClaim ? 'text-emerald-700' : 'text-amber-700'}`}>
                        {course.pointsRequired} Points Required
                      </span>
                    </div>
                    {canClaim ? (
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <span className="text-xs text-amber-600 font-medium">
                        Need {course.pointsRequired - userPoints} more
                      </span>
                    )}
                  </div>

                  {/* Claim Button */}
                  <button
                    onClick={() => handleClaim(course)}
                    disabled={!canClaim || claimingId === course.id}
                    className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                      canClaim
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-lg shadow-indigo-200 active:scale-[0.98]'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {claimingId === course.id ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Claiming...
                      </>
                    ) : canClaim ? (
                      <>
                        <Gift className="w-5 h-5" />
                        Claim Reward
                      </>
                    ) : (
                      <>
                        <Trophy className="w-5 h-5" />
                        Earn More Points
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-16">
            <Gift className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-700 mb-2">No courses in this category</h3>
            <p className="text-slate-500">Check back later for new rewards!</p>
          </div>
        )}

        {/* How It Works */}
        <div className="mt-16 bg-white rounded-2xl border border-slate-200 p-8">
          <h2 className="text-2xl font-bold text-slate-800 text-center mb-8">How to Earn & Redeem Points</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">1. Play Daily Quizzes</h3>
              <p className="text-slate-500 text-sm">Answer questions correctly to earn points. The faster you answer, the more points you get!</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">2. Climb the Leaderboard</h3>
              <p className="text-slate-500 text-sm">Rank higher on the leaderboard to earn bonus points and exclusive rewards.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Gift className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">3. Redeem Discounts</h3>
              <p className="text-slate-500 text-sm">Use your points to claim discounts on premium educational courses. Save big on your learning!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
