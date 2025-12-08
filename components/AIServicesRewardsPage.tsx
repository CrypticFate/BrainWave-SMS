import React, { useState } from 'react';
import { Zap, Gift, Trophy, ArrowLeft, Sparkles, Bot, CheckCircle, Copy, ExternalLink, Clock, Star, Crown, Cpu } from 'lucide-react';

interface AIServicesRewardsPageProps {
  onBack: () => void;
  userPoints?: number;
}

type Duration = '1-month' | '6-months' | '1-year';
type AIProvider = 'chatgpt' | 'claude' | 'gemini' | 'perplexity' | 'copilot' | 'midjourney' | 'notion' | 'grammarly';

interface AIService {
  id: string;
  provider: AIProvider;
  name: string;
  description: string;
  logoUrl: string;
  logoBg: string;
  logoColor: string;
  bgGradient: string;
  features: string[];
  plans: {
    duration: Duration;
    label: string;
    pointsRequired: number;
    originalPrice: string;
    badge?: string;
  }[];
  website: string;
}

const AI_SERVICES: AIService[] = [
  {
    id: 'chatgpt',
    provider: 'chatgpt',
    name: 'ChatGPT Plus',
    description: 'OpenAI\'s most advanced AI assistant with GPT-4, DALL-E, and more.',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg',
    logoBg: 'bg-[#10a37f]',
    logoColor: 'from-[#10a37f] to-[#1a7f64]',
    bgGradient: 'from-emerald-500/10 to-teal-500/10',
    features: [
      'GPT-4o & GPT-4 access',
      'DALL-E image generation',
      'Advanced data analysis',
      'Custom GPTs',
      'Priority access during peak times'
    ],
    plans: [
      { duration: '1-month', label: '1 Month', pointsRequired: 2000, originalPrice: '$20' },
      { duration: '6-months', label: '6 Months', pointsRequired: 10000, originalPrice: '$120', badge: 'Save 17%' },
      { duration: '1-year', label: '1 Year', pointsRequired: 18000, originalPrice: '$240', badge: 'Best Value' }
    ],
    website: 'https://chat.openai.com'
  },
  {
    id: 'claude',
    provider: 'claude',
    name: 'Claude Pro',
    description: 'Anthropic\'s AI assistant known for thoughtful, nuanced responses.',
    logoUrl: 'https://play-lh.googleusercontent.com/4xyj5OqHjDGoJffcJTLY3ACkfIdVGRvJqsBV4X9dETMqLNEdMC_5vXKOutS0X-cjQA=w480-h960-rw',
    logoBg: 'bg-[#D97757]',
    logoColor: 'from-[#D97757] to-[#cc5d3d]',
    bgGradient: 'from-orange-500/10 to-amber-500/10',
    features: [
      'Claude 3.5 Sonnet access',
      '5x more usage than free',
      'Priority access',
      'Early access to new features',
      'Longer context windows'
    ],
    plans: [
      { duration: '1-month', label: '1 Month', pointsRequired: 2000, originalPrice: '$20' },
      { duration: '6-months', label: '6 Months', pointsRequired: 10000, originalPrice: '$120', badge: 'Save 17%' },
      { duration: '1-year', label: '1 Year', pointsRequired: 18000, originalPrice: '$240', badge: 'Best Value' }
    ],
    website: 'https://claude.ai'
  },
  {
    id: 'gemini',
    provider: 'gemini',
    name: 'Gemini Advanced',
    description: 'Google\'s most capable AI with Gemini Ultra model.',
    logoUrl: 'https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg',
    logoBg: 'bg-white',
    logoColor: 'from-[#4285f4] to-[#ea4335]',
    bgGradient: 'from-blue-500/10 to-indigo-500/10',
    features: [
      'Gemini Ultra 1.0 access',
      '2TB Google One storage',
      'Integration with Google apps',
      'Advanced coding assistance',
      'Complex reasoning tasks'
    ],
    plans: [
      { duration: '1-month', label: '1 Month', pointsRequired: 2000, originalPrice: '$20' },
      { duration: '6-months', label: '6 Months', pointsRequired: 10000, originalPrice: '$120', badge: 'Save 17%' },
      { duration: '1-year', label: '1 Year', pointsRequired: 18000, originalPrice: '$240', badge: 'Best Value' }
    ],
    website: 'https://gemini.google.com'
  },
  {
    id: 'perplexity',
    provider: 'perplexity',
    name: 'Perplexity Pro',
    description: 'AI-powered search engine with real-time information.',
    logoUrl: 'https://pbs.twimg.com/profile_images/1798110641414443008/XP8gyBaY_400x400.jpg',
    logoBg: 'bg-[#1a1a1a]',
    logoColor: 'from-[#20808D] to-[#1a6b75]',
    bgGradient: 'from-cyan-500/10 to-blue-500/10',
    features: [
      'Unlimited Pro searches',
      'GPT-4 & Claude access',
      'File upload & analysis',
      'API access included',
      'Priority support'
    ],
    plans: [
      { duration: '1-month', label: '1 Month', pointsRequired: 2000, originalPrice: '$20' },
      { duration: '6-months', label: '6 Months', pointsRequired: 10000, originalPrice: '$120', badge: 'Save 17%' },
      { duration: '1-year', label: '1 Year', pointsRequired: 18000, originalPrice: '$240', badge: 'Best Value' }
    ],
    website: 'https://perplexity.ai'
  },
  {
    id: 'copilot',
    provider: 'copilot',
    name: 'GitHub Copilot',
    description: 'AI pair programmer that helps you write code faster.',
    logoUrl: 'https://github.githubassets.com/images/modules/site/copilot/copilot-logo.svg',
    logoBg: 'bg-[#000000]',
    logoColor: 'from-[#6e40c9] to-[#238636]',
    bgGradient: 'from-gray-500/10 to-slate-500/10',
    features: [
      'Code suggestions in real-time',
      'Works in your IDE',
      'Multiple language support',
      'Code explanations',
      'Test generation'
    ],
    plans: [
      { duration: '1-month', label: '1 Month', pointsRequired: 1000, originalPrice: '$10' },
      { duration: '6-months', label: '6 Months', pointsRequired: 5000, originalPrice: '$60', badge: 'Save 17%' },
      { duration: '1-year', label: '1 Year', pointsRequired: 9000, originalPrice: '$120', badge: 'Best Value' }
    ],
    website: 'https://github.com/features/copilot'
  },
  {
    id: 'midjourney',
    provider: 'midjourney',
    name: 'Midjourney',
    description: 'Create stunning AI-generated artwork and images.',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Midjourney_Emblem.png',
    logoBg: 'bg-[#000000]',
    logoColor: 'from-[#000000] to-[#333333]',
    bgGradient: 'from-purple-500/10 to-pink-500/10',
    features: [
      'Unlimited image generations',
      'Fast GPU access',
      'Private mode',
      'Commercial usage rights',
      'Early access to new features'
    ],
    plans: [
      { duration: '1-month', label: '1 Month', pointsRequired: 3000, originalPrice: '$30' },
      { duration: '6-months', label: '6 Months', pointsRequired: 15000, originalPrice: '$180', badge: 'Save 17%' },
      { duration: '1-year', label: '1 Year', pointsRequired: 27000, originalPrice: '$360', badge: 'Best Value' }
    ],
    website: 'https://midjourney.com'
  },
  {
    id: 'notion-ai',
    provider: 'notion',
    name: 'Notion AI',
    description: 'AI-powered workspace for notes, docs, and collaboration.',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png',
    logoBg: 'bg-[#000000]',
    logoColor: 'from-[#000000] to-[#191919]',
    bgGradient: 'from-slate-500/10 to-gray-500/10',
    features: [
      'AI writing assistant',
      'Summarize documents',
      'Translate content',
      'Brainstorm ideas',
      'Generate action items'
    ],
    plans: [
      { duration: '1-month', label: '1 Month', pointsRequired: 1000, originalPrice: '$10' },
      { duration: '6-months', label: '6 Months', pointsRequired: 5000, originalPrice: '$60', badge: 'Save 17%' },
      { duration: '1-year', label: '1 Year', pointsRequired: 9000, originalPrice: '$120', badge: 'Best Value' }
    ],
    website: 'https://notion.so'
  },
  {
    id: 'grammarly',
    provider: 'grammarly',
    name: 'Grammarly Premium',
    description: 'AI-powered writing assistant for error-free communication.',
    logoUrl: 'https://pbs.twimg.com/profile_images/1798413287098654720/RQ_3k_iB_400x400.jpg',
    logoBg: 'bg-white',
    logoColor: 'from-[#15C39A] to-[#10a37f]',
    bgGradient: 'from-green-500/10 to-emerald-500/10',
    features: [
      'Advanced grammar checks',
      'Tone detection',
      'Plagiarism checker',
      'Writing suggestions',
      'Works everywhere you write'
    ],
    plans: [
      { duration: '1-month', label: '1 Month', pointsRequired: 1200, originalPrice: '$12' },
      { duration: '6-months', label: '6 Months', pointsRequired: 6000, originalPrice: '$72', badge: 'Save 17%' },
      { duration: '1-year', label: '1 Year', pointsRequired: 10000, originalPrice: '$144', badge: 'Best Value' }
    ],
    website: 'https://grammarly.com'
  }
];

const DURATION_FILTERS = [
  { id: 'all', label: 'All Plans' },
  { id: '1-month', label: '1 Month' },
  { id: '6-months', label: '6 Months' },
  { id: '1-year', label: '1 Year' }
];

export const AIServicesRewardsPage: React.FC<AIServicesRewardsPageProps> = ({ onBack, userPoints = 2450 }) => {
  const [selectedDuration, setSelectedDuration] = useState<string>('all');
  const [claimingId, setClaimingId] = useState<string | null>(null);
  const [claimedCodes, setClaimedCodes] = useState<Record<string, { code: string; plan: string }>>({});

  const generateSubscriptionCode = (): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = 'BWAI';
    for (let i = 0; i < 8; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const handleClaim = (service: AIService, plan: typeof service.plans[0]) => {
    const claimKey = `${service.id}-${plan.duration}`;
    if (userPoints >= plan.pointsRequired) {
      setClaimingId(claimKey);
      setTimeout(() => {
        const code = generateSubscriptionCode();
        setClaimedCodes(prev => ({ 
          ...prev, 
          [claimKey]: { code, plan: plan.label } 
        }));
        setClaimingId(null);
      }, 1500);
    } else {
      alert(`You need ${plan.pointsRequired - userPoints} more points to claim this reward.`);
    }
  };

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    alert('Subscription code copied to clipboard!');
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
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-violet-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20"></div>
          <div className="absolute top-[30%] left-[30%] w-[400px] h-[400px] bg-pink-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-15"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-500/20 border border-violet-400/30 rounded-full mb-6">
            <Bot className="w-5 h-5 text-violet-300" />
            <span className="font-medium text-violet-300">AI Services Rewards</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Get Premium Access to<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400">World's Best AI Services!</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-6">
            Redeem your points for subscription codes to ChatGPT, Claude, Gemini, Perplexity, and more. 
            Choose your plan duration and unlock the power of AI!
          </p>
          <div className="inline-flex items-center gap-4 px-6 py-3 bg-white/10 border border-white/20 rounded-xl">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-cyan-400" />
              <span className="text-sm text-white">1 Month</span>
            </div>
            <div className="w-px h-6 bg-white/20" />
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400" />
              <span className="text-sm text-white">6 Months</span>
            </div>
            <div className="w-px h-6 bg-white/20" />
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-yellow-400" />
              <span className="text-sm text-white">1 Year</span>
            </div>
          </div>
        </div>
      </div>

      {/* Duration Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          {DURATION_FILTERS.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedDuration(filter.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all ${
                selectedDuration === filter.id
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-200'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-violet-300 hover:text-violet-600'
              }`}
            >
              {filter.id === '1-year' && <Crown className="w-4 h-4" />}
              {filter.id === '6-months' && <Star className="w-4 h-4" />}
              {filter.id === '1-month' && <Clock className="w-4 h-4" />}
              {filter.id === 'all' && <Cpu className="w-4 h-4" />}
              {filter.label}
            </button>
          ))}
        </div>

        {/* AI Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {AI_SERVICES.map((service) => {
            const filteredPlans = selectedDuration === 'all' 
              ? service.plans 
              : service.plans.filter(p => p.duration === selectedDuration);
            
            if (filteredPlans.length === 0) return null;

            return (
              <div 
                key={service.id} 
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Service Header */}
                <div className={`bg-gradient-to-br ${service.logoColor} p-6 text-white relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2" />
                  
                  <div className="flex items-start justify-between relative z-10">
                    <div>
                      <div className={`w-14 h-14 ${service.logoBg} rounded-xl flex items-center justify-center mb-3 shadow-lg`}>
                        <img 
                          src={service.logoUrl} 
                          alt={`${service.name} logo`}
                          className="w-10 h-10 object-contain"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                          }}
                        />
                      </div>
                      <h3 className="text-2xl font-bold mb-1">{service.name}</h3>
                      <p className="text-sm text-white/80">{service.description}</p>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="p-6 border-b border-slate-100">
                  <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Features</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {service.features.slice(0, 4).map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Plans */}
                <div className="p-6">
                  <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">Choose Your Plan</h4>
                  <div className="space-y-3">
                    {filteredPlans.map((plan) => {
                      const claimKey = `${service.id}-${plan.duration}`;
                      const canClaim = userPoints >= plan.pointsRequired;
                      const hasClaimed = claimedCodes[claimKey];

                      return (
                        <div 
                          key={plan.duration}
                          className={`rounded-xl border-2 transition-all ${
                            plan.badge?.includes('Best') 
                              ? 'border-violet-300 bg-violet-50' 
                              : 'border-slate-200 bg-slate-50'
                          }`}
                        >
                          <div className="p-4">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                  plan.duration === '1-year' 
                                    ? 'bg-yellow-100' 
                                    : plan.duration === '6-months' 
                                      ? 'bg-amber-100' 
                                      : 'bg-slate-200'
                                }`}>
                                  {plan.duration === '1-year' && <Crown className="w-5 h-5 text-yellow-600" />}
                                  {plan.duration === '6-months' && <Star className="w-5 h-5 text-amber-600" />}
                                  {plan.duration === '1-month' && <Clock className="w-5 h-5 text-slate-600" />}
                                </div>
                                <div>
                                  <p className="font-bold text-slate-800">{plan.label}</p>
                                  <p className="text-xs text-slate-500">Value: {plan.originalPrice}</p>
                                </div>
                              </div>
                              {plan.badge && (
                                <span className={`px-2 py-1 text-xs font-bold rounded-full ${
                                  plan.badge.includes('Best') 
                                    ? 'bg-violet-600 text-white' 
                                    : 'bg-amber-100 text-amber-700'
                                }`}>
                                  {plan.badge}
                                </span>
                              )}
                            </div>

                            {/* Points & Claim */}
                            <div className={`flex items-center justify-between p-2 rounded-lg mb-3 ${
                              canClaim ? 'bg-emerald-50' : 'bg-amber-50'
                            }`}>
                              <div className="flex items-center gap-2">
                                <Trophy className={`w-4 h-4 ${canClaim ? 'text-emerald-600' : 'text-amber-600'}`} />
                                <span className={`text-sm font-medium ${canClaim ? 'text-emerald-700' : 'text-amber-700'}`}>
                                  {plan.pointsRequired.toLocaleString()} Points
                                </span>
                              </div>
                              {canClaim && !hasClaimed && (
                                <CheckCircle className="w-4 h-4 text-emerald-600" />
                              )}
                            </div>

                            {/* Claimed Code or Claim Button */}
                            {hasClaimed ? (
                              <div className="space-y-2">
                                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                                  <p className="text-xs text-emerald-600 font-medium mb-1">Your Subscription Code:</p>
                                  <div className="flex items-center justify-between gap-2">
                                    <code className="text-sm font-bold text-emerald-700 bg-white px-2 py-1 rounded border border-emerald-200">
                                      {hasClaimed.code}
                                    </code>
                                    <button
                                      onClick={() => copyToClipboard(hasClaimed.code)}
                                      className="p-1.5 bg-emerald-100 hover:bg-emerald-200 rounded-lg transition-colors"
                                    >
                                      <Copy className="w-4 h-4 text-emerald-600" />
                                    </button>
                                  </div>
                                </div>
                                <a
                                  href={service.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="w-full py-2 rounded-lg font-medium text-xs bg-violet-500 text-white hover:bg-violet-600 transition-colors flex items-center justify-center gap-2"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                  Activate on {service.name}
                                </a>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleClaim(service, plan)}
                                disabled={!canClaim || claimingId === claimKey}
                                className={`w-full py-2.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                                  canClaim
                                    ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:from-violet-700 hover:to-purple-700 shadow-lg shadow-violet-200 active:scale-[0.98]'
                                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                }`}
                              >
                                {claimingId === claimKey ? (
                                  <>
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    Generating...
                                  </>
                                ) : canClaim ? (
                                  <>
                                    <Gift className="w-4 h-4" />
                                    Claim {plan.label} Access
                                  </>
                                ) : (
                                  <>
                                    <Trophy className="w-4 h-4" />
                                    Need {(plan.pointsRequired - userPoints).toLocaleString()} more
                                  </>
                                )}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* How to Use Section */}
        <div className="mt-16 bg-white rounded-2xl border border-slate-200 p-8">
          <h2 className="text-2xl font-bold text-slate-800 text-center mb-8">How to Redeem AI Subscriptions</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-14 h-14 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-7 h-7 text-violet-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">1. Earn Points</h3>
              <p className="text-slate-500 text-sm">Play quizzes and accumulate points</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Bot className="w-7 h-7 text-pink-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">2. Choose AI Service</h3>
              <p className="text-slate-500 text-sm">Select your preferred AI platform</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Gift className="w-7 h-7 text-cyan-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">3. Get Code</h3>
              <p className="text-slate-500 text-sm">Receive your subscription code</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">4. Activate</h3>
              <p className="text-slate-500 text-sm">Use code on the AI platform</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
            <p className="text-3xl font-bold text-violet-600">8+</p>
            <p className="text-sm text-slate-500">AI Services</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
            <p className="text-3xl font-bold text-pink-600">3</p>
            <p className="text-sm text-slate-500">Plan Durations</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
            <p className="text-3xl font-bold text-cyan-600">$360</p>
            <p className="text-sm text-slate-500">Max Value</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
            <p className="text-3xl font-bold text-emerald-600">17%</p>
            <p className="text-sm text-slate-500">Save on Annual</p>
          </div>
        </div>
      </div>
    </div>
  );
};
