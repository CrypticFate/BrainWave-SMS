import React, { useState } from 'react';
import { Zap, Gift, Trophy, ArrowLeft, Sparkles, BookOpen, CheckCircle, Tag, Star, ExternalLink, Copy, ShoppingCart } from 'lucide-react';

interface BooksRewardsPageProps {
  onBack: () => void;
  userPoints?: number;
}

interface Book {
  id: string;
  category: 'bcs' | 'engineering' | 'medical' | 'varsity' | 'admission';
  title: string;
  author: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercent: number;
  pointsRequired: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  badge?: string;
  coverColor: string;
}

const BOOKS: Book[] = [
  // BCS Books
  {
    id: 'bcs-int-relations',
    category: 'bcs',
    title: 'আন্তর্জাতিক সম্পর্ক সংগঠন ও পররাষ্ট্রনীতি',
    author: 'শাহ্ মো: আব্দুল হাই',
    originalPrice: 800,
    discountedPrice: 669,
    discountPercent: 18,
    pointsRequired: 300,
    rating: 4.5,
    reviews: 8,
    inStock: true,
    coverColor: 'from-cyan-500 to-teal-600'
  },
  {
    id: 'bcs-bangladesh-map',
    category: 'bcs',
    title: 'ওরাকল বিসিএস বাংলাদেশ ম্যাপ',
    author: 'ওরাকল সম্পাদনা পর্ষদ',
    originalPrice: 120,
    discountedPrice: 66,
    discountPercent: 45,
    pointsRequired: 150,
    rating: 4.8,
    reviews: 17,
    inStock: true,
    badge: 'Best Seller',
    coverColor: 'from-green-500 to-emerald-600'
  },
  {
    id: 'bcs-46-math-written',
    category: 'bcs',
    title: 'ওরাকল ৪৬তম বিসিএস লিখিত - গাণিতিক যুক্তি',
    author: 'ওরাকল সম্পাদনা পর্ষদ',
    originalPrice: 1100,
    discountedPrice: 619,
    discountPercent: 44,
    pointsRequired: 400,
    rating: 5,
    reviews: 1,
    inStock: true,
    badge: 'New',
    coverColor: 'from-amber-500 to-orange-600'
  },
  {
    id: 'bcs-int-affairs',
    category: 'bcs',
    title: 'আন্তর্জাতিক বিষয়াবলি',
    author: 'এম আরাফাত চৌধুরী',
    originalPrice: 420,
    discountedPrice: 239,
    discountPercent: 43,
    pointsRequired: 200,
    rating: 4.5,
    reviews: 1,
    inStock: true,
    coverColor: 'from-purple-500 to-violet-600'
  },
  {
    id: 'bcs-prelim-questionbank',
    category: 'bcs',
    title: 'বিসিএস প্রিলিমিনারি প্রশ্নব্যাংক - বাংলাদেশ বিষয়াবলি',
    author: 'ক্যারিয়ার বুক ক্লাব',
    originalPrice: 212,
    discountedPrice: 129,
    discountPercent: 39,
    pointsRequired: 150,
    rating: 4.5,
    reviews: 6,
    inStock: true,
    coverColor: 'from-blue-500 to-indigo-600'
  },
  {
    id: 'bcs-prelim-math-science',
    category: 'bcs',
    title: 'বিসিএস প্রিলিমিনারি প্রশ্নব্যাংক - গাণিতিক যুক্তি, মানসিক দক্ষতা, সাধারণ বিজ্ঞান',
    author: 'ক্যারিয়ার বুক ক্লাব',
    originalPrice: 212,
    discountedPrice: 120,
    discountPercent: 43,
    pointsRequired: 150,
    rating: 4.3,
    reviews: 4,
    inStock: true,
    coverColor: 'from-rose-500 to-pink-600'
  },
  {
    id: 'bcs-rachana-prabandha',
    category: 'bcs',
    title: 'রচনা ও প্রবন্ধ',
    author: 'বিচারপতি মুহাম্মদ হাবিবুর রহমান',
    originalPrice: 500,
    discountedPrice: 379,
    discountPercent: 24,
    pointsRequired: 250,
    rating: 4,
    reviews: 6,
    inStock: true,
    coverColor: 'from-slate-600 to-gray-700'
  },
  {
    id: 'bcs-english-literature',
    category: 'bcs',
    title: 'ইংলিশ লিটারেচার ইন কম্পিটিটিভ এক্সাম',
    author: 'মুহাম্মাদ মহিউদ্দিন মাহী',
    originalPrice: 250,
    discountedPrice: 149,
    discountPercent: 40,
    pointsRequired: 150,
    rating: 4,
    reviews: 4,
    inStock: true,
    coverColor: 'from-indigo-500 to-blue-600'
  },
  {
    id: 'bcs-labor-law',
    category: 'bcs',
    title: 'বাংলাদেশ শ্রম আইন ও বিধিমালা',
    author: 'মোহাম্মদ সোহেল আহমদ',
    originalPrice: 1200,
    discountedPrice: 669,
    discountPercent: 44,
    pointsRequired: 400,
    rating: 4.5,
    reviews: 6,
    inStock: true,
    coverColor: 'from-emerald-500 to-green-600'
  },
  // Engineering Books
  {
    id: 'eng-psc-digest',
    category: 'engineering',
    title: 'ইজি টেকনিকপি এস সি নন-ক্যাডার প্রিলিমিনারি জব ডাইজেস্ট',
    author: 'অপটিমাম পাবলিকেশন্স সম্পাদনা পরিষদ',
    originalPrice: 300,
    discountedPrice: 169,
    discountPercent: 44,
    pointsRequired: 200,
    rating: 4.5,
    reviews: 6,
    inStock: true,
    coverColor: 'from-cyan-500 to-blue-600'
  },
  {
    id: 'eng-buet-physics',
    category: 'engineering',
    title: 'বুয়েট পদার্থ ১ম ও ২য় পত্র',
    author: 'জয়কলি সম্পাদনা পরিষদ',
    originalPrice: 825,
    discountedPrice: 569,
    discountPercent: 31,
    pointsRequired: 350,
    rating: 4.5,
    reviews: 2,
    inStock: true,
    coverColor: 'from-violet-500 to-purple-600'
  },
  {
    id: 'eng-buet-questionbank',
    category: 'engineering',
    title: 'বুয়েট প্রশ্নব্যাংক',
    author: 'জয়কলি সম্পাদনা পরিষদ',
    originalPrice: 900,
    discountedPrice: 599,
    discountPercent: 33,
    pointsRequired: 400,
    rating: 5,
    reviews: 1,
    inStock: true,
    badge: 'Popular',
    coverColor: 'from-red-500 to-rose-600'
  },
  {
    id: 'eng-buet-kheli',
    category: 'engineering',
    title: 'বুয়েট খেলি',
    author: 'জয়কলি সম্পাদনা পরিষদ',
    originalPrice: 825,
    discountedPrice: 569,
    discountPercent: 31,
    pointsRequired: 350,
    rating: 4,
    reviews: 2,
    inStock: true,
    coverColor: 'from-blue-500 to-indigo-600'
  },
  {
    id: 'eng-polytechnic-guide',
    category: 'engineering',
    title: 'পলিটেকনিক ডিপ্লোমা ভর্তি গাইড',
    author: 'অর্কিড সম্পাদনা পর্ষদ',
    originalPrice: 400,
    discountedPrice: 249,
    discountPercent: 38,
    pointsRequired: 200,
    rating: 3.5,
    reviews: 3,
    inStock: true,
    coverColor: 'from-orange-500 to-amber-600'
  },
  {
    id: 'eng-academic-admission',
    category: 'engineering',
    title: 'একাডেমিক ২ এডমিশন - গাণিতিক পদার্থবিজ্ঞান ভেক্টর',
    author: 'মোমেন তানজোয়ার নামিত',
    originalPrice: 200,
    discountedPrice: 150,
    discountPercent: 25,
    pointsRequired: 150,
    rating: 4.5,
    reviews: 1,
    inStock: true,
    coverColor: 'from-teal-500 to-cyan-600'
  },
  // Medical & Varsity Books
  {
    id: 'med-marine-bichitra',
    category: 'medical',
    title: 'মেরিন বিচিত্রা',
    author: 'জয়কলি সম্পাদনা পরিষদ',
    originalPrice: 750,
    discountedPrice: 519,
    discountPercent: 31,
    pointsRequired: 350,
    rating: 4.5,
    reviews: 3,
    inStock: true,
    coverColor: 'from-blue-600 to-cyan-600'
  },
  {
    id: 'med-aspect-physics',
    category: 'medical',
    title: 'Aspect Physics (ইউনিভার্সিটি, ইঞ্জিনিয়ারিং, মেডিকেল, এইচএসসি)',
    author: 'মো: সুমন হোসেন',
    originalPrice: 756,
    discountedPrice: 569,
    discountPercent: 25,
    pointsRequired: 350,
    rating: 4.5,
    reviews: 2,
    inStock: true,
    coverColor: 'from-indigo-500 to-violet-600'
  },
  {
    id: 'med-chemistry-plus',
    category: 'medical',
    title: 'Chemistry Plus ১ম ও ২য় পত্র',
    author: 'মো: হোসেন আলী',
    originalPrice: 756,
    discountedPrice: 569,
    discountPercent: 25,
    pointsRequired: 350,
    rating: 4.5,
    reviews: 3,
    inStock: true,
    coverColor: 'from-emerald-500 to-teal-600'
  },
  {
    id: 'med-aspect-math',
    category: 'medical',
    title: 'Aspect Math (ইউনিভার্সিটি, ইঞ্জিনিয়ারিং, এইচএসসি)',
    author: 'ইঞ্জিনিয়ার মো: শামীম হোসেন',
    originalPrice: 756,
    discountedPrice: 569,
    discountPercent: 25,
    pointsRequired: 350,
    rating: 4.5,
    reviews: 2,
    inStock: true,
    coverColor: 'from-pink-500 to-rose-600'
  },
  // Varsity Admission Books
  {
    id: 'var-qna-suggestion',
    category: 'varsity',
    title: 'ভার্সিটি এ ইউনিট সাজেশন - QNA DU/Varsity A Unit',
    author: 'ASM আনাস ফেরদৌস ও রাহাত নোমান',
    originalPrice: 72,
    discountedPrice: 72,
    discountPercent: 0,
    pointsRequired: 100,
    rating: 4,
    reviews: 22,
    inStock: true,
    badge: '#3 Best Seller',
    coverColor: 'from-yellow-500 to-amber-600'
  },
  {
    id: 'var-admission-pocket',
    category: 'varsity',
    title: 'এডমিশন পকেট বই ইঞ্জিনিয়ারিং ও ভার্সিটি',
    author: 'রয়েল সম্পাদনা পর্ষদ',
    originalPrice: 220,
    discountedPrice: 191,
    discountPercent: 13,
    pointsRequired: 150,
    rating: 4.5,
    reviews: 1,
    inStock: true,
    coverColor: 'from-red-500 to-orange-600'
  },
  {
    id: 'var-cuet-iut',
    category: 'varsity',
    title: 'কিউএনএ আইইউটি এনালাইসিস মেগাবুক এন্ড প্রশ্নব্যাংক',
    author: 'কিউএনএ পাবলিকেশন্স লেখক পরিষদ',
    originalPrice: 700,
    discountedPrice: 599,
    discountPercent: 14,
    pointsRequired: 350,
    rating: 4.5,
    reviews: 3,
    inStock: true,
    coverColor: 'from-cyan-500 to-blue-600'
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All Books', icon: BookOpen },
  { id: 'bcs', label: 'BCS', icon: Star },
  { id: 'engineering', label: 'Engineering', icon: Sparkles },
  { id: 'medical', label: 'Medical', icon: Trophy },
  { id: 'varsity', label: 'Varsity', icon: Gift },
];

export const BooksRewardsPage: React.FC<BooksRewardsPageProps> = ({ onBack, userPoints = 2450 }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [claimingId, setClaimingId] = useState<string | null>(null);
  const [claimedCodes, setClaimedCodes] = useState<Record<string, string>>({});

  const filteredBooks = selectedCategory === 'all' 
    ? BOOKS 
    : BOOKS.filter(b => b.category === selectedCategory);

  const generatePromoCode = (): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = 'BRAINWAVE';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const handleClaim = (book: Book) => {
    if (userPoints >= book.pointsRequired) {
      setClaimingId(book.id);
      setTimeout(() => {
        const promoCode = generatePromoCode();
        setClaimedCodes(prev => ({ ...prev, [book.id]: promoCode }));
        setClaimingId(null);
      }, 1500);
    } else {
      alert(`You need ${book.pointsRequired - userPoints} more points to claim this reward.`);
    }
  };

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    alert('Promo code copied to clipboard!');
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />);
    }
    if (hasHalfStar) {
      stars.push(<Star key="half" className="w-3 h-3 fill-yellow-400/50 text-yellow-400" />);
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push(<Star key={i} className="w-3 h-3 text-slate-300" />);
    }
    return stars;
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
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-amber-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-orange-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/20 border border-amber-400/30 rounded-full mb-6">
            <BookOpen className="w-5 h-5 text-amber-300" />
            <span className="font-medium text-amber-300">Book Rewards</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Get Discount Codes for<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Premium Books!</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-6">
            Redeem your points to get exclusive promo codes for Rokomari.com. 
            Save big on BCS, Engineering, Medical & Varsity admission books!
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg">
            <ShoppingCart className="w-5 h-5 text-amber-400" />
            <span className="text-sm text-white">Use promo codes at <span className="font-bold text-amber-400">rokomari.com</span></span>
          </div>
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
                    ? 'bg-amber-600 text-white shadow-lg shadow-amber-200'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-amber-300 hover:text-amber-600'
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBooks.map((book) => {
            const canClaim = userPoints >= book.pointsRequired;
            const hasClaimed = claimedCodes[book.id];
            
            return (
              <div 
                key={book.id} 
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                {/* Card Header with Gradient */}
                <div className={`bg-gradient-to-br ${book.coverColor} p-4 text-white relative overflow-hidden h-32`}>
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                  <div className="absolute bottom-0 left-0 w-16 h-16 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2" />
                  
                  {/* Discount Badge */}
                  {book.discountPercent > 0 && (
                    <span className="absolute top-3 left-3 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                      {book.discountPercent}% OFF
                    </span>
                  )}
                  
                  {book.badge && (
                    <span className="absolute top-3 right-3 px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold">
                      {book.badge}
                    </span>
                  )}
                  
                  <div className="absolute bottom-3 left-3 right-3">
                    <BookOpen className="w-8 h-8 text-white/80 mb-1" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4">
                  {/* Title */}
                  <h3 className="text-sm font-bold text-slate-800 mb-1 line-clamp-2 min-h-[2.5rem]">
                    {book.title}
                  </h3>
                  <p className="text-xs text-slate-500 mb-2 line-clamp-1">{book.author}</p>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    <div className="flex items-center">
                      {renderStars(book.rating)}
                    </div>
                    <span className="text-xs text-slate-400">({book.reviews})</span>
                  </div>

                  {/* Stock Status */}
                  <div className="flex items-center gap-1 text-xs text-emerald-600 mb-3">
                    <CheckCircle className="w-3 h-3" />
                    <span>Product In Stock</span>
                  </div>

                  {/* Pricing */}
                  <div className="flex items-center gap-2 mb-3">
                    {book.originalPrice !== book.discountedPrice && (
                      <span className="text-slate-400 line-through text-sm">৳{book.originalPrice}</span>
                    )}
                    <span className="text-lg font-bold text-emerald-600">৳{book.discountedPrice}</span>
                  </div>

                  {/* Points Required */}
                  <div className={`flex items-center justify-between p-2 rounded-lg mb-3 ${canClaim ? 'bg-emerald-50' : 'bg-amber-50'}`}>
                    <div className="flex items-center gap-1">
                      <Trophy className={`w-4 h-4 ${canClaim ? 'text-emerald-600' : 'text-amber-600'}`} />
                      <span className={`text-xs font-medium ${canClaim ? 'text-emerald-700' : 'text-amber-700'}`}>
                        {book.pointsRequired} Points
                      </span>
                    </div>
                    {canClaim && !hasClaimed && (
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                    )}
                  </div>

                  {/* Claimed Promo Code */}
                  {hasClaimed ? (
                    <div className="space-y-2">
                      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                        <p className="text-xs text-emerald-600 font-medium mb-1">Your Promo Code:</p>
                        <div className="flex items-center justify-between gap-2">
                          <code className="text-sm font-bold text-emerald-700 bg-white px-2 py-1 rounded border border-emerald-200">
                            {hasClaimed}
                          </code>
                          <button
                            onClick={() => copyToClipboard(hasClaimed)}
                            className="p-1.5 bg-emerald-100 hover:bg-emerald-200 rounded-lg transition-colors"
                          >
                            <Copy className="w-4 h-4 text-emerald-600" />
                          </button>
                        </div>
                      </div>
                      <a
                        href="https://www.rokomari.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 rounded-lg font-medium text-xs bg-amber-500 text-white hover:bg-amber-600 transition-colors flex items-center justify-center gap-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Shop on Rokomari
                      </a>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleClaim(book)}
                      disabled={!canClaim || claimingId === book.id}
                      className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${
                        canClaim
                          ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 shadow-lg shadow-amber-200 active:scale-[0.98]'
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {claimingId === book.id ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Generating...
                        </>
                      ) : canClaim ? (
                        <>
                          <Gift className="w-4 h-4" />
                          Get Promo Code
                        </>
                      ) : (
                        <>
                          <Trophy className="w-4 h-4" />
                          Need {book.pointsRequired - userPoints} more
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredBooks.length === 0 && (
          <div className="text-center py-16">
            <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-700 mb-2">No books in this category</h3>
            <p className="text-slate-500">Check back later for new rewards!</p>
          </div>
        )}

        {/* How to Use Section */}
        <div className="mt-16 bg-white rounded-2xl border border-slate-200 p-8">
          <h2 className="text-2xl font-bold text-slate-800 text-center mb-8">How to Use Promo Codes</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-7 h-7 text-amber-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">1. Earn Points</h3>
              <p className="text-slate-500 text-sm">Play quizzes and earn points</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Gift className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">2. Get Code</h3>
              <p className="text-slate-500 text-sm">Redeem points for promo code</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Copy className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">3. Copy Code</h3>
              <p className="text-slate-500 text-sm">Copy your unique promo code</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">4. Shop & Save</h3>
              <p className="text-slate-500 text-sm">Use code at rokomari.com checkout</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
