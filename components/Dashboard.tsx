import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  MessageSquarePlus, 
  Settings, 
  Users, 
  TrendingUp, 
  Send, 
  LogOut,
  Activity,
  Smartphone,
  AlertCircle,
  FileSpreadsheet,
  Calendar as CalendarIcon,
  Trophy,
  Filter,
  Search,
  ChevronLeft,
  ChevronRight,
  Clock,
  Sparkles,
  X,
  Loader2,
  Bot
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend,
  BarChart, Bar, AreaChart, Area, ComposedChart
} from 'recharts';
import { GoogleGenAI, Type } from "@google/genai";
import { applinkService } from '../services/applinkService';
import { AppConfig, Question, QuizCategory, Subscriber, UserLeaderboard } from '../types';

// Mock Data for Charts
const CHART_DATA = [
  { time: '09:00', responses: 120 },
  { time: '10:00', responses: 350 },
  { time: '11:00', responses: 450 },
  { time: '12:00', responses: 300 },
  { time: '13:00', responses: 600 },
  { time: '14:00', responses: 550 },
  { time: '15:00', responses: 400 },
];

const PIE_DATA = [
  { name: 'General', value: 400 },
  { name: 'Sports', value: 300 },
  { name: 'Science', value: 300 },
  { name: 'History', value: 200 },
  { name: 'Islamic', value: 100 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const ENGAGEMENT_TRENDS = [
  { date: 'Mon', dau: 12500, duration: 4.2 },
  { date: 'Tue', dau: 13200, duration: 4.5 },
  { date: 'Wed', dau: 12800, duration: 4.3 },
  { date: 'Thu', dau: 14100, duration: 4.8 },
  { date: 'Fri', dau: 15500, duration: 5.5 },
  { date: 'Sat', dau: 16200, duration: 6.2 },
  { date: 'Sun', dau: 15800, duration: 5.9 },
];

const HOURLY_ENGAGEMENT = [
  { hour: '09:00', rate: 85 },
  { hour: '10:00', rate: 92 },
  { hour: '11:00', rate: 78 },
  { hour: '12:00', rate: 65 },
  { hour: '13:00', rate: 60 },
  { hour: '14:00', rate: 72 },
  { hour: '15:00', rate: 88 },
  { hour: '16:00', rate: 95 },
  { hour: '17:00', rate: 82 },
];

// Calendar Helper Functions
const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

interface DashboardProps {
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'quiz' | 'users' | 'ranking' | 'settings'>('overview');
  const [baseSize, setBaseSize] = useState<number>(0);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [ranking, setRanking] = useState<UserLeaderboard[]>([]);
  const [config, setConfig] = useState<AppConfig>(applinkService.getConfig());
  
  // Quiz Manager State
  const [questions, setQuestions] = useState<Question[]>([
    { id: '1', text: 'What is the capital of Bangladesh?', options: ['Dhaka', 'Chittagong', 'Sylhet'], correctOptionIndex: 0, scheduledTime: '09:00', scheduledDate: new Date().toISOString().split('T')[0], category: QuizCategory.GENERAL, status: 'SENT' },
    { id: '2', text: 'Which river is the longest in BD?', options: ['Padma', 'Meghna', 'Surma'], correctOptionIndex: 2, scheduledTime: '10:00', scheduledDate: new Date().toISOString().split('T')[0], category: QuizCategory.GENERAL, status: 'PENDING' },
  ]);
  const [newQ, setNewQ] = useState({ text: '', op1: '', op2: '', op3: '', correct: 0, time: '', date: new Date().toISOString().split('T')[0], category: QuizCategory.GENERAL });
  const [dateFilter, setDateFilter] = useState<string>(new Date().toISOString().split('T')[0]);
  const [catFilter, setCatFilter] = useState<string>('ALL');
  
  // AI Modal State
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiParams, setAiParams] = useState({
      topic: '',
      difficulty: 'Medium',
      count: 3,
      category: QuizCategory.GENERAL
  });
  const [isGenerating, setIsGenerating] = useState(false);

  // Calendar State
  const [calendarMonth, setCalendarMonth] = useState(new Date());

  // User Management State
  const [userSearch, setUserSearch] = useState('');
  
  useEffect(() => {
    const fetchData = async () => {
      const size = await applinkService.getBaseSize();
      setBaseSize(size);
      const subs = await applinkService.getSubscribers();
      setSubscribers(subs);
      const leaderboard = await applinkService.getLeaderboard();
      setRanking(leaderboard);
    };
    fetchData();
  }, []);

  const handleConfigUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    applinkService.updateConfig(config);
    alert('Configuration updated successfully!');
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const q: Question = {
      id: Math.random().toString(36).substr(2, 9),
      text: newQ.text,
      options: [newQ.op1, newQ.op2, newQ.op3],
      correctOptionIndex: newQ.correct,
      scheduledTime: newQ.time,
      scheduledDate: newQ.date,
      category: newQ.category,
      status: 'PENDING'
    };
    setQuestions([...questions, q]);
    setNewQ({ ...newQ, text: '', op1: '', op2: '', op3: '', correct: 0, time: '' });
  };

  const broadcastNow = async (q: Question) => {
    if(confirm(`Broadcast question "${q.text}" to ALL ${q.category} subscribers now?`)) {
        await applinkService.sendBroadcast(`Q: ${q.text}\n1. ${q.options[0]}\n2. ${q.options[1]}\n3. ${q.options[2]}\nReply 1, 2, or 3.`, q.category);
        setQuestions(questions.map(qs => qs.id === q.id ? { ...qs, status: 'SENT' } : qs));
        alert('Broadcast Sent via Applink!');
    }
  }

  const handleAIGeneration = async () => {
      if (!aiParams.topic) return alert("Please enter a topic");
      setIsGenerating(true);
      
      try {
          const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });
          const response = await ai.models.generateContent({
              model: "gemini-2.5-flash",
              contents: `Generate ${aiParams.count} ${aiParams.difficulty} difficulty trivia questions about "${aiParams.topic}". 
              The target audience is Bangladesh. Ensure content is culturally relevant if possible.
              Return raw JSON array.`,
              config: {
                  responseMimeType: "application/json",
                  responseSchema: {
                      type: Type.ARRAY,
                      items: {
                          type: Type.OBJECT,
                          properties: {
                              question_text: { type: Type.STRING },
                              options: { type: Type.ARRAY, items: { type: Type.STRING } },
                              correct_option_index: { type: Type.INTEGER }
                          }
                      }
                  }
              }
          });

          const rawData = JSON.parse(response.text);
          if (Array.isArray(rawData)) {
              const newQuestions: Question[] = rawData.map((item: any) => ({
                  id: Math.random().toString(36).substr(2, 9),
                  text: item.question_text,
                  options: item.options.slice(0, 3), 
                  correctOptionIndex: item.correct_option_index,
                  scheduledTime: '12:00', // Default time
                  scheduledDate: dateFilter, // Add to current selected date
                  category: aiParams.category,
                  status: 'PENDING'
              }));

              setQuestions(prev => [...prev, ...newQuestions]);
              setShowAIModal(false);
              setAiParams({...aiParams, topic: ''}); // Reset topic
              alert(`Successfully generated ${newQuestions.length} questions!`);
          }

      } catch (e) {
          console.error(e);
          alert("AI Generation failed. Please check your API Key and internet connection.");
      } finally {
          setIsGenerating(false);
      }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const lines = text.split('\n').slice(1); // Skip header
      const newQuestions: Question[] = [];
      
      lines.forEach(line => {
        if(!line.trim()) return;
        const [txt, o1, o2, o3, corr, time, cat] = line.split(',');
        newQuestions.push({
          id: Math.random().toString(36).substr(2, 9),
          text: txt,
          options: [o1, o2, o3],
          correctOptionIndex: parseInt(corr),
          scheduledTime: time,
          scheduledDate: dateFilter,
          category: cat as QuizCategory || QuizCategory.GENERAL,
          status: 'PENDING'
        });
      });
      
      setQuestions([...questions, ...newQuestions]);
      alert(`Imported ${newQuestions.length} questions successfully!`);
    };
    reader.readAsText(file);
  };

  // Custom Calendar Renderer
  const renderCalendar = () => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-8 w-8"></div>);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const currentDate = new Date(year, month, d);
      const isPast = currentDate < today;
      const isSelected = dateFilter === dateStr;
      const hasQuestions = questions.some(q => q.scheduledDate === dateStr);
      
      days.push(
        <button
          key={d}
          onClick={() => {
            if (!isPast) {
              setDateFilter(dateStr);
              setNewQ(prev => ({ ...prev, date: dateStr }));
            }
          }}
          disabled={isPast}
          className={`h-8 w-8 rounded-full text-xs font-medium flex items-center justify-center transition-all relative
            ${isPast ? 'opacity-40 blur-[0.5px] cursor-not-allowed text-slate-400' : ''}
            ${isSelected && !isPast ? 'bg-indigo-600 text-white shadow-md' : ''}
            ${!isSelected && !isPast ? 'text-slate-700 hover:bg-slate-100' : ''}
            ${hasQuestions && !isSelected && !isPast ? 'font-bold text-indigo-600' : ''}
          `}
        >
          {d}
          {hasQuestions && !isSelected && <div className={`absolute bottom-1 w-1 h-1 bg-indigo-500 rounded-full ${isPast ? 'opacity-40' : ''}`}></div>}
        </button>
      );
    }

    return (
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-slate-800 text-sm">
            {calendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h4>
          <div className="flex gap-1">
            <button 
              onClick={() => setCalendarMonth(new Date(year, month - 1, 1))}
              className="p-1 hover:bg-slate-100 rounded text-slate-500"
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              onClick={() => setCalendarMonth(new Date(year, month + 1, 1))}
              className="p-1 hover:bg-slate-100 rounded text-slate-500"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {['S','M','T','W','T','F','S'].map(d => (
            <span key={d} className="text-[10px] font-bold text-slate-400 uppercase">{d}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 place-items-center">
          {days}
        </div>
        <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
           <span className="text-slate-500">Selected: {dateFilter}</span>
           <button 
             onClick={() => {
               const today = new Date();
               setCalendarMonth(today);
               setDateFilter(today.toISOString().split('T')[0]);
             }}
             className="text-indigo-600 font-medium hover:underline"
           >
             Today
           </button>
        </div>
      </div>
    );
  };

  const filteredQuestions = questions.filter(q => 
    q.scheduledDate === dateFilter && (catFilter === 'ALL' || q.category === catFilter)
  );

  const filteredUsers = subscribers.filter(s => 
    s.phone.includes(userSearch) || s.category.toLowerCase().includes(userSearch.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 border-b border-slate-100">
          <button 
            onClick={onLogout}
            className="text-xl font-bold flex items-center gap-2 text-slate-800 hover:text-indigo-600 transition-colors"
          >
            <Activity className="text-indigo-600" />
            BrainWave CP
          </button>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'overview' ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
          >
            <LayoutDashboard size={20} />
            Overview
          </button>
          <button 
            onClick={() => setActiveTab('quiz')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'quiz' ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
          >
            <MessageSquarePlus size={20} />
            Quiz Manager
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'users' ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
          >
            <Users size={20} />
            User Management
          </button>
          <button 
            onClick={() => setActiveTab('ranking')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'ranking' ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
          >
            <Trophy size={20} />
            Rankings
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'settings' ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
          >
            <Settings size={20} />
            Settings
          </button>
        </nav>
        <div className="p-4 border-t border-slate-100">
          <button onClick={onLogout} className="flex items-center gap-2 text-slate-500 hover:text-red-500 transition-colors">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <header className="bg-white shadow-sm border-b px-8 py-5">
            <h1 className="text-2xl font-bold text-slate-800 capitalize">{activeTab === 'quiz' ? 'Quiz Operations' : activeTab}</h1>
        </header>

        <div className="p-8">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-slate-500 font-medium">Active Subscribers</h3>
                    <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><Users size={20} /></div>
                  </div>
                  <p className="text-3xl font-bold text-slate-800">{baseSize.toLocaleString()}</p>
                  <span className="text-xs text-emerald-600 font-medium flex items-center mt-2">
                    <TrendingUp size={12} className="mr-1" /> +12% from last week
                  </span>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-slate-500 font-medium">Est. Revenue (Today)</h3>
                    <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600"><span className="font-bold">৳</span></div>
                  </div>
                  <p className="text-3xl font-bold text-slate-800">৳ {(baseSize * 2).toLocaleString()}</p>
                  <span className="text-xs text-slate-400 mt-2">Based on 2.00 BDT daily charge</span>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-slate-500 font-medium">Response Rate</h3>
                    <div className="p-2 bg-purple-100 rounded-lg text-purple-600"><Smartphone size={20} /></div>
                  </div>
                  <p className="text-3xl font-bold text-slate-800">68%</p>
                  <span className="text-xs text-slate-400 mt-2">Average per question</span>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-slate-500 font-medium">Avg. Engagement</h3>
                    <div className="p-2 bg-amber-100 rounded-lg text-amber-600"><Activity size={20} /></div>
                  </div>
                  <p className="text-3xl font-bold text-slate-800">4.5m</p>
                  <span className="text-xs text-slate-400 mt-2">Time spent reading</span>
                </div>
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="text-lg font-semibold text-slate-800 mb-6">Response Volume (Today)</h3>
                  <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={CHART_DATA}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="time" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip 
                          contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                        />
                        <Line type="monotone" dataKey="responses" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4, fill: '#4f46e5', strokeWidth: 2, stroke: '#fff' }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="text-lg font-semibold text-slate-800 mb-4">User Interests</h3>
                  <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={PIE_DATA}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          fill="#8884d8"
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {PIE_DATA.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* NEW: User Engagement Section */}
              <div className="pt-8 border-t border-slate-200">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">User Engagement Analytics</h2>
                        <p className="text-slate-500 text-sm">Deep dive into user activity and behavior patterns.</p>
                    </div>
                    <div className="flex gap-2">
                        <select className="bg-white border border-slate-300 text-slate-700 text-sm rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500">
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Mixed Chart: DAU & Duration */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-semibold text-slate-800">DAU vs. Session Duration</h3>
                            <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full font-medium">Avg: 14.3k Users</span>
                        </div>
                        <p className="text-sm text-slate-500 mb-6">Correlation between active users and time spent</p>
                        <div className="h-80 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <ComposedChart data={ENGAGEMENT_TRENDS}>
                                    <defs>
                                        <linearGradient id="colorDau" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="date" axisLine={false} tickLine={false} />
                                    <YAxis yAxisId="left" axisLine={false} tickLine={false} />
                                    <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} />
                                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    <Legend />
                                    <Area yAxisId="left" type="monotone" dataKey="dau" name="Daily Active Users" stroke="#6366f1" fillOpacity={1} fill="url(#colorDau)" />
                                    <Line yAxisId="right" type="monotone" dataKey="duration" name="Avg Duration (min)" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
                                </ComposedChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Bar Chart: Hourly Response Rate */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-semibold text-slate-800">Response Rate by Hour</h3>
                             <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full font-medium">Peak: 4 PM</span>
                        </div>
                        <p className="text-sm text-slate-500 mb-6">Percentage of active users responding per hour slot</p>
                        <div className="h-80 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={HOURLY_ENGAGEMENT}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="hour" axisLine={false} tickLine={false} />
                                    <YAxis axisLine={false} tickLine={false} unit="%" />
                                    <Tooltip 
                                        cursor={{fill: '#f1f5f9'}}
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                                    />
                                    <Bar dataKey="rate" name="Response Rate (%)" fill="#10b981" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Sidebar: Calendar + Form */}
              <div className="lg:col-span-1 space-y-6">
                
                {/* 1. Calendar Widget */}
                {renderCalendar()}

                {/* 2. Create Question Form */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 sticky top-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-slate-800">Add Question</h3>
                    <div className="flex gap-2">
                         <button 
                            onClick={() => setShowAIModal(true)}
                            className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-md text-xs font-medium hover:bg-indigo-100 transition-colors flex items-center gap-1 border border-indigo-100"
                            title="Generate with AI"
                        >
                            <Sparkles size={12} /> AI
                        </button>
                        <label className="cursor-pointer bg-emerald-50 text-emerald-600 px-3 py-1 rounded-md text-xs font-medium hover:bg-emerald-100 transition-colors flex items-center gap-1 border border-emerald-100">
                        <FileSpreadsheet size={12} /> CSV
                        <input type="file" className="hidden" accept=".csv" onChange={handleFileUpload} />
                        </label>
                    </div>
                  </div>
                  
                  <form onSubmit={handleAddQuestion} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
                      <select 
                          className="w-full p-2 border border-slate-300 rounded-lg text-sm bg-slate-50"
                          value={newQ.category}
                          onChange={e => setNewQ({...newQ, category: e.target.value as QuizCategory})}
                      >
                          {Object.values(QuizCategory).map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Question Text</label>
                      <textarea 
                        required
                        className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm bg-slate-50"
                        rows={3}
                        value={newQ.text}
                        onChange={e => setNewQ({...newQ, text: e.target.value})}
                        placeholder="E.g. What is the capital of France?"
                      ></textarea>
                    </div>
                    <div className="space-y-2">
                       <label className="block text-xs font-medium text-slate-700">Options</label>
                       {[1, 2, 3].map((opt, idx) => (
                           <input 
                              key={idx}
                              type="text"
                              required
                              placeholder={`Option ${opt}`}
                              value={idx === 0 ? newQ.op1 : idx === 1 ? newQ.op2 : newQ.op3}
                              onChange={e => {
                                  if(idx===0) setNewQ({...newQ, op1: e.target.value});
                                  if(idx===1) setNewQ({...newQ, op2: e.target.value});
                                  if(idx===2) setNewQ({...newQ, op3: e.target.value});
                              }}
                              className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm bg-slate-50"
                           />
                       ))}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">Correct Ans</label>
                          <select 
                              className="w-full p-2 border border-slate-300 rounded-lg text-sm bg-slate-50"
                              value={newQ.correct}
                              onChange={e => setNewQ({...newQ, correct: parseInt(e.target.value)})}
                          >
                              <option value={0}>Option 1</option>
                              <option value={1}>Option 2</option>
                              <option value={2}>Option 3</option>
                          </select>
                      </div>
                      <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">Time</label>
                          <input 
                              type="time" 
                              required
                              className="w-full p-2 border border-slate-300 rounded-lg text-sm bg-slate-50"
                              value={newQ.time}
                              onChange={e => setNewQ({...newQ, time: e.target.value})}
                          />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Date</label>
                      <input 
                          type="date" 
                          required
                          className="w-full p-2 border border-slate-300 rounded-lg text-sm bg-slate-50"
                          value={newQ.date}
                          onChange={e => setNewQ({...newQ, date: e.target.value})}
                      />
                    </div>
                    <button type="submit" className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm">
                        Schedule Question
                    </button>
                  </form>
                </div>
              </div>

              {/* Questions List */}
              <div className="lg:col-span-2 space-y-4">
                  {/* Filter Toolbar */}
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-wrap gap-4 items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CalendarIcon size={18} className="text-indigo-600" />
                        <span className="text-sm font-bold text-slate-800">
                           Questions for {new Date(dateFilter).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Filter size={16} className="text-slate-400" />
                        <select 
                          value={catFilter}
                          onChange={e => setCatFilter(e.target.value)}
                          className="p-2 border border-slate-300 rounded-lg text-sm outline-none focus:border-indigo-500 bg-slate-50"
                        >
                          <option value="ALL">All Categories</option>
                          {Object.values(QuizCategory).map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                  </div>

                  {filteredQuestions.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-16 text-slate-400 bg-slate-50/50 rounded-xl border-2 border-dashed border-slate-200">
                          <Clock size={48} className="mb-4 text-slate-300" />
                          <p className="font-medium">No questions scheduled.</p>
                          <p className="text-sm">Select a date or category to view content.</p>
                      </div>
                  ) : (
                      filteredQuestions.map((q) => (
                        <div key={q.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all hover:shadow-md">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${q.status === 'SENT' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                        {q.status}
                                    </span>
                                    <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded border border-indigo-100 font-medium">{q.category}</span>
                                    <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                                      <Clock size={12} /> {q.scheduledTime}
                                    </span>
                                </div>
                                <h4 className="font-medium text-slate-800 text-lg mb-3">{q.text}</h4>
                                <div className="flex flex-wrap gap-2 text-sm text-slate-600">
                                    {q.options.map((opt, idx) => (
                                        <span key={idx} className={`px-3 py-1 rounded-full border ${idx === q.correctOptionIndex ? 'bg-emerald-50 border-emerald-200 text-emerald-700 font-medium' : 'bg-slate-50 border-slate-200'}`}>
                                            {idx + 1}. {opt}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            {q.status === 'PENDING' && (
                                <button 
                                  onClick={() => broadcastNow(q)}
                                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap shadow-sm"
                                >
                                    <Send size={16} /> Broadcast
                                </button>
                            )}
                        </div>
                    ))
                  )}
              </div>
            </div>
          )}

          {activeTab === 'users' && (
             <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-slate-800">User Management</h3>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                      <input 
                        type="text" 
                        placeholder="Search phone or category..." 
                        value={userSearch}
                        onChange={e => setUserSearch(e.target.value)}
                        className="pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
                      />
                    </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                      <tr>
                        <th className="px-6 py-4 font-medium">Subscriber ID</th>
                        <th className="px-6 py-4 font-medium">Mobile Number</th>
                        <th className="px-6 py-4 font-medium">Category</th>
                        <th className="px-6 py-4 font-medium">Status</th>
                        <th className="px-6 py-4 font-medium">Joined Date</th>
                        <th className="px-6 py-4 font-medium text-right">Score</th>
                        <th className="px-6 py-4 font-medium text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map((user) => (
                        <tr key={user.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4 font-mono text-slate-500">{user.id}</td>
                          <td className="px-6 py-4 font-medium text-slate-800">{user.maskedPhone}</td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
                              {user.category}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-red-100 text-red-800 border border-red-200'}`}>
                              {user.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-slate-500">{user.joinDate}</td>
                          <td className="px-6 py-4 text-right font-bold text-slate-700">{user.score}</td>
                          <td className="px-6 py-4 text-center">
                            <button className="text-red-600 hover:text-red-800 text-xs font-medium hover:underline">Unsubscribe</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filteredUsers.length === 0 && (
                    <div className="p-12 text-center text-slate-400">
                        <Search size={32} className="mx-auto mb-2 opacity-50" />
                        No users found matching your search.
                    </div>
                  )}
                </div>
             </div>
          )}

          {activeTab === 'ranking' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <div className="flex items-center gap-3 mb-6">
                     <div className="p-3 bg-yellow-100 rounded-lg text-yellow-600">
                        <Trophy size={24} />
                     </div>
                     <div>
                        <h3 className="text-lg font-bold text-slate-800">Global Leaderboard</h3>
                        <p className="text-slate-500 text-sm">Top 20 players across all categories</p>
                     </div>
                  </div>
                  
                  <div className="space-y-3">
                    {ranking.map((user, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 hover:border-slate-200 transition-all">
                         <div className="flex items-center gap-4">
                            <span className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full font-bold text-sm shadow-sm ${idx === 0 ? 'bg-gradient-to-br from-yellow-300 to-yellow-500 text-white' : idx === 1 ? 'bg-gradient-to-br from-slate-300 to-slate-400 text-white' : idx === 2 ? 'bg-gradient-to-br from-amber-600 to-amber-700 text-white' : 'bg-slate-100 text-slate-500'}`}>
                               {user.rank}
                            </span>
                            <div>
                               <p className="font-mono font-medium text-slate-800">{user.maskedPhone}</p>
                               <p className="text-xs text-slate-500">{user.category}</p>
                            </div>
                         </div>
                         <div className="text-right">
                             <span className="block font-bold text-emerald-600 text-lg">{user.score}</span>
                             <span className="text-[10px] text-slate-400 uppercase font-medium">Points</span>
                         </div>
                      </div>
                    ))}
                  </div>
               </div>

               <div className="space-y-6">
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                     <h3 className="text-lg font-semibold text-slate-800 mb-6">Ranking Controls</h3>
                     
                     <div className="space-y-6">
                        <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                           <h4 className="font-medium text-slate-700 mb-2">Broadcast Daily Winners</h4>
                           <p className="text-sm text-slate-500 mb-4">Send an SMS to all subscribers with the top 3 winners of yesterday. This will encourage competition.</p>
                           <button className="px-4 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-sm">
                              <Send size={16} /> Send Announcement
                           </button>
                        </div>

                        <div className="p-5 bg-red-50 rounded-xl border border-red-100">
                           <h4 className="font-medium text-red-800 mb-2">Reset Leaderboard</h4>
                           <p className="text-sm text-red-600/80 mb-4">Resetting will archive current scores and start a new season. This action cannot be undone.</p>
                           <button 
                             onClick={() => {
                                 if(confirm("Are you sure you want to reset the entire leaderboard? This cannot be undone.")) {
                                     alert("Leaderboard reset initiated.");
                                     setRanking([]);
                                 }
                             }}
                             className="px-4 py-2.5 bg-white border border-red-200 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50 transition-colors shadow-sm"
                           >
                              Reset Season
                           </button>
                        </div>
                     </div>
                  </div>

                  <div className="bg-indigo-50 p-8 rounded-2xl border border-indigo-100">
                      <h3 className="text-2xl font-bold mb-2 text-indigo-900">Pro Tip</h3>
                      <p className="text-indigo-700 mb-6">Engagement increases by 40% when winners are announced before 10 AM.</p>
                      <div className="flex items-center gap-2 text-sm bg-white p-3 rounded-lg border border-indigo-100 text-indigo-600">
                          <Clock size={16} />
                          <span>Next auto-broadcast: <strong>Tomorrow 09:00 AM</strong></span>
                      </div>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-2xl bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                <div className="flex items-start gap-4 mb-6 p-4 bg-blue-50 border border-blue-100 rounded-lg text-blue-800 text-sm">
                    <AlertCircle className="shrink-0 mt-0.5" size={18} />
                    <p>Updates made here will affect how the application communicates with the Applink/hSenid Mobile Gateway.</p>
                </div>

                <form onSubmit={handleConfigUpdate} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Application ID</label>
                        <input 
                            type="text" 
                            value={config.applicationId}
                            onChange={e => setConfig({...config, applicationId: e.target.value})}
                            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-shadow"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">API Password / Key</label>
                        <input 
                            type="password" 
                            value={config.password}
                            onChange={e => setConfig({...config, password: e.target.value})}
                            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-shadow"
                        />
                    </div>
                    <div className="pt-4 border-t border-slate-100">
                        <button type="submit" className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                            Save Configuration
                        </button>
                    </div>
                </form>
            </div>
          )}
        </div>
        
        {/* AI Generator Modal */}
        {showAIModal && (
            <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
                <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-indigo-50 to-purple-50">
                        <div className="flex items-center gap-2 text-indigo-700">
                            <Sparkles size={20} />
                            <h3 className="font-bold text-lg">AI Question Generator</h3>
                        </div>
                        <button onClick={() => setShowAIModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                            <X size={20} />
                        </button>
                    </div>
                    
                    <div className="p-6 space-y-4">
                        <p className="text-sm text-slate-500">Automatically generate quiz questions using Google Gemini.</p>
                        
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1 uppercase">Topic</label>
                            <input 
                                type="text"
                                placeholder="e.g. History of Cricket World Cup"
                                value={aiParams.topic}
                                onChange={e => setAiParams({...aiParams, topic: e.target.value})}
                                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1 uppercase">Difficulty</label>
                                <select 
                                    value={aiParams.difficulty}
                                    onChange={e => setAiParams({...aiParams, difficulty: e.target.value})}
                                    className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm bg-white"
                                >
                                    <option>Easy</option>
                                    <option>Medium</option>
                                    <option>Hard</option>
                                </select>
                            </div>
                             <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1 uppercase">Count</label>
                                <input 
                                    type="number"
                                    min="1"
                                    max="10"
                                    value={aiParams.count}
                                    onChange={e => setAiParams({...aiParams, count: parseInt(e.target.value)})}
                                    className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                                />
                            </div>
                        </div>

                        <div>
                             <label className="block text-xs font-bold text-slate-700 mb-1 uppercase">Assign Category</label>
                             <select 
                                value={aiParams.category}
                                onChange={e => setAiParams({...aiParams, category: e.target.value as QuizCategory})}
                                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm bg-white"
                             >
                                 {Object.values(QuizCategory).map(c => <option key={c} value={c}>{c}</option>)}
                             </select>
                        </div>
                    </div>

                    <div className="p-6 pt-2">
                        <button 
                            onClick={handleAIGeneration}
                            disabled={isGenerating || !aiParams.topic}
                            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {isGenerating ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" /> Generating...
                                </>
                            ) : (
                                <>
                                    <Bot size={18} /> Generate Questions
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        )}
      </main>
    </div>
  );
};