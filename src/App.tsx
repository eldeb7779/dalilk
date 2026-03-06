import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Info, User, Home, Heart, Tag, Star, MessageSquare, 
  Users, ChevronRight, MapPin, Phone, Image as ImageIcon, ArrowRight, X, Check,
  Settings, Moon, Sun, Languages, Palette, Edit2, Save, Camera, Plus, Trash2,
  Facebook, Instagram, Music, AlertTriangle, Loader2, RefreshCw, Clock, Copy,
  Eye, EyeOff
} from 'lucide-react';
import { categories, providers, offers } from './data';
import { GoogleGenAI } from '@google/genai';

const checkImageSafety = async (base64Data: string, mimeType: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data.split(',')[1],
              mimeType: mimeType,
            },
          },
          {
            text: "Analyze this image for nudity, partial nudity, or sexually explicit content. Reply with exactly 'UNSAFE' if it contains any of these, or 'SAFE' if it is completely safe for a general audience.",
          },
        ],
      },
    });
    const text = response.text?.trim().toUpperCase();
    return text === 'SAFE';
  } catch (error) {
    console.error("Error checking image safety:", error);
    return true; // Fallback to safe if API fails
  }
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentView, setCurrentView] = useState('home'); // home, profile, providerDetails, settings
  const [selectedProvider, setSelectedProvider] = useState<any>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [fontSize, setFontSize] = useState('medium'); // small, medium, large

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (fontSize === 'small') {
      root.style.fontSize = '14px';
    } else if (fontSize === 'large') {
      root.style.fontSize = '18px';
    } else {
      root.style.fontSize = '16px';
    }
  }, [fontSize]);

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <div className={`w-full min-h-screen flex justify-center transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className={`w-full max-w-md md:max-w-3xl lg:max-w-5xl xl:max-w-6xl min-h-screen relative shadow-2xl overflow-hidden flex flex-col transition-colors duration-300 ${isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex-1 overflow-y-auto pb-20 hide-scrollbar"
            >
              <HomeScreen 
                isDarkMode={isDarkMode}
                onSelectProvider={(p: any) => {
                  setSelectedProvider(p);
                  setCurrentView('providerDetails');
                }} 
                onLoginClick={() => setCurrentView('login')}
                onSettingsClick={() => setCurrentView('settings')}
              />
            </motion.div>
          )}
          {currentView === 'settings' && (
            <motion.div 
              key="settings"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="flex-1 overflow-y-auto bg-inherit z-50 absolute inset-0"
            >
              <SettingsScreen 
                isDarkMode={isDarkMode} 
                setIsDarkMode={setIsDarkMode} 
                onBack={() => setCurrentView('home')} 
                fontSize={fontSize}
                setFontSize={setFontSize}
              />
            </motion.div>
          )}
          {currentView === 'login' && (
            <motion.div 
              key="login"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="flex-1 overflow-y-auto bg-inherit z-50 absolute inset-0"
            >
              <LoginScreen onBack={() => setCurrentView('home')} isDarkMode={isDarkMode} />
            </motion.div>
          )}
          {currentView === 'providerDetails' && selectedProvider && (
            <motion.div 
              key="providerDetails"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="flex-1 overflow-y-auto pb-20 hide-scrollbar bg-inherit"
            >
              <ProviderProfile 
                provider={selectedProvider} 
                onBack={() => setCurrentView('home')} 
                isDarkMode={isDarkMode}
                onSelectProvider={(p: any) => {
                  setSelectedProvider(p);
                  // Scroll to top when selecting a new provider
                  const container = document.querySelector('.overflow-y-auto');
                  if (container) container.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </motion.div>
          )}
          {currentView === 'profile' && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="flex-1 overflow-y-auto pb-20 hide-scrollbar bg-inherit"
            >
              <UserProfile 
                isDarkMode={isDarkMode} 
                onSelectProvider={(p: any) => {
                  setSelectedProvider(p);
                  setCurrentView('providerDetails');
                }}
              />
            </motion.div>
          )}
          {currentView === 'offers' && (
            <motion.div 
              key="offers"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="flex-1 overflow-y-auto pb-20 hide-scrollbar bg-inherit"
            >
              <OffersScreen 
                isDarkMode={isDarkMode}
                onSelectProvider={(p: any) => {
                  setSelectedProvider(p);
                  setCurrentView('providerDetails');
                }} 
              />
            </motion.div>
          )}

        </AnimatePresence>

        {/* Bottom Navigation */}
        {currentView !== 'login' && (
          <BottomNav currentView={currentView} setCurrentView={setCurrentView} isDarkMode={isDarkMode} />
        )}
      </div>
    </div>
  );
}

function SettingsScreen({ isDarkMode, setIsDarkMode, onBack, fontSize, setFontSize }: { isDarkMode: boolean, setIsDarkMode: (v: boolean) => void, onBack: () => void, fontSize: string, setFontSize: (v: string) => void }) {
  return (
    <div className={`flex flex-col min-h-full ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <header className={`px-4 py-4 flex items-center gap-4 sticky top-0 z-10 shadow-sm ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <motion.button 
          whileTap={{ scale: 0.9 }} 
          onClick={onBack}
          className={`p-2 rounded-full ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
        >
          <ArrowRight size={24} />
        </motion.button>
        <h1 className="text-xl font-bold">الإعدادات</h1>
      </header>

      <div className="p-4 flex flex-col gap-6 max-w-3xl mx-auto w-full">
        {/* Appearance Section */}
        <section>
          <div className="flex items-center gap-2 mb-4 px-2">
            <Palette size={20} className="text-blue-500" />
            <h2 className="font-bold text-lg">المظهر</h2>
          </div>
          <div className={`rounded-2xl overflow-hidden border ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
            <button 
              onClick={() => setIsDarkMode(false)}
              className={`w-full flex items-center justify-between p-4 transition-colors ${!isDarkMode ? 'bg-blue-50/50' : ''}`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${!isDarkMode ? 'bg-blue-100 text-blue-600' : 'bg-gray-700 text-gray-400'}`}>
                  <Sun size={20} />
                </div>
                <span className="font-medium">الوضع الفاتح</span>
              </div>
              {!isDarkMode && <Check size={20} className="text-blue-600" />}
            </button>
            <div className={`h-px w-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}></div>
            <button 
              onClick={() => setIsDarkMode(true)}
              className={`w-full flex items-center justify-between p-4 transition-colors ${isDarkMode ? 'bg-blue-900/20' : ''}`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                  <Moon size={20} />
                </div>
                <span className="font-medium">الوضع الداكن</span>
              </div>
              {isDarkMode && <Check size={20} className="text-blue-600" />}
            </button>
          </div>
        </section>

        {/* Font Size Section */}
        <section>
          <div className="flex items-center gap-2 mb-4 px-2">
            <Settings size={20} className="text-purple-500" />
            <h2 className="font-bold text-lg">حجم الخط</h2>
          </div>
          <div className={`rounded-2xl overflow-hidden border ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
            <button 
              onClick={() => setFontSize('small')}
              className={`w-full flex items-center justify-between p-4 transition-colors ${fontSize === 'small' ? (isDarkMode ? 'bg-blue-900/20' : 'bg-blue-50/50') : ''}`}
            >
              <div className="flex items-center gap-3">
                <span className="font-medium text-sm">صغير</span>
              </div>
              {fontSize === 'small' && <Check size={20} className="text-blue-600" />}
            </button>
            <div className={`h-px w-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}></div>
            <button 
              onClick={() => setFontSize('medium')}
              className={`w-full flex items-center justify-between p-4 transition-colors ${fontSize === 'medium' ? (isDarkMode ? 'bg-blue-900/20' : 'bg-blue-50/50') : ''}`}
            >
              <div className="flex items-center gap-3">
                <span className="font-medium text-base">متوسط</span>
              </div>
              {fontSize === 'medium' && <Check size={20} className="text-blue-600" />}
            </button>
            <div className={`h-px w-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}></div>
            <button 
              onClick={() => setFontSize('large')}
              className={`w-full flex items-center justify-between p-4 transition-colors ${fontSize === 'large' ? (isDarkMode ? 'bg-blue-900/20' : 'bg-blue-50/50') : ''}`}
            >
              <div className="flex items-center gap-3">
                <span className="font-medium text-lg">كبير</span>
              </div>
              {fontSize === 'large' && <Check size={20} className="text-blue-600" />}
            </button>
          </div>
        </section>

        {/* Language Section */}
        <section>
          <div className="flex items-center gap-2 mb-4 px-2">
            <Languages size={20} className="text-emerald-500" />
            <h2 className="font-bold text-lg">اللغة</h2>
          </div>
          <div className={`rounded-2xl overflow-hidden border ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
            <div className="w-full flex items-center justify-between p-4 bg-blue-50/50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600">
                  <span className="font-bold">ع</span>
                </div>
                <span className="font-medium">العربية</span>
              </div>
              <Check size={20} className="text-emerald-600" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function SplashScreen() {
  return (
    <motion.div 
      className="fixed inset-0 bg-blue-600 flex flex-col items-center justify-center z-50"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
        className="bg-white p-6 rounded-3xl shadow-lg mb-6"
      >
        <Search size={64} className="text-blue-600" />
      </motion.div>
      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-4xl font-bold text-white mb-2"
      >
        دليلك
      </motion.h1>
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-blue-100 text-lg"
      >
        للوصول لجميع الخدمات والأنشطة
      </motion.p>
      
      {/* Admin customizable ad space indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 text-blue-200/50 text-sm"
      >
        مساحة إعلانية قابلة للتخصيص
      </motion.div>
    </motion.div>
  );
}

const REGIONS = [
  'صهرجت',
  'المعصرة',
  'كفر النصر',
  'ميت ناجي',
  'كفر النعيم',
  'عزبة شاهين',
  'ميت غمر',
  'ميت العز',
  'كفر ميت العز'
];

const BANNERS = Array.from({ length: 10 }).map((_, i) => ({
  id: i + 1,
  image: `https://picsum.photos/seed/banner${i + 1}/800/400`,
  title: `إعلان ${i + 1}`
}));

function HomeScreen({ onSelectProvider, onLoginClick, onSettingsClick, isDarkMode }: { 
  onSelectProvider: (p: any) => void, 
  onLoginClick: () => void,
  onSettingsClick: () => void,
  isDarkMode: boolean
}) {
  const [activeTab, setActiveTab] = useState('categories'); // 'categories' or 'services'
  const [selectedRegions, setSelectedRegions] = useState<string[]>(['المعصرة']);
  const [isRegionModalOpen, setIsRegionModalOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [recentCategories, setRecentCategories] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('recentCategories');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (carouselRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        // In RTL, scrollLeft is negative or 0 depending on the browser, but usually we scroll by subtracting
        // Let's scroll by the width of one banner + gap (approx 316px)
        const scrollAmount = 316; 
        
        // Check if we reached the end (leftmost in RTL)
        if (Math.abs(scrollLeft) + clientWidth >= scrollWidth - 10) {
          carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          carouselRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        }
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const toggleRegion = (region: string) => {
    if (selectedRegions.includes(region)) {
      setSelectedRegions(selectedRegions.filter(r => r !== region));
    } else if (selectedRegions.length < 4) {
      setSelectedRegions([...selectedRegions, region]);
    }
  };

  const filteredProviders = providers.filter(provider => {
    const matchesSearch = 
      provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = !selectedCategory || provider.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleCategoryClick = (category: any) => {
    setSelectedCategory(category.name);
    setActiveTab('services');
    setRecentCategories(prev => {
      const newRecent = [category.id, ...prev.filter((id: number) => id !== category.id)];
      localStorage.setItem('recentCategories', JSON.stringify(newRecent));
      return newRecent;
    });
  };

  const sortedCategories = [...categories].sort((a, b) => {
    const indexA = recentCategories.indexOf(a.id);
    const indexB = recentCategories.indexOf(b.id);
    if (indexA !== -1 && indexB !== -1) return indexA - indexB;
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    return a.id - b.id;
  });

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (e.target.value && activeTab !== 'services') {
      setActiveTab('services');
    }
  };

  return (
    <div className={`flex flex-col min-h-full transition-colors duration-300 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Header */}
      <header className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} px-4 py-3 flex items-center justify-between sticky top-0 z-10 shadow-sm border-b`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-600/20 shrink-0">
            <Search size={20} className="text-white" />
          </div>
          <div>
            <h1 className={`text-xl font-bold leading-tight flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              دليلك
              <motion.button 
                whileTap={{ scale: 0.9 }} 
                onClick={() => setIsAboutModalOpen(true)}
                className="text-gray-400 hover:text-blue-600"
              >
                <Info size={16} />
              </motion.button>
            </h1>
            <div 
              className="flex items-center gap-2 mt-1 cursor-pointer"
              onClick={() => setIsRegionModalOpen(true)}
            >
              <div className="text-xl text-blue-600 font-black flex items-center gap-1.5 truncate max-w-[220px]">
                <MapPin size={18} className="shrink-0" />
                <span className="truncate">
                  {selectedRegions.length > 0 
                    ? selectedRegions.join('، ') 
                    : 'اختر منطقتك'}
                </span>
              </div>
              <span className={`text-xs font-bold whitespace-nowrap opacity-60 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                - كلها في جيبك
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 self-center">
          <motion.button 
            whileTap={{ scale: 0.9 }} 
            onClick={onSettingsClick}
            className={`p-2 rounded-full transition-colors shrink-0 ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            <Settings size={20} />
          </motion.button>
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={onLoginClick}
            className={`flex items-center gap-2 px-3 py-2 rounded-full transition-colors shrink-0 ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-200' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}
          >
            <span className="text-sm font-medium">دخول</span>
            <User size={18} />
          </motion.button>
        </div>
      </header>

      {/* Region Selection Modal */}
      <AnimatePresence>
        {isRegionModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm"
            onClick={() => setIsRegionModalOpen(false)}
          >
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl max-h-[80vh] flex flex-col`}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>اختر مناطقك</h2>
                  <p className={`text-sm mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>يمكنك اختيار حتى 4 مناطق كحد أقصى</p>
                </div>
                <button 
                  onClick={() => setIsRegionModalOpen(false)}
                  className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto hide-scrollbar flex flex-col gap-2 mb-6">
                {REGIONS.map(region => {
                  const isSelected = selectedRegions.includes(region);
                  const isDisabled = !isSelected && selectedRegions.length >= 4;
                  
                  return (
                    <button
                      key={region}
                      onClick={() => toggleRegion(region)}
                      disabled={isDisabled}
                      className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                        isSelected 
                          ? 'border-blue-500 bg-blue-50/10 text-blue-500' 
                          : isDisabled 
                            ? (isDarkMode ? 'border-gray-700 bg-gray-700/50 text-gray-600 cursor-not-allowed' : 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed')
                            : (isDarkMode ? 'border-gray-700 hover:border-blue-500/50 hover:bg-blue-500/5 text-gray-300' : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 text-gray-700')
                      }`}
                    >
                      <span className="font-medium">{region}</span>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        isSelected ? 'bg-blue-500 text-white' : (isDarkMode ? 'bg-gray-700 text-transparent' : 'bg-gray-200 text-transparent')
                      }`}>
                        <Check size={14} />
                      </div>
                    </button>
                  );
                })}
              </div>
              
              <button 
                onClick={() => setIsRegionModalOpen(false)}
                className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-900/20 hover:bg-blue-700 transition-colors"
              >
                تأكيد الاختيار
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* About App Modal */}
      <AnimatePresence>
        {isAboutModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={() => setIsAboutModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} w-full max-w-md rounded-3xl p-6 shadow-2xl flex flex-col`}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>عن التطبيق</h2>
                <button 
                  onClick={() => setIsAboutModalOpen(false)}
                  className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="flex flex-col items-center mb-6">
                <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-blue-600/30">
                  <Search size={40} className="text-white" />
                </div>
                <h3 className={`text-2xl font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>تطبيق دليلك</h3>
                <p className={`text-center text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  دليلك هو تطبيقك الشامل للوصول إلى جميع الخدمات والأنشطة التجارية في منطقتك بكل سهولة وسرعة. هدفنا هو توفير الوقت والجهد في البحث عن أفضل مقدمي الخدمات.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className={`font-semibold text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>تابعنا على منصات التواصل:</h4>
                <div className="grid grid-cols-3 gap-3">
                  <a href="#" className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-blue-400' : 'bg-blue-50 hover:bg-blue-100 text-blue-600'}`}>
                    <Facebook size={24} />
                    <span className="text-xs font-medium">فيسبوك</span>
                  </a>
                  <a href="#" className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-pink-400' : 'bg-pink-50 hover:bg-pink-100 text-pink-600'}`}>
                    <Instagram size={24} />
                    <span className="text-xs font-medium">إنستجرام</span>
                  </a>
                  <a href="#" className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-100 hover:bg-gray-200 text-gray-900'}`}>
                    <Music size={24} />
                    <span className="text-xs font-medium">تيك توك</span>
                  </a>
                </div>
              </div>
              
              <div className={`mt-8 text-center text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                الإصدار 1.0.0 &copy; 2024 دليلك
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Banners */}
      <div className="p-4 pb-2">
        <div 
          ref={carouselRef}
          className="flex overflow-x-auto hide-scrollbar gap-4 snap-x snap-mandatory pb-2 scroll-smooth"
        >
          {BANNERS.map((banner, i) => (
            <motion.div 
              key={banner.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="min-w-[85%] sm:min-w-[300px] h-40 rounded-2xl shadow-sm overflow-hidden relative flex-shrink-0 snap-center"
            >
              <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-3 right-4 left-4">
                <h3 className="text-white font-bold truncate">{banner.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="px-4 mb-6">
        <div className="relative">
          <input 
            type="text" 
            placeholder="ابحث عن النشاط..." 
            value={searchQuery}
            onChange={handleSearchChange}
            className={`w-full border-none rounded-2xl py-4 pr-12 pl-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all ${isDarkMode ? 'bg-gray-700 text-white placeholder-gray-400' : 'bg-gray-100 text-gray-900 placeholder-gray-400'}`}
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 mb-4 flex gap-2">
        <TabButton 
          active={activeTab === 'services'} 
          onClick={() => setActiveTab('services')}
          label={selectedCategory ? `نتائج: ${selectedCategory}` : "الأنشطة والخدمات"}
          isDarkMode={isDarkMode}
        />
        <TabButton 
          active={activeTab === 'categories'} 
          onClick={() => {
            setActiveTab('categories');
            setSelectedCategory(null);
          }}
          label="تصفح الأقسام"
          isDarkMode={isDarkMode}
        />
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pb-6">
        <AnimatePresence mode="wait">
          {activeTab === 'categories' ? (
            <motion.div 
              key="categories"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4"
            >
              {sortedCategories.map((cat, i) => (
                <motion.div 
                  key={cat.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.02 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCategoryClick(cat)}
                  className="flex flex-col items-center gap-2 cursor-pointer group"
                >
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-all relative overflow-hidden ${cat.color}`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-50"></div>
                    <cat.icon size={28} strokeWidth={1.5} className="relative z-10 drop-shadow-sm" />
                  </div>
                  <span className={`text-xs text-center font-medium leading-tight h-8 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{cat.name}</span>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="services"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {filteredProviders.length > 0 ? (
                filteredProviders.map((provider, i) => (
                  <ProviderCard 
                    key={provider.id} 
                    provider={provider} 
                    onClick={() => onSelectProvider(provider)}
                    index={i}
                    isDarkMode={isDarkMode}
                  />
                ))
              ) : (
                <div className={`py-20 flex flex-col items-center justify-center text-center ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                  <Search size={48} className="mb-4 opacity-20" />
                  <p className="text-lg font-medium">لا توجد نتائج تطابق بحثك</p>
                  <button 
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory(null);
                    }}
                    className="mt-4 text-blue-500 font-bold"
                  >
                    عرض الكل
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, label, isDarkMode }: { active: boolean; onClick: () => void; label: string; isDarkMode: boolean }) {
  return (
    <button 
      onClick={onClick}
      className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all relative overflow-hidden ${
        active 
          ? (isDarkMode ? 'text-blue-400 bg-blue-900/20' : 'text-blue-700 bg-blue-50') 
          : (isDarkMode ? 'text-gray-400 bg-gray-700 hover:bg-gray-600' : 'text-gray-500 bg-gray-100 hover:bg-gray-200')
      }`}
    >
      {label}
      {active && (
        <motion.div 
          layoutId="activeTab"
          className="absolute bottom-0 left-0 right-0 h-1 bg-blue-500"
        />
      )}
    </button>
  );
}

function ProviderCard({ provider, onClick, index, isDarkMode }: { provider: any; onClick: () => void; index: number; isDarkMode: boolean; key?: any }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    const info = `الاسم: ${provider.name}\nالخدمة: ${provider.service}\nرقم الموبايل: ${provider.phone || 'غير متوفر'}\nالعنوان: ${provider.address || 'غير متوفر'}\nمواعيد العمل: ${provider.workingHours || 'غير متوفر'}`;
    navigator.clipboard.writeText(info);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`${isDarkMode ? 'bg-gray-800 border-gray-700 hover:bg-gray-750' : 'bg-white border-gray-100 hover:shadow-md'} rounded-2xl p-4 shadow-sm border flex flex-col gap-4 cursor-pointer transition-all`}
    >
      <div className="flex gap-4">
        <div className="relative">
          <img src={provider.image} alt={provider.name} className="w-20 h-20 rounded-xl object-cover" />
          {provider.isFavorite && (
            <div className={`absolute -top-2 -right-2 p-1 rounded-full shadow-sm ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <Heart size={16} className="text-red-500 fill-red-500" />
            </div>
          )}
        </div>
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <h3 className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{provider.name}</h3>
              <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${isDarkMode ? 'bg-amber-900/30' : 'bg-amber-50'}`}>
                <Star size={14} className="text-amber-500 fill-amber-500" />
                <span className={`text-xs font-bold ${isDarkMode ? 'text-amber-400' : 'text-amber-700'}`}>{provider.rating}</span>
              </div>
            </div>
            <p className="text-sm text-blue-500 font-medium">{provider.service}</p>
          </div>
          
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1 text-gray-400">
              <MessageSquare size={14} />
              <span className="text-xs">{provider.reviewsCount} تعليق</span>
            </div>
            <div className="flex items-center gap-1 text-gray-400">
              <Users size={14} />
              <span className="text-xs">{provider.usersCount} مستخدم</span>
            </div>
          </div>
        </div>
      </div>

      <div className={`p-3 rounded-xl flex flex-col gap-2 relative ${isDarkMode ? 'bg-gray-900/50' : 'bg-gray-50'}`}>
        <button 
          onClick={handleCopy}
          className={`absolute top-3 left-3 p-1.5 rounded-lg transition-colors ${copied ? 'bg-green-100 text-green-600' : (isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-white text-gray-500 hover:bg-gray-100 shadow-sm')}`}
          title="نسخ البيانات"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
        <div className="flex items-center gap-2 text-sm">
          <Phone size={14} className="text-blue-500" />
          <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'} dir="ltr">{provider.phone || '01012345678'}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <MapPin size={14} className="text-blue-500" />
          <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>{provider.address || 'شارع الجمهورية، المنصورة'}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Clock size={14} className="text-blue-500" />
          <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>{provider.workingHours || '9 ص - 10 م'}</span>
        </div>
      </div>
    </motion.div>
  );
}

function ProviderProfile({ provider, onBack, isDarkMode, onSelectProvider }: { provider: any; onBack: () => void; isDarkMode: boolean; onSelectProvider: (p: any) => void }) {
  const nearbyProviders = providers.filter(p => p.category === provider.category && p.id !== provider.id);
  const [selectedImage, setSelectedImage] = useState<{image: string, description?: string} | null>(null);

  return (
    <div className={`min-h-full pb-6 transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors z-10"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </button>
            <motion.img 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selectedImage.image} 
              alt="Gallery Fullscreen" 
              className="max-w-full max-h-[70vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            {selectedImage.description && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 text-white text-center max-w-md px-4"
                onClick={(e) => e.stopPropagation()}
              >
                <p className="text-lg leading-relaxed">{selectedImage.description}</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Image & Nav */}
      <div className="relative h-64 bg-gray-200">
        <img src={provider.image} alt={provider.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/30 transition-colors"
          >
            <ArrowRight size={24} />
          </motion.button>
          <motion.button 
            whileTap={{ scale: 0.9 }}
            className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/30 transition-colors"
          >
            <Heart size={24} className={provider.isFavorite ? "fill-red-500 text-red-500" : ""} />
          </motion.button>
        </div>

        <div className="absolute bottom-4 right-4 left-4 text-white">
          <div className="flex justify-between items-end">
            <div>
              <span className="inline-block px-3 py-1 bg-blue-500 rounded-full text-xs font-medium mb-2">
                {provider.category}
              </span>
              <h1 className="text-3xl font-bold mb-1">{provider.name}</h1>
              <p className="text-gray-200">{provider.service}</p>
            </div>
            <div className="flex flex-col items-center bg-black/40 backdrop-blur-md rounded-xl p-2">
              <div className="flex items-center gap-1 text-amber-400">
                <Star size={18} className="fill-amber-400" />
                <span className="font-bold text-lg">{provider.rating}</span>
              </div>
              <span className="text-xs text-gray-300">{provider.reviewsCount} تقييم</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content wrapper for desktop */}
      <div className="max-w-3xl mx-auto w-full">
        {/* Actions */}
        <div className={`flex gap-3 px-4 py-6 shadow-sm mb-2 rounded-b-3xl transition-colors ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open(`tel:${provider.phone || '01012345678'}`)}
            className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md shadow-blue-900/20"
          >
            <Phone size={20} />
            اتصال
          </motion.button>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            className={`flex-1 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors ${isDarkMode ? 'bg-gray-700 text-blue-400' : 'bg-blue-50 text-blue-700'}`}
          >
            <MessageSquare size={20} />
            مراسلة
          </motion.button>
        </div>

      {/* Contact Info Section */}
      <div className="px-4 py-4">
        <h3 className={`font-bold mb-3 text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>معلومات التواصل</h3>
        <div className={`p-4 rounded-2xl shadow-sm border transition-colors flex flex-col gap-4 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
          <div className="flex items-center gap-3 text-gray-400">
            <div className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'bg-blue-900/20 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
              <Phone size={18} />
            </div>
            <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`} dir="ltr">{provider.phone || '01012345678'}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-400">
            <div className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'bg-blue-900/20 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
              <MapPin size={18} />
            </div>
            <span className={`text-base font-bold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>{provider.address || 'شارع الجمهورية، المنصورة'}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-400">
            <div className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'bg-blue-900/20 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
              <Clock size={18} />
            </div>
            <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>{provider.workingHours || '9 ص - 10 م'}</span>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="px-4 py-4">
        <h3 className={`font-bold mb-3 text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>عن الخدمة</h3>
        <div className={`p-4 rounded-2xl shadow-sm border transition-colors ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
          <p className={`leading-relaxed text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            {provider.description}
          </p>
          <div className={`mt-4 pt-4 border-t flex items-center justify-between text-sm ${isDarkMode ? 'border-gray-700' : 'border-gray-100'}`}>
            <div className="flex items-center gap-2 text-gray-400">
              <Users size={18} className="text-blue-500" />
              <span>استخدم الخدمة: <strong className={isDarkMode ? 'text-white' : 'text-gray-900'}>{provider.usersCount} شخص</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div className="px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>معرض الصور</h3>
          <button className="text-blue-500 text-sm font-medium flex items-center gap-1">
            عرض الكل <ChevronRight size={16} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
          {provider.gallery.map((item: any, i: number) => {
            const imgSrc = typeof item === 'string' ? item : item.image;
            const imgDesc = typeof item === 'string' ? '' : item.description;
            return (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setSelectedImage({ image: imgSrc, description: imgDesc })}
                className="min-w-[160px] h-32 rounded-2xl overflow-hidden shadow-sm flex-shrink-0 relative group cursor-pointer"
              >
                <img src={imgSrc} alt={`Gallery ${i}`} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 transition-opacity flex flex-col justify-end p-3">
                  {imgDesc && (
                    <p className="text-white text-xs font-medium line-clamp-2">{imgDesc}</p>
                  )}
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ImageIcon className="text-white" size={24} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Nearby Providers Section */}
      {nearbyProviders.length > 0 && (
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>مقدمو خدمة مشابهون</h3>
            <span className="text-xs text-blue-500 font-bold">{nearbyProviders.length} متاحون</span>
          </div>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4">
            {nearbyProviders.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelectProvider(p)}
                className={`min-w-[240px] rounded-2xl border p-3 shadow-sm cursor-pointer transition-all ${isDarkMode ? 'bg-gray-800 border-gray-700 hover:bg-gray-750' : 'bg-white border-gray-100 hover:shadow-md'}`}
              >
                <div className="flex gap-3">
                  <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-bold text-sm truncate ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{p.name}</h4>
                    <p className="text-xs text-blue-500 font-medium truncate mb-1">{p.service}</p>
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star size={12} className="fill-amber-500" />
                      <span className="text-xs font-bold">{p.rating}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Call to Action Hint */}
      <div className="px-4 py-4">
        <div className={`p-4 border rounded-xl flex items-start gap-3 transition-colors ${isDarkMode ? 'bg-blue-900/10 border-blue-900/30' : 'bg-blue-50 border-blue-100'}`}>
          <Info className="text-blue-500 flex-shrink-0 mt-0.5" size={20} />
          <p className={`text-xs leading-relaxed font-medium ${isDarkMode ? 'text-blue-300' : 'text-blue-800'}`}>
            سارع بالانضمام إلى تطبيق دليلك مجاناً! اعرض خدماتك، تواصل مع عملائك بسهولة، وضاعف أرباحك الآن.
          </p>
        </div>
      </div>
      
      </div> {/* End of max-w-3xl wrapper */}
    </div>
  );
}

function BottomNav({ currentView, setCurrentView, isDarkMode }: { currentView: string; setCurrentView: (v: string) => void, isDarkMode: boolean }) {
  const navItems = [
    { id: 'home', icon: Home, label: 'الرئيسية' },
    { id: 'offers', icon: Tag, label: 'تفضيلات والعروض' },
    { id: 'profile', icon: User, label: 'الملف الشخصي' },
  ];

  return (
    <div className={`fixed bottom-0 left-0 right-0 border-t px-8 py-3 pb-safe flex justify-around items-center z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] rounded-t-3xl max-w-md md:max-w-3xl lg:max-w-5xl xl:max-w-6xl mx-auto transition-colors duration-300 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
      {navItems.map((item) => {
        const isActive = currentView === item.id || (currentView === 'providerDetails' && item.id === 'home');
        return (
          <motion.button
            key={item.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentView(item.id)}
            className="flex flex-col items-center justify-center gap-1 relative w-24 py-2"
          >
            <motion.div
              animate={{ 
                color: isActive ? '#3B82F6' : (isDarkMode ? '#9CA3AF' : '#9CA3AF')
              }}
              className="relative z-10 flex flex-col items-center gap-1.5"
            >
              <item.icon 
                size={22} 
                strokeWidth={isActive ? 2.5 : 2} 
                fill={isActive ? 'currentColor' : 'none'} 
                className={isActive ? 'drop-shadow-sm' : ''}
              />
              <motion.span 
                animate={{ 
                  opacity: isActive ? 1 : 0.7,
                  fontWeight: isActive ? 700 : 500
                }}
                className="text-[10px] whitespace-nowrap"
              >
                {item.label}
              </motion.span>
            </motion.div>

            {isActive && (
              <motion.div 
                layoutId="navIndicator"
                className={`absolute inset-0 rounded-2xl -z-0 ${isDarkMode ? 'bg-blue-900/30' : 'bg-blue-100'}`}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}

function UserProfile({ isDarkMode, onSelectProvider }: { isDarkMode: boolean; onSelectProvider: (p: any) => void }) {
  const [isProfileImageOpen, setIsProfileImageOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const favoriteProviders = providers.filter(p => p.isFavorite);

  const [isCheckingImage, setIsCheckingImage] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);
  const [replaceId, setReplaceId] = useState<number | null>(null);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<{image: string, description?: string} | null>(null);
  const [hidePersonalInfo, setHidePersonalInfo] = useState(false);

  const [currentUser, setCurrentUser] = useState({
    name: 'محمود أحمد',
    service: 'فني صيانة أجهزة منزلية',
    address: 'شارع الجمهورية، المنصورة',
    phone: '01012345678',
    workingHours: '9 ص - 10 م',
    rating: 4.7,
    reviewsCount: 85,
    coverImage: 'https://picsum.photos/seed/cover/800/400',
    profileImage: 'https://picsum.photos/seed/user/200/200',
    reviews: [
      { id: 1, user: 'أحمد علي', text: 'خدمة ممتازة وسريعة جداً، أنصح بالتعامل معه.', rating: 5, date: 'منذ يومين' },
      { id: 2, user: 'سارة محمد', text: 'شخص محترم وشغله نظيف وأسعاره مناسبة.', rating: 4, date: 'منذ أسبوع' },
    ],
    gallery: [
      { id: 1, image: 'https://picsum.photos/seed/work1/400/300', description: 'صيانة تكييف سبليت وتغيير فريون' },
      { id: 2, image: 'https://picsum.photos/seed/work2/400/300', description: 'إصلاح غسالة أوتوماتيك وتغيير الموتور' },
      { id: 3, image: 'https://picsum.photos/seed/work3/400/300', description: 'تركيب وصيانة سخان غاز' },
    ]
  });

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, you'd send this to an API
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, isReplace: boolean = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsCheckingImage(true);
    setWarningMessage('');

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      const mimeType = file.type;

      const isSafe = await checkImageSafety(base64String, mimeType);
      
      setIsCheckingImage(false);

      if (!isSafe) {
        setWarningMessage('عذراً، تم اكتشاف محتوى غير لائق في الصورة. يرجى اختيار صورة أخرى.');
        return;
      }

      if (isReplace && replaceId !== null) {
        setCurrentUser({
          ...currentUser,
          gallery: currentUser.gallery.map(item => 
            item.id === replaceId ? { ...item, image: base64String } : item
          )
        });
        setReplaceId(null);
      } else {
        const newImage = {
          id: Date.now(),
          image: base64String,
          description: 'وصف العمل الجديد...'
        };
        setCurrentUser({
          ...currentUser,
          gallery: [newImage, ...currentUser.gallery]
        });
      }
    };
    reader.readAsDataURL(file);
    
    if (e.target) {
      e.target.value = '';
    }
  };

  const removeGalleryImage = (id: number) => {
    setCurrentUser({
      ...currentUser,
      gallery: currentUser.gallery.filter(item => item.id !== id)
    });
  };

  return (
    <div className={`min-h-full pb-6 transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <input 
        type="file" 
        accept="image/*" 
        className="hidden" 
        ref={fileInputRef} 
        onChange={(e) => handleFileChange(e, false)} 
      />
      <input 
        type="file" 
        accept="image/*" 
        className="hidden" 
        ref={replaceInputRef} 
        onChange={(e) => handleFileChange(e, true)} 
      />

      {/* Warning Modal */}
      <AnimatePresence>
        {warningMessage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} w-full max-w-sm rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center`}
            >
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <AlertTriangle size={32} className="text-red-500" />
              </div>
              <h3 className={`text-xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>تنبيه</h3>
              <p className={`text-sm mb-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{warningMessage}</p>
              <button 
                onClick={() => setWarningMessage('')}
                className="w-full py-3 bg-red-500 text-white rounded-xl font-bold hover:bg-red-600 transition-colors"
              >
                حسناً
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading Overlay */}
      <AnimatePresence>
        {isCheckingImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          >
            <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-2xl flex flex-col items-center gap-4 shadow-2xl`}>
              <Loader2 size={40} className="text-blue-500 animate-spin" />
              <p className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>جاري فحص الصورة...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cover & Profile Image */}
      <div className="relative mb-24">
        <div className="h-48 bg-gray-300 w-full relative">
          <img src={currentUser.coverImage} alt="Cover" className="w-full h-full object-cover" />
          {isEditing && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <button className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white">
                <Camera size={24} />
              </button>
            </div>
          )}
        </div>
        <div className="absolute -bottom-20 right-6">
          <div 
            className={`w-40 h-40 rounded-2xl border-4 overflow-hidden shadow-md cursor-pointer transition-colors relative ${isDarkMode ? 'border-gray-800 bg-gray-800' : 'border-white bg-white'}`}
            onClick={() => !isEditing && setIsProfileImageOpen(true)}
          >
            <img src={currentUser.profileImage} alt="Profile" className="w-full h-full object-cover" />
            {isEditing && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <Camera size={24} className="text-white" />
              </div>
            )}
          </div>
        </div>
        <div className="absolute top-4 left-4 flex gap-2">
          <motion.button 
            whileTap={{ scale: 0.9 }} 
            onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
            className={`backdrop-blur p-2 rounded-full shadow-sm transition-colors ${showOnlyFavorites ? 'bg-red-500 text-white' : (isDarkMode ? 'bg-gray-800/80 text-gray-200' : 'bg-white/80 text-gray-700')}`}
          >
            <Heart size={20} className={showOnlyFavorites ? "fill-white" : ""} />
          </motion.button>
          <motion.button 
            whileTap={{ scale: 0.9 }} 
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className={`backdrop-blur p-2 rounded-full shadow-sm transition-colors ${isEditing ? 'bg-emerald-500 text-white' : (isDarkMode ? 'bg-gray-800/80 text-gray-200' : 'bg-white/80 text-gray-700')}`}
          >
            {isEditing ? <Save size={20} /> : <Edit2 size={20} />}
          </motion.button>
          <motion.button 
            whileTap={{ scale: 0.9 }} 
            onClick={() => setHidePersonalInfo(!hidePersonalInfo)}
            className={`backdrop-blur p-2 rounded-full shadow-sm transition-colors ${hidePersonalInfo ? 'bg-blue-500 text-white' : (isDarkMode ? 'bg-gray-800/80 text-gray-200' : 'bg-white/80 text-gray-700')}`}
            title={hidePersonalInfo ? "إظهار المعلومات" : "إخفاء المعلومات"}
          >
            {hidePersonalInfo ? <Eye size={20} /> : <EyeOff size={20} />}
          </motion.button>
        </div>
      </div>

      {/* Full Screen Profile Image Modal */}
      <AnimatePresence>
        {isProfileImageOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setIsProfileImageOpen(false)}
          >
            <button 
              className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
              onClick={() => setIsProfileImageOpen(false)}
            >
              <X size={24} />
            </button>
            <motion.img 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={currentUser.profileImage} 
              alt="Profile Fullscreen" 
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Screen Gallery Image Modal */}
      <AnimatePresence>
        {selectedGalleryImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4"
            onClick={() => setSelectedGalleryImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors z-10"
              onClick={() => setSelectedGalleryImage(null)}
            >
              <X size={24} />
            </button>
            <motion.img 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selectedGalleryImage.image} 
              alt="Gallery Fullscreen" 
              className="max-w-full max-h-[70vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            {selectedGalleryImage.description && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 text-white text-center max-w-md px-4"
                onClick={(e) => e.stopPropagation()}
              >
                <p className="text-lg leading-relaxed">{selectedGalleryImage.description}</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content wrapper for desktop */}
      <div className="max-w-3xl mx-auto w-full">
        {/* User Info */}
        <div className="px-6 mb-6">
        {isEditing ? (
          <div className="flex flex-col gap-2 mb-4">
            <input 
              type="text" 
              value={currentUser.name}
              onChange={(e) => setCurrentUser({...currentUser, name: e.target.value})}
              className={`text-2xl font-bold bg-transparent border-b-2 border-blue-500 outline-none ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
            />
            <input 
              type="text" 
              value={currentUser.service}
              onChange={(e) => setCurrentUser({...currentUser, service: e.target.value})}
              className="text-blue-500 font-medium bg-transparent border-b border-blue-300 outline-none"
            />
          </div>
        ) : (
          <>
            <h1 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{currentUser.name}</h1>
            <p className="text-blue-500 font-medium mb-4">{currentUser.service}</p>
          </>
        )}
        
        <div className={`rounded-2xl p-4 shadow-sm border transition-colors ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} flex flex-col gap-3`}>
          <div className="flex items-center gap-3 text-gray-400">
            <div className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'bg-blue-900/20 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
              <MapPin size={18} />
            </div>
            {isEditing ? (
              <input 
                type="text" 
                value={currentUser.address}
                onChange={(e) => setCurrentUser({...currentUser, address: e.target.value})}
                className="text-sm bg-transparent border-b border-gray-600 outline-none flex-1"
              />
            ) : (
              <span className="text-base font-bold">
                {hidePersonalInfo ? '••••••••••••••••' : currentUser.address}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-gray-400">
            <div className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'bg-blue-900/20 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
              <Phone size={18} />
            </div>
            {isEditing ? (
              <input 
                type="text" 
                value={currentUser.phone}
                onChange={(e) => setCurrentUser({...currentUser, phone: e.target.value})}
                className="text-sm bg-transparent border-b border-gray-600 outline-none flex-1"
                dir="ltr"
              />
            ) : (
              <span className="text-sm" dir="ltr">
                {hidePersonalInfo ? '••••••••••••' : currentUser.phone}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-gray-400">
            <div className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'bg-blue-900/20 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
              <Clock size={18} />
            </div>
            {isEditing ? (
              <input 
                type="text" 
                value={currentUser.workingHours}
                onChange={(e) => setCurrentUser({...currentUser, workingHours: e.target.value})}
                className="text-sm bg-transparent border-b border-gray-600 outline-none flex-1"
              />
            ) : (
              <span className="text-sm">{currentUser.workingHours}</span>
            )}
          </div>
          {!isEditing && (
            <div className="flex items-center gap-3 text-gray-400">
              <div className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'bg-amber-900/20 text-amber-500' : 'bg-amber-50 text-amber-500'}`}>
                <Star size={18} className="fill-amber-500" />
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{currentUser.rating}</span>
                <span className="text-xs text-gray-500">({currentUser.reviewsCount} تقييم)</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Gallery Section */}
      <div className="px-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>معرض الأعمال</h3>
          {isEditing ? (
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="text-emerald-500 text-sm font-bold flex items-center gap-1 bg-emerald-500/10 px-3 py-1.5 rounded-full"
            >
              <Plus size={16} /> إضافة عمل
            </button>
          ) : (
            <button className="text-blue-500 text-sm font-medium flex items-center gap-1">
              مشاهدة الكل <ChevronRight size={16} />
            </button>
          )}
        </div>
        <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory hide-scrollbar -mx-6 px-6">
          {currentUser.gallery.map(item => (
            <div key={item.id} className={`min-w-[280px] w-[80%] snap-center rounded-2xl shadow-sm border overflow-hidden transition-colors relative flex-shrink-0 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
              <div 
                className="h-48 w-full bg-gray-200 relative cursor-pointer group"
                onClick={() => !isEditing && setSelectedGalleryImage({ image: item.image, description: item.description })}
              >
                <img src={item.image} alt={item.description} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                {!isEditing && (
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <ImageIcon className="text-white" size={24} />
                  </div>
                )}
                {isEditing && (
                  <div className="absolute top-2 left-2 flex gap-2">
                    <button 
                      onClick={() => {
                        setReplaceId(item.id);
                        replaceInputRef.current?.click();
                      }}
                      className="bg-blue-500 text-white p-2 rounded-lg shadow-lg hover:bg-blue-600 transition-colors"
                      title="تغيير الصورة"
                    >
                      <RefreshCw size={16} />
                    </button>
                    <button 
                      onClick={() => removeGalleryImage(item.id)}
                      className="bg-red-500 text-white p-2 rounded-lg shadow-lg hover:bg-red-600 transition-colors"
                      title="حذف الصورة"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                )}
              </div>
              <div className="p-4">
                {isEditing ? (
                  <textarea 
                    value={item.description}
                    onChange={(e) => {
                      const newGallery = currentUser.gallery.map(g => 
                        g.id === item.id ? { ...g, description: e.target.value } : g
                      );
                      setCurrentUser({ ...currentUser, gallery: newGallery });
                    }}
                    className={`text-sm font-medium leading-relaxed w-full bg-transparent border-b border-gray-600 outline-none resize-none ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}
                    rows={2}
                  />
                ) : (
                  <p className={`text-sm font-medium leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{item.description}</p>
                )}
              </div>
            </div>
          ))}
          {currentUser.gallery.length === 0 && (
            <div className={`p-12 rounded-2xl border border-dashed flex flex-col items-center justify-center text-center ${isDarkMode ? 'border-gray-700 text-gray-500' : 'border-gray-200 text-gray-400'}`}>
              <ImageIcon size={48} className="mb-3 opacity-20" />
              <p className="text-sm">لا توجد صور في معرض الأعمال حالياً</p>
              {isEditing && (
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-4 text-blue-500 font-bold text-sm"
                >
                  اضغط هنا لإضافة أول صورة
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="px-6">
        <h3 className={`font-bold mb-4 text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>التعليقات</h3>
        <div className="flex flex-col gap-3">
          {currentUser.reviews.map(review => (
            <div key={review.id} className={`p-4 rounded-2xl shadow-sm border transition-colors ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${isDarkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-200 text-gray-500'}`}>
                    {review.user.charAt(0)}
                  </div>
                  <div>
                    <h4 className={`font-bold text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{review.user}</h4>
                    <span className="text-[10px] text-gray-500">{review.date}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Star size={12} className="text-amber-500 fill-amber-500" />
                  <span className={`text-xs font-bold ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{review.rating}</span>
                </div>
              </div>
              <p className={`text-sm mt-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{review.text}</p>
            </div>
          ))}
        </div>
      </div>
      
      </div> {/* End of max-w-3xl wrapper */}
    </div>
  );
}

function OffersScreen({ onSelectProvider, isDarkMode }: { onSelectProvider: (p: any) => void; isDarkMode: boolean }) {
  const favoriteProviders = providers.filter(p => p.isFavorite);

  return (
    <div className={`flex flex-col min-h-full transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <header className={`px-4 py-4 sticky top-0 z-10 shadow-sm transition-colors ${isDarkMode ? 'bg-gray-800 border-b border-gray-700' : 'bg-white'}`}>
        <h1 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>تفضيلات والعروض</h1>
      </header>
      
      <div className="p-4 flex flex-col gap-6 max-w-5xl mx-auto w-full">
        {/* Favorites Section */}
        {favoriteProviders.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>المفضلة</h3>
              <span className="text-blue-500 text-xs font-bold">{favoriteProviders.length} مقدم خدمة</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {favoriteProviders.map((provider, i) => (
                <ProviderCard 
                  key={provider.id} 
                  provider={provider} 
                  onClick={() => onSelectProvider(provider)}
                  index={i}
                  isDarkMode={isDarkMode}
                />
              ))}
            </div>
          </section>
        )}

        {/* Offers Section */}
        <section>
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>العروض والخصومات</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {offers.map((offer, i) => (
              <motion.div 
                key={offer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const p = providers.find(p => p.id === offer.providerId);
                  if (p) onSelectProvider(p);
                }}
                className={`rounded-2xl shadow-sm border overflow-hidden cursor-pointer transition-all ${isDarkMode ? 'bg-gray-800 border-gray-700 hover:bg-gray-750' : 'bg-white border-gray-100 hover:shadow-md'}`}
              >
                <div className="h-32 w-full relative">
                  <img src={offer.image} alt={offer.title} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-bold shadow-sm">
                    عرض خاص
                  </div>
                </div>
                <div className="p-4">
                  <h3 className={`font-bold text-lg mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{offer.title}</h3>
                  <p className={`text-sm mb-3 leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{offer.description}</p>
                  <div className={`flex items-center justify-between mt-2 pt-3 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-50'}`}>
                    <span className={`text-xs font-bold px-2 py-1 rounded-md ${isDarkMode ? 'text-blue-400 bg-blue-900/20' : 'text-blue-600 bg-blue-50'}`}>{offer.providerName}</span>
                    <span className="text-xs text-gray-400 font-medium">{offer.validUntil}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}



function LoginScreen({ onBack, isDarkMode }: { onBack: () => void; isDarkMode: boolean }) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className={`flex flex-col min-h-full transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      <header className="px-4 py-4 flex items-center">
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className={`p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-100 text-gray-700'}`}
        >
          <ArrowRight size={24} />
        </motion.button>
      </header>

      <div className="flex-1 px-6 py-8 flex flex-col max-w-md mx-auto w-full">
        <div className="mb-10 text-center">
          <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors ${isDarkMode ? 'bg-blue-900/30' : 'bg-blue-100'}`}>
            <User size={40} className="text-blue-500" />
          </div>
          <h1 className={`text-2xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            {isLogin ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
          </h1>
          <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {isLogin ? 'مرحباً بك مجدداً في دليلك' : 'انضم إلينا واكتشف أفضل الخدمات'}
          </p>
        </div>

        <form className="flex flex-col gap-4 flex-1" onSubmit={(e) => e.preventDefault()}>
          {!isLogin && (
            <div>
              <label className={`block text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>الاسم بالكامل</label>
              <input 
                type="text" 
                placeholder="أدخل اسمك" 
                className={`w-full border rounded-xl py-3 px-4 outline-none transition-all focus:ring-2 focus:ring-blue-500 ${isDarkMode ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-blue-500' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500'}`}
              />
            </div>
          )}
          
          <div>
            <label className={`block text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>رقم الهاتف أو البريد الإلكتروني</label>
            <input 
              type="text" 
              placeholder="أدخل رقم الهاتف أو البريد" 
              className={`w-full border rounded-xl py-3 px-4 outline-none transition-all focus:ring-2 focus:ring-blue-500 ${isDarkMode ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-blue-500' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500'}`}
              dir="rtl"
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>كلمة المرور</label>
            <input 
              type="password" 
              placeholder="أدخل كلمة المرور" 
              className={`w-full border rounded-xl py-3 px-4 outline-none transition-all focus:ring-2 focus:ring-blue-500 ${isDarkMode ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-blue-500' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500'}`}
            />
          </div>

          {isLogin && (
            <div className="flex justify-end">
              <button type="button" className="text-sm font-medium text-blue-500 hover:text-blue-600">
                هل نسيت كلمة المرور؟
              </button>
            </div>
          )}

          <motion.button 
            whileTap={{ scale: 0.98 }}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold mt-4 shadow-md shadow-blue-900/20 hover:bg-blue-700 transition-colors"
          >
            {isLogin ? 'دخول' : 'إنشاء حساب'}
          </motion.button>
        </form>

        <div className="mt-8 text-center">
          <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {isLogin ? 'ليس لديك حساب؟' : 'لديك حساب بالفعل؟'}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="font-bold text-blue-500 mr-2 hover:underline"
            >
              {isLogin ? 'إنشاء حساب' : 'تسجيل الدخول'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
