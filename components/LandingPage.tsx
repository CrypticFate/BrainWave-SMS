import React, { useState } from 'react';
import { 
  Phone, 
  KeyRound, 
  CheckCircle, 
  Trophy, 
  MessageSquare, 
  Zap, 
  Users, 
  Star, 
  ShieldCheck, 
  HelpCircle, 
  ArrowRight,
  Target,
  Gift
} from 'lucide-react';
import { applinkService } from '../services/applinkService';
import { SubscriptionStep, UserLeaderboard, QuizCategory } from '../types';

const MOCK_LEADERBOARD: UserLeaderboard[] = [
  { rank: 1, maskedPhone: "017****4589", score: 980, category: QuizCategory.GENERAL },
  { rank: 2, maskedPhone: "019****1234", score: 950, category: QuizCategory.SPORTS },
  { rank: 3, maskedPhone: "018****9988", score: 920, category: QuizCategory.SCIENCE },
  { rank: 4, maskedPhone: "016****2211", score: 890, category: QuizCategory.GENERAL },
  { rank: 5, maskedPhone: "013****7744", score: 850, category: QuizCategory.HISTORY },
];

const TESTIMONIALS = [
  { name: "Rahim U.", role: "Student, Dhaka", text: "I play every day on the bus. No internet needed, just quick fun!", rating: 5 },
  { name: "Fatima K.", role: "Homemaker, Sylhet", text: "My son and I compete every evening. It's become a family ritual.", rating: 5 },
  { name: "Sujon A.", role: "Shopkeeper, Comilla", text: "Finally a game that works on my Nokia phone. Love the cricket quizzes.", rating: 4 }
];

const FAQS = [
  { q: "How much does it cost?", a: "The subscription fee is 2.00 BDT + VAT per day. This covers all daily quizzes and prizes." },
  { q: "Do I need a smartphone?", a: "No! BrainWave works on any mobile phone with SMS capability, including feature phones." },
  { q: "How do I win?", a: "Answer questions correctly and quickly. Top scorers receive daily glory on the leaderboard and weekly prizes." },
  { q: "How do I stop?", a: "You can unsubscribe anytime by replying STOP to the quiz SMS or using the cancel option here." }
];

interface LandingPageProps {
  onLogin: () => void;
  onRewards: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLogin, onRewards }) => {
  const [step, setStep] = useState<SubscriptionStep>(SubscriptionStep.INPUT_DETAILS);
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<QuizCategory>(QuizCategory.GENERAL);
  const [otp, setOtp] = useState('');
  const [referenceNo, setReferenceNo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const scrollToSubscribe = () => {
    document.getElementById('subscribe-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await applinkService.requestOtp(phone);
      if (response.statusCode === "S1000") {
        setReferenceNo(response.referenceNo);
        setStep(SubscriptionStep.INPUT_OTP);
      } else {
        setError('Failed to send OTP. Please try again.');
      }
    } catch (err) {
      setError('Network error. Check console.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await applinkService.verifyOtp(phone, referenceNo, otp, category);
      if (response.statusCode === "S1000") {
        setStep(SubscriptionStep.SUCCESS);
      } else {
        setError('Invalid OTP.');
      }
    } catch (err) {
      setError('Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* 1. Navbar */}
      <nav className="fixed w-full z-50 bg-slate-900/90 backdrop-blur-md border-b border-white/10 text-white">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Zap className="text-yellow-400 w-6 h-6 fill-current" />
            <span className="text-xl font-bold tracking-tight">BrainWave SMS</span>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={scrollToSubscribe} className="hidden md:block text-sm text-slate-300 hover:text-white transition-colors">Play Now</button>
            <button onClick={onRewards} className="hidden md:flex text-sm text-slate-300 hover:text-white transition-colors items-center gap-1">
              <Gift size={16} /> 
              Rewards
            </button>
            <button 
              onClick={onLogin}
              className="text-sm px-4 py-2 rounded-full border border-slate-600 hover:bg-white hover:text-slate-900 transition-all font-medium"
            >
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900 text-white">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-sm font-medium mb-6 animate-in fade-in slide-in-from-bottom-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Live in Bangladesh
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight mb-6 tracking-tight">
            The Ultimate <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Offline</span><br/> 
            Trivia Challenge
          </h1>
          
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of players competing daily. No internet? No problem. 
            Pick your favorite topic, play via SMS, and win real rewards.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={scrollToSubscribe}
              className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all transform hover:-translate-y-1 shadow-lg shadow-indigo-500/20 flex items-center gap-2"
            >
              Start Playing <ArrowRight size={20}/>
            </button>
            <p className="text-sm text-slate-500 mt-4 sm:mt-0">Only 2.00 BDT/day</p>
          </div>
        </div>
      </header>

      {/* 3. Live Ticker / Leaderboard Section */}
      <section className="py-10 bg-slate-900 border-t border-slate-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/3 text-center md:text-left">
              <h3 className="text-2xl font-bold text-white mb-2 flex items-center justify-center md:justify-start gap-2">
                <Trophy className="text-yellow-400" />
                Champions Board
              </h3>
              <p className="text-slate-400 text-sm">Yesterday's top performers across all categories.</p>
            </div>
            
            <div className="md:w-2/3 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {MOCK_LEADERBOARD.slice(0, 3).map((user, idx) => (
                  <div key={idx} className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                         <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${idx === 0 ? 'bg-yellow-500 text-slate-900' : idx === 1 ? 'bg-slate-400 text-slate-900' : 'bg-amber-700 text-white'}`}>
                          {user.rank}
                        </div>
                        <span className="font-mono text-slate-300 text-sm">{user.maskedPhone}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider">{user.category}</span>
                    </div>
                    <span className="font-bold text-emerald-400 text-sm">{user.score} pts</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Features Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Why BrainWave?</h2>
            <p className="text-lg text-slate-600">Built for everyone, accessible everywhere.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <MessageSquare className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">Zero Internet</h3>
              <p className="text-slate-600 leading-relaxed">No data plan? No problem. BrainWave operates entirely on the GSM network using standard SMS.</p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-colors">
                <Zap className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">Choose Your Topic</h3>
              <p className="text-slate-600 leading-relaxed">Love Cricket? History buff? Select the category you love and receive relevant questions.</p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 transition-colors">
                <Users className="w-7 h-7 text-emerald-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">Community Rank</h3>
              <p className="text-slate-600 leading-relaxed">Compete with thousands of players. Get your daily rank delivered to your inbox at 8 PM.</p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
                <ShieldCheck className="w-7 h-7 text-amber-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">Secure & Fair</h3>
              <p className="text-slate-600 leading-relaxed">Powered by Applink and direct carrier billing. No hidden fees, cancel anytime.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. How It Works Steps */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
               <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">Simple as 1, 2, 3</h2>
               <p className="text-lg text-slate-600 mb-8">No apps to download. No accounts to create. Just use your phone's native messaging app.</p>
               
               <div className="space-y-8">
                 <div className="flex gap-4">
                   <div className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">1</div>
                   <div>
                     <h4 className="text-xl font-bold text-slate-900 mb-2">Subscribe & Pick Topic</h4>
                     <p className="text-slate-600">Enter your number and choose from Sports, History, Science or General Knowledge.</p>
                   </div>
                 </div>
                 <div className="flex gap-4">
                   <div className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">2</div>
                   <div>
                     <h4 className="text-xl font-bold text-slate-900 mb-2">Receive Questions</h4>
                     <p className="text-slate-600">Every hour, a question pops up on your phone. <br/> <span className="font-mono text-sm bg-slate-200 px-2 py-1 rounded mt-1 inline-block">Q: Capital of BD? 1.Dhaka 2.Sylhet</span></p>
                   </div>
                 </div>
                 <div className="flex gap-4">
                   <div className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">3</div>
                   <div>
                     <h4 className="text-xl font-bold text-slate-900 mb-2">Reply & Win</h4>
                     <p className="text-slate-600">Just reply '1'. Fast answers get double points. Climb the leaderboard.</p>
                   </div>
                 </div>
               </div>
            </div>
            <div className="lg:w-1/2">
              {/* Phone Mockup */}
              <div className="relative mx-auto border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-xl">
                <div className="w-[148px] h-[18px] bg-gray-800 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute"></div>
                <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg"></div>
                <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
                <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg"></div>
                <div className="h-[64px] w-[3px] bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
                <div className="rounded-[2rem] overflow-hidden w-full h-full bg-slate-100 flex flex-col">
                  {/* Screen Content */}
                  <div className="bg-white p-4 shadow-sm z-10 flex items-center gap-2">
                     <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">B</div>
                     <div>
                       <div className="text-xs font-bold text-slate-900">BrainWave</div>
                       <div className="text-[10px] text-slate-400">21021</div>
                     </div>
                  </div>
                  <div className="flex-1 p-4 space-y-4 overflow-hidden bg-slate-50">
                    <div className="text-center text-[10px] text-slate-400 my-2">Today 9:00 AM</div>
                    <div className="bg-white p-3 rounded-tl-xl rounded-tr-xl rounded-br-xl shadow-sm text-xs text-slate-700 max-w-[85%]">
                      Q: What is the national flower of Bangladesh? <br/>
                      1. Rose<br/>
                      2. Water Lily<br/>
                      3. Tulip<br/>
                      Reply 1, 2, or 3.
                    </div>
                    <div className="bg-indigo-600 p-3 rounded-tl-xl rounded-tr-xl rounded-bl-xl shadow-sm text-xs text-white max-w-[85%] ml-auto">
                      2
                    </div>
                    <div className="bg-white p-3 rounded-tl-xl rounded-tr-xl rounded-br-xl shadow-sm text-xs text-slate-700 max-w-[85%]">
                      Correct! +10 Points. <br/>
                      Current Rank: 54 <br/>
                      Next question at 10:00 AM.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-16">What Players Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-slate-50 p-8 rounded-2xl relative">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />)}
                </div>
                <p className="text-slate-600 italic mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center font-bold text-indigo-700">{t.name[0]}</div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm">{t.name}</h5>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6">
                  <h4 className="font-bold text-slate-900 flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                    {faq.q}
                  </h4>
                  <p className="mt-3 text-slate-600 pl-8 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Subscription Form (CTA) */}
      <section id="subscribe-section" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 right-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80')] bg-cover opacity-10 mix-blend-overlay"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto bg-slate-800/50 backdrop-blur-lg border border-white/10 rounded-3xl p-8 md:p-16 text-center">
             <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Challenge Your Brain?</h2>
             <p className="text-slate-300 mb-12 text-lg">Enter your number to start your 2-day free trial. Then just 2.00 BDT/day.</p>

             <div className="max-w-md mx-auto">
               <div className="bg-slate-900/80 p-6 rounded-2xl border border-white/10 shadow-2xl">
                 {error && (
                   <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded text-sm text-red-200">
                     {error}
                   </div>
                 )}

                 {step === SubscriptionStep.INPUT_DETAILS && (
                   <form onSubmit={handleSendOtp} className="space-y-4">
                     <div className="text-left">
                       <label className="block text-xs font-medium text-slate-400 uppercase tracking-wide mb-2">Mobile Number</label>
                       <div className="relative">
                         <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                         <input 
                           type="tel" 
                           value={phone}
                           onChange={(e) => setPhone(e.target.value)}
                           placeholder="01XXXXXXXXX"
                           className="w-full bg-slate-800 border border-slate-600 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder-slate-600"
                           required
                         />
                       </div>
                     </div>
                     
                     <div className="text-left">
                       <label className="block text-xs font-medium text-slate-400 uppercase tracking-wide mb-2">Select Quiz Category</label>
                       <div className="relative">
                         <Target className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                         <select 
                           value={category}
                           onChange={(e) => setCategory(e.target.value as QuizCategory)}
                           className="w-full bg-slate-800 border border-slate-600 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all appearance-none cursor-pointer"
                         >
                            {Object.values(QuizCategory).map((cat) => (
                              <option key={cat} value={cat}>{cat}</option>
                            ))}
                         </select>
                       </div>
                     </div>

                     <button 
                       type="submit" 
                       disabled={loading}
                       className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3 rounded-lg shadow-lg transform transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                     >
                       {loading ? 'Sending OTP...' : 'Send OTP Code'}
                     </button>
                   </form>
                 )}

                 {step === SubscriptionStep.INPUT_OTP && (
                   <form onSubmit={handleVerifyOtp} className="space-y-4 animate-in fade-in slide-in-from-right-8 duration-300">
                     <div className="text-left">
                       <label className="block text-xs font-medium text-slate-400 uppercase tracking-wide mb-2">Enter OTP</label>
                       <div className="relative">
                         <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                         <input 
                           type="text" 
                           value={otp}
                           onChange={(e) => setOtp(e.target.value)}
                           placeholder="XXXXXX"
                           maxLength={6}
                           className="w-full bg-slate-800 border border-slate-600 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all tracking-widest font-mono text-lg placeholder-slate-600"
                           required
                         />
                       </div>
                       <p className="text-xs text-slate-500 mt-2">Code sent to {phone}</p>
                     </div>
                     <button 
                       type="submit" 
                       disabled={loading}
                       className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3 rounded-lg shadow-lg transform transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                     >
                       {loading ? 'Verifying...' : 'Verify & Subscribe'}
                     </button>
                   </form>
                 )}

                 {step === SubscriptionStep.SUCCESS && (
                   <div className="text-center py-8 animate-in zoom-in duration-300">
                     <div className="inline-flex p-4 rounded-full bg-emerald-500/10 mb-4">
                       <CheckCircle className="w-12 h-12 text-emerald-500" />
                     </div>
                     <h3 className="text-2xl font-bold text-white mb-2">Welcome Aboard!</h3>
                     <p className="text-slate-400">You will receive your first <strong>{category}</strong> quiz question shortly.</p>
                     <p className="mt-6 text-sm text-slate-500">Check your phone now.</p>
                   </div>
                 )}
               </div>
             </div>
             
             <p className="mt-8 text-xs text-slate-500">By subscribing, you agree to the Terms of Service. Standard SMS rates apply.</p>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-slate-950 py-12 border-t border-white/5 text-slate-400 text-sm">
         <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
               <span className="font-bold text-white text-lg">BrainWave SMS</span>
               <p className="mt-2">Copyright © 2024 BrainWave BD Ltd.</p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
              <a href="#" className="hover:text-white transition-colors">Contact Support</a>
            </div>
         </div>
      </footer>
    </div>
  );
};