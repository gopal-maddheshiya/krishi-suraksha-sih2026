import { useState, useEffect, useRef } from 'react';
import {
  Menu, X, ChevronDown, Camera,
  Cloud, MapPin, Bug, BarChart3,
  Sparkles, Check, Home, Users, Bell, AlertTriangle,
  Leaf, Phone, BookOpen, Compass, ChevronRight,
  LogOut, LogIn, History, Globe
} from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { languages } from '@/lib/i18n';
import { RiskAssessmentService, type InAppAlertEntity } from '@/services/RiskAssessmentService';
import { useFarmContext } from '@/contexts/FarmContext';
import { supabase } from '@/lib/supabase';

type HeaderProps = {
  activeSection: string;
  onNavigate: (section: string) => void;
  onOpenAccount?: () => void;
};

export default function Header({ activeSection, onNavigate, onOpenAccount }: HeaderProps) {
  const { lang, setLang } = useLang();
  const { currentUser, logout } = useFarmContext();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [alerts, setAlerts] = useState<InAppAlertEntity[]>([]);

  const moreDropdownRef = useRef<HTMLDivElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadAlerts = async () => {
      try {
        const { data: authData } = await supabase.auth.getUser();
        if (authData.user) {
          const userAlerts = await RiskAssessmentService.getFarmerAlerts(authData.user.id);
          setAlerts(userAlerts);
        }
      } catch {}
    };
    loadAlerts();
  }, []);

  // Close dropdowns on outside click & Escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreDropdownRef.current && !moreDropdownRef.current.contains(event.target as Node)) {
        setMoreDropdownOpen(false);
      }
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMoreDropdownOpen(false);
        setLangDropdownOpen(false);
        setNotifOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const primaryNav = [
    { section: 'home', label: lang === 'hi' ? 'होम' : lang === 'mr' ? 'मुख्य' : 'Home', icon: Home },
    { section: 'report', label: lang === 'hi' ? 'फसल जांच' : lang === 'mr' ? 'पीक तपासणी' : 'Check Crop', icon: Camera },
    { section: 'medical-map', label: lang === 'hi' ? 'कृषि केंद्र' : lang === 'mr' ? 'कृषी केंद्र' : 'Agro Stores', icon: MapPin },
    { section: 'weather', label: lang === 'hi' ? 'मौसम' : lang === 'mr' ? 'हवामान' : 'Weather', icon: Cloud },
    { section: 'advisory', label: lang === 'hi' ? 'कृषि सलाह' : lang === 'mr' ? 'कृषी सल्ला' : 'Advisory', icon: BookOpen },
  ];

  const secondaryNav = [
    { section: 'hotspots', label: lang === 'hi' ? 'रोग निगरानी नक्शा' : lang === 'mr' ? 'रोग पाहणी नकाशा' : 'Disease Surveillance', icon: Compass, desc: lang === 'hi' ? 'सैटेलाइट व क्षेत्रीय प्रकोप' : 'Regional outbreak heatmaps' },
    { section: 'history', label: lang === 'hi' ? 'जांच इतिहास' : lang === 'mr' ? 'तपासणी इतिहास' : 'Scan History', icon: History, desc: lang === 'hi' ? 'पुराने फसल रिकॉर्ड्स' : 'Past crop checkups' },
    { section: 'pest', label: lang === 'hi' ? 'स्मार्ट कीट ट्रैप' : lang === 'mr' ? 'कीड ट्रॅप' : 'Smart Pest Traps', icon: Bug, desc: lang === 'hi' ? 'IoT कीट चेतावनी' : 'IoT pheromone monitoring' },
    { section: 'expert', label: lang === 'hi' ? 'विशेषज्ञ सत्यापन' : lang === 'mr' ? 'तज्ज्ञ कक्ष' : 'Expert Portal', icon: Users, desc: lang === 'hi' ? 'वैज्ञानिक परामर्श' : 'Agronomist verification' },
    { section: 'dashboard', label: lang === 'hi' ? 'डैशबोर्ड व विश्लेषण' : lang === 'mr' ? 'डॅशबोर्ड' : 'Analytics Dashboard', icon: BarChart3, desc: lang === 'hi' ? 'डेटा विश्लेषण' : 'Trends & farm metrics' },
  ];

  const isSecondaryActive = secondaryNav.some((item) => item.section === activeSection);
  const activeSecondaryItem = secondaryNav.find((item) => item.section === activeSection);

  const handleNav = (section: string) => {
    onNavigate(section);
    setMenuOpen(false);
    setMoreDropdownOpen(false);
  };

  const currentLangObj = languages.find((l) => l.code === lang) || languages[0];

  return (
    <>
      <header className="sticky top-0 z-40 bg-gradient-to-r from-[#07211a]/95 via-[#0b2b22]/95 to-[#08221b]/95 backdrop-blur-xl text-white border-b border-emerald-400/25 shadow-[0_8px_28px_-6px_rgba(4,47,36,0.38)] w-full">
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">

            {/* 1. BRAND MARK */}
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="flex items-center gap-2.5 cursor-pointer group select-none flex-shrink-0 text-left focus:outline-none"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 ring-1 ring-white/25 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_10px_rgba(16,185,129,0.35)] group-hover:scale-105 transition-transform duration-200 flex-shrink-0">
                <Leaf className="w-4.5 h-4.5 text-stone-950 stroke-[2.5]" />
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white group-hover:text-emerald-200 transition-colors">
                KisanSarthi<span className="text-emerald-300 font-black ml-1 text-xs align-top">AI</span>
              </span>
            </button>

            {/* 2. DESKTOP CENTER NAVIGATION (High-Contrast Botanical Pills) */}
            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 flex-shrink-0">
              {primaryNav.map((item) => {
                const isActive = activeSection === item.section;
                const Icon = item.icon;
                return (
                  <button
                    key={item.section}
                    type="button"
                    onClick={() => handleNav(item.section)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`group relative px-3 py-2 rounded-full text-[13px] transition-all duration-150 flex items-center gap-1.5 whitespace-nowrap ${
                      isActive
                        ? 'bg-emerald-400/20 text-white ring-1 ring-emerald-300/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] font-bold'
                        : 'text-emerald-100/80 hover:text-white hover:bg-white/[0.08] font-semibold'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 flex-shrink-0 transition-colors ${
                      isActive ? 'text-emerald-300 stroke-[2.3]' : 'text-emerald-300/70 group-hover:text-emerald-200'
                    }`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              {/* "More" Services Dropdown */}
              <div className="relative" ref={moreDropdownRef}>
                <button
                  type="button"
                  onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                  className={`group px-3 py-2 rounded-full text-[13px] transition-all duration-150 flex items-center gap-1 whitespace-nowrap ${
                    isSecondaryActive
                      ? 'bg-emerald-400/20 text-white ring-1 ring-emerald-300/40 font-bold'
                      : 'text-emerald-100/80 hover:text-white hover:bg-white/[0.08] font-semibold'
                  }`}
                  aria-expanded={moreDropdownOpen}
                >
                  <span>
                    {isSecondaryActive && activeSecondaryItem
                      ? activeSecondaryItem.label
                      : (lang === 'hi' ? 'अन्य' : lang === 'mr' ? 'इतर' : 'More')}
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 text-emerald-300/70 transition-transform duration-200 ${moreDropdownOpen ? 'rotate-180 text-white' : ''}`} />
                </button>

                {moreDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl border border-stone-900/[0.08] shadow-[0_16px_40px_-10px_rgba(15,23,42,0.18),0_2px_8px_rgba(15,23,42,0.06)] p-2 z-50 animate-in zoom-in-95 duration-150 space-y-0.5">
                    <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider px-3 py-1.5">
                      {lang === 'hi' ? 'उन्नत कृषि टूल्स' : 'Advanced Tools'}
                    </div>
                    {secondaryNav.map((item) => {
                      const isActive = activeSection === item.section;
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.section}
                          type="button"
                          onClick={() => handleNav(item.section)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`w-full text-left p-2.5 rounded-xl flex items-center gap-3 transition-colors ${
                            isActive
                              ? 'bg-emerald-50 text-emerald-950 font-bold'
                              : 'text-stone-700 hover:bg-stone-50'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            isActive ? 'bg-emerald-700 text-white' : 'bg-stone-100 text-stone-600'
                          }`}>
                            <Icon className="w-4 h-4 stroke-[2.2]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-bold leading-tight truncate">{item.label}</div>
                            <div className="text-[11px] text-stone-400 truncate mt-0.5">{item.desc}</div>
                          </div>
                          {isActive && <Check className="w-4 h-4 text-emerald-700 flex-shrink-0" />}
                        </button>
                      );
                    })}
                    <div className="pt-1.5 mt-1 border-t border-stone-900/[0.06]">
                      <button
                        type="button"
                        onClick={() => {
                          setMoreDropdownOpen(false);
                          window.dispatchEvent(new CustomEvent('open-sih-jury-tour'));
                        }}
                        className="w-full text-left p-2.5 rounded-xl flex items-center gap-3 text-emerald-900 bg-emerald-50/70 hover:bg-emerald-100/80 transition-colors"
                      >
                        <div className="w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-4 h-4 stroke-[2.2]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-bold leading-tight truncate">
                            {lang === 'hi' ? 'लाइव प्लेटफ़ॉर्म टूर (Demo)' : 'Interactive Demo Tour'}
                          </div>
                          <div className="text-[11px] text-emerald-700 truncate mt-0.5">
                            {lang === 'hi' ? '30-सेकंड गाइडेड वॉकथ्रू' : '30-second guided walkthrough'}
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </nav>

            {/* 3. RIGHT CONTROLS (Clean Utility Bar) */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">

              {/* Language Selector */}
              <div className="relative" ref={langDropdownRef}>
                <button
                  type="button"
                  onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                  className="h-9 px-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] ring-1 ring-white/15 text-white font-semibold text-xs transition-all flex items-center gap-1.5"
                  aria-label="Change Language"
                  aria-expanded={langDropdownOpen}
                >
                  <Globe className="w-4 h-4 text-emerald-300" />
                  <span className="hidden xl:inline">{currentLangObj.nativeName}</span>
                  <span className="xl:hidden uppercase text-[11px]">{currentLangObj.code}</span>
                  <ChevronDown className={`w-3 h-3 text-emerald-200/80 transition-transform ${langDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {langDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl border border-stone-900/[0.08] shadow-[0_16px_40px_-10px_rgba(15,23,42,0.18),0_2px_8px_rgba(15,23,42,0.06)] p-1.5 z-50 animate-in zoom-in-95 duration-150 space-y-0.5">
                    <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider px-3 py-1.5">
                      {lang === 'hi' ? 'भाषा चुनें' : 'Select Language'}
                    </div>
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => {
                          setLang(l.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                          lang === l.code
                            ? 'bg-emerald-50 text-emerald-950 font-bold'
                            : 'text-stone-700 hover:bg-stone-50 font-medium'
                        }`}
                      >
                        <span>{l.nativeName} ({l.name})</span>
                        {lang === l.code && <Check className="w-3.5 h-3.5 text-emerald-700" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Notifications Trigger */}
              <button
                type="button"
                onClick={() => setNotifOpen(!notifOpen)}
                className="w-9 h-9 rounded-full bg-white/[0.07] hover:bg-white/[0.15] ring-1 ring-white/10 flex items-center justify-center text-emerald-100 hover:text-white relative transition-colors flex-shrink-0"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4 stroke-[2]" />
                {alerts.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 ring-2 ring-[#0b2b22] text-white text-[9px] font-bold flex items-center justify-center">
                    {alerts.length}
                  </span>
                )}
              </button>

              {/* Divider */}
              <div className="hidden sm:block h-4 w-px bg-white/15 mx-0.5" />

              {/* User Profile / Farmer Login */}
              {currentUser ? (
                <button
                  type="button"
                  onClick={onOpenAccount}
                  className="hidden sm:inline-flex h-9 items-center gap-2 pl-1.5 pr-3 rounded-full bg-white/[0.1] hover:bg-white/[0.18] ring-1 ring-emerald-300/30 text-white text-xs font-bold transition-all flex-shrink-0"
                  title={currentUser.fullName || 'Farmer Account'}
                >
                  <div className="w-6.5 h-6.5 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-300 text-stone-950 flex items-center justify-center text-[11px] font-black flex-shrink-0">
                    {currentUser.fullName ? currentUser.fullName.charAt(0).toUpperCase() : 'K'}
                  </div>
                  <span className="truncate max-w-[80px] hidden xl:inline">
                    {currentUser.fullName ? currentUser.fullName.split(' ')[0] : 'Farmer'}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenAccount}
                  className="hidden sm:inline-flex h-9 items-center gap-1.5 px-3.5 rounded-full bg-white hover:bg-emerald-50 text-emerald-950 text-xs font-bold transition-colors flex-shrink-0 shadow-xs"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>{lang === 'hi' ? 'लॉगिन' : 'Login'}</span>
                </button>
              )}

              {/* Mobile / Sidebar Menu Trigger (Hamburger) */}
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center text-white transition-colors lg:hidden flex-shrink-0"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-5 h-5" />
              </button>

            </div>

          </div>
        </div>
      </header>

      {/* 4. NOTIFICATIONS MODAL / POPOVER */}
      {notifOpen && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center sm:justify-end p-4 sm:p-6 sm:pt-20">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity animate-in fade-in"
            onClick={() => setNotifOpen(false)}
          />

          <div className="relative w-full max-w-sm sm:w-88 bg-white rounded-3xl shadow-[0_24px_60px_-12px_rgba(15,23,42,0.22)] border border-stone-900/[0.08] p-4 sm:p-5 z-[70] animate-in zoom-in-95 fade-in duration-150 max-h-[80vh] flex flex-col mt-12 sm:mt-0 overscroll-contain">
            <div className="flex items-center justify-between pb-3 border-b border-stone-900/[0.06]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <Bell className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div>
                  <div className="font-extrabold text-sm text-stone-900 leading-tight">
                    {lang === 'hi' ? 'सूचना केंद्र' : lang === 'mr' ? 'सूचना कक्ष' : 'Notifications'}
                  </div>
                  <div className="text-[11px] text-stone-400 font-medium">
                    {alerts.length > 0
                      ? `${alerts.length} ${lang === 'hi' ? 'सक्रिय अलर्ट' : 'Active Alerts'}`
                      : (lang === 'hi' ? 'सभी फसलें सुरक्षित हैं' : 'All crops normal')}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                className="w-8 h-8 rounded-xl bg-stone-50 hover:bg-stone-100 text-stone-400 hover:text-stone-700 flex items-center justify-center transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-3 overflow-y-auto overscroll-contain flex-1 space-y-2.5">
              {alerts.length === 0 ? (
                <div className="text-center py-8 px-2">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mx-auto mb-2">
                    <Check className="w-6 h-6 stroke-[2.4]" />
                  </div>
                  <div className="font-bold text-xs text-stone-800">
                    {lang === 'hi' ? 'कोई नया अलर्ट नहीं है' : lang === 'mr' ? 'नवीन सूचना नाही' : 'No New Alerts'}
                  </div>
                  <p className="text-[11px] text-stone-500 mt-1 leading-relaxed max-w-xs mx-auto">
                    {lang === 'hi'
                      ? 'वर्तमान में आपके खेत का मौसम और फसल स्थिति सामान्य है। नियमित जांच जारी रखें।'
                      : 'Microclimate and disease risk indicators are normal for your active crop.'}
                  </p>
                </div>
              ) : (
                alerts.map((al) => (
                  <div key={al.id} className="p-3 rounded-2xl bg-amber-50/90 border border-amber-200 text-xs space-y-1">
                    <div className="font-bold text-amber-950 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                      <span>{al.title}</span>
                    </div>
                    <p className="text-[11px] text-amber-900/90 leading-relaxed pl-5">{al.message}</p>
                  </div>
                ))
              )}
            </div>

            <div className="pt-2.5 border-t border-stone-100 flex items-center justify-between text-[11px]">
              <span className="text-stone-400 font-medium">KisanSarthi Alerts</span>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                className="font-bold text-emerald-700 hover:text-emerald-800"
              >
                {lang === 'hi' ? 'ठीक है' : 'Dismiss'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. COMPREHENSIVE SIDEBAR DRAWER (Mobile Slide-over Sheet) */}
      {menuOpen && (
        <div className="fixed inset-0 z-[70] flex justify-end">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity animate-in fade-in"
            onClick={() => setMenuOpen(false)}
          />

          <div className="relative w-full max-w-sm bg-white h-full shadow-2xl border-l border-stone-200 z-[70] flex flex-col overflow-hidden animate-in slide-in-from-right duration-200">

            <div className="p-5 bg-gradient-to-r from-emerald-900 to-teal-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-white border border-white/20">
                  <Leaf className="w-4.5 h-4.5 stroke-[2.2]" />
                </div>
                <div>
                  <div className="font-extrabold text-base tracking-tight text-white">
                    KisanSarthi <span className="text-emerald-300 text-xs">AI</span>
                  </div>
                  <div className="text-[11px] text-emerald-200 font-medium">
                    {lang === 'hi' ? 'राष्ट्रीय डिजिटल कृषि मंच' : 'National Digital Agri Platform'}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Close Sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-5">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-2 px-2">
                  {lang === 'hi' ? 'मुख्य सुविधाएं' : 'Navigation'}
                </div>
                <div className="space-y-0.5">
                  {[...primaryNav, ...secondaryNav].map((item) => {
                    const Icon = item.icon;
                    const isActive = activeSection === item.section;
                    return (
                      <button
                        key={item.section}
                        type="button"
                        onClick={() => handleNav(item.section)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-emerald-50 text-emerald-950 font-bold'
                            : 'text-stone-700 hover:bg-stone-50 hover:text-stone-900'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            isActive ? 'bg-emerald-700 text-white' : 'bg-stone-100 text-stone-600'
                          }`}>
                            <Icon className="w-4 h-4 stroke-[2.2]" />
                          </div>
                          <span>{item.label}</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-stone-300" />
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      window.dispatchEvent(new CustomEvent('open-sih-jury-tour'));
                    }}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-emerald-900 bg-emerald-50/80 hover:bg-emerald-100/80 transition-all mt-1"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center">
                        <Sparkles className="w-4 h-4 stroke-[2.2]" />
                      </div>
                      <span>{lang === 'hi' ? 'लाइव डेमो टूर' : 'Interactive Demo Tour'}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-emerald-600" />
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100">
                <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-2.5 px-2 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" />
                  <span>{lang === 'hi' ? 'भाषा (Language)' : 'Language'}</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => setLang(l.code)}
                      className={`p-2.5 rounded-xl text-xs font-bold text-left transition-all ${
                        lang === l.code
                          ? 'bg-emerald-800 text-white'
                          : 'bg-stone-50 hover:bg-stone-100 text-stone-700'
                      }`}
                    >
                      <div className="truncate">{l.nativeName}</div>
                      <div className={`text-[10px] ${lang === l.code ? 'text-emerald-200' : 'text-stone-400'}`}>
                        {l.name}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-900/[0.08] space-y-1.5 text-xs text-emerald-950">
                <div className="font-bold flex items-center gap-1.5 text-emerald-900">
                  <Phone className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{lang === 'hi' ? 'ICAR किसान हेल्पलाइन' : 'ICAR Farmer Helpline'}</span>
                </div>
                <div className="text-sm font-black text-emerald-800">
                  1800-180-1551 (Toll-Free)
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-stone-100 bg-stone-50">
              {currentUser ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center text-xs font-bold">
                      {currentUser.fullName ? currentUser.fullName.charAt(0).toUpperCase() : 'K'}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-stone-900">{currentUser.fullName}</div>
                      <div className="text-[10px] text-stone-500 font-medium">{currentUser.phone || currentUser.email}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMenuOpen(false);
                    }}
                    className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    if (onOpenAccount) onOpenAccount();
                  }}
                  className="w-full py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'किसान लॉगिन / खाता' : 'Farmer Login / Account'}</span>
                </button>
              )}
            </div>

          </div>
        </div>
      )}
    </>
  );
}
