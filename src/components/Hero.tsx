import { useState, useEffect, useRef } from 'react';
import {
  Camera, Droplets, CloudRain, Wind, Thermometer,
  ShieldCheck, ShieldAlert, AlertTriangle, Sprout,
  ChevronRight, MapPin, Sparkles, Sun, CheckCircle2,
  Calendar, Layers, ArrowDown, Activity, Leaf, Eye,
  Mic, Tractor, Plus, Check, ChevronDown, Clock, Shield,
  Volume2, AlertOctagon, Wifi
} from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { useFarmContext } from '@/contexts/FarmContext';
import { getLocalizedCropName, getLocalizedStageName, getCommonLabel } from '@/lib/agriLocalization';

type HeroProps = {
  onNavigate: (section: string) => void;
  onOpenOnboarding?: () => void;
};

export default function Hero({ onNavigate, onOpenOnboarding }: HeroProps) {
  const { t, lang } = useLang();
  const { activeFarm, setActiveFarm, weather, risk, latestObservation, currentUser } = useFarmContext();
  const [recentScan, setRecentScan] = useState<any>(null);
  const [farmDropdownOpen, setFarmDropdownOpen] = useState(false);
  const [isVoiceListening, setIsVoiceListening] = useState(false);
  const [voiceFeedback, setVoiceFeedback] = useState<string | null>(null);

  const farmDropdownRef = useRef<HTMLDivElement>(null);
  const heroCameraInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);
  const feedbackTimerRef = useRef<NodeJS.Timeout | null>(null);

  const loadRecentScan = () => {
    try {
      const cached = localStorage.getItem('crophealth_observations_cache');
      if (cached) {
        const list = JSON.parse(cached);
        if (list && list.length > 0) {
          setRecentScan(list[0]);
          return;
        }
      }
    } catch {}
  };

  useEffect(() => {
    loadRecentScan();

    const handleScanSaved = (e: any) => {
      if (e.detail) {
        setRecentScan(e.detail);
      } else {
        loadRecentScan();
      }
    };

    window.addEventListener('crophealth-scan-saved', handleScanSaved);
    window.addEventListener('storage', loadRecentScan);
    return () => {
      window.removeEventListener('crophealth-scan-saved', handleScanSaved);
      window.removeEventListener('storage', loadRecentScan);
      if (recognitionRef.current) {
        try { recognitionRef.current.abort(); } catch {}
      }
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  // Close farm switcher on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (farmDropdownRef.current && !farmDropdownRef.current.contains(e.target as Node)) {
        setFarmDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Extract Crop Name & Data
  const extractCropName = () => {
    if (recentScan) {
      const text = `${recentScan.diagnoses?.[0]?.disease_id || ''} ${recentScan.description || ''} ${recentScan.farm_crop?.crop?.name || ''}`.toLowerCase();
      if (text.includes('guava') || text.includes('अमरूद') || text.includes('पेरू')) return 'Guava';
      if (text.includes('tomato') || text.includes('टमाटर') || text.includes('टोमॅटो')) return 'Tomato';
      if (text.includes('rice') || text.includes('धान') || text.includes('भात') || text.includes('paddy')) return 'Rice';
      if (text.includes('soybean') || text.includes('सोयाबीन')) return 'Soybean';
      if (text.includes('chilli') || text.includes('मिर्च') || text.includes('मिरची')) return 'Chilli';
      if (text.includes('potato') || text.includes('आलू') || text.includes('बटाटा')) return 'Potato';
      if (text.includes('wheat') || text.includes('गेहूं') || text.includes('गहू')) return 'Wheat';
      if (text.includes('onion') || text.includes('प्याज') || text.includes('कांदा')) return 'Onion';
      if (text.includes('mango') || text.includes('आम')) return 'Mango';
      if (text.includes('cotton') || text.includes('कपास') || text.includes('कापूस')) return 'Cotton';
      if (recentScan.farm_crop?.crop?.name && recentScan.farm_crop.crop.name !== 'Auto-Detect') {
        return recentScan.farm_crop.crop.name;
      }
    }
    return activeFarm?.crop?.name || 'Cotton';
  };

  const rawCropName = extractCropName();
  const cropName = getLocalizedCropName(rawCropName, lang);
  const rawCropStage = recentScan?.farm_crop?.current_stage || activeFarm?.crop?.stage || 'Flowering Stage';
  const cropStage = getLocalizedStageName(rawCropStage, lang);
  const cropVariety = recentScan?.farm_crop?.variety || activeFarm?.crop?.variety || 'Bt Cotton II';
  const farmerName = currentUser?.fullName || (activeFarm as any)?.farmer?.full_name || '';
  const farmName = activeFarm?.farm_name || (lang === 'hi' ? 'मुख्य खेत (प्लॉट 1)' : 'Main Farm (Plot 1)');
  const farmArea = activeFarm?.area_acres || 2.5;
  const district = activeFarm?.district || 'Pune';
  const state = activeFarm?.state || 'Maharashtra';

  // Standard registered farms for fast 1-click switcher
  const defaultFarms = [
    {
      id: 'default_farm',
      farm_name: lang === 'hi' ? 'मुख्य खेत (कपास प्लॉट)' : 'Main Field (Cotton Plot)',
      district: 'Pune',
      state: 'Maharashtra',
      latitude: 18.5204,
      longitude: 73.8567,
      area_acres: 2.5,
      crop: { 
        name: 'Cotton', 
        stage: 'Flowering Stage', 
        variety: 'Bt Cotton II', 
        sowing_date: '2026-06-15' 
      },
    },
    {
      id: 'farm_2',
      farm_name: lang === 'hi' ? 'उत्तर प्लॉट (टमाटर)' : 'North Plot (Tomato)',
      district: 'Nashik',
      state: 'Maharashtra',
      latitude: 19.9975,
      longitude: 73.7898,
      area_acres: 1.5,
      crop: { 
        name: 'Tomato', 
        stage: 'Fruiting Stage', 
        variety: 'Abhinav Hybrid', 
        sowing_date: '2026-07-01' 
      },
    },
    {
      id: 'farm_3',
      farm_name: lang === 'hi' ? 'दक्षिण प्लॉट (सोयाबीन)' : 'South Plot (Soybean)',
      district: 'Nagpur',
      state: 'Maharashtra',
      latitude: 21.1458,
      longitude: 79.0882,
      area_acres: 3.0,
      crop: { 
        name: 'Soybean', 
        stage: 'Pod Formation', 
        variety: 'JS-335', 
        sowing_date: '2026-06-25' 
      },
    },
  ];

  const getCustomFarms = () => {
    try {
      const stored = localStorage.getItem('crophealth_farms_list');
      if (stored) {
        const list = JSON.parse(stored);
        if (Array.isArray(list) && list.length > 0) return list;
      }
    } catch {}
    return [];
  };

  const allFarms = [...getCustomFarms(), ...defaultFarms.filter(df => !getCustomFarms().some((cf: any) => cf.id === df.id))];

  // Resolve Real Photo from Latest Scan or Healthy Field Hero (guaranteed valid local fallback)
  const getCropFallbackImage = (cName: string) => {
    const cLower = cName.toLowerCase();
    if (cLower.includes('tomato') || cLower.includes('टमाटर') || cLower.includes('टोमॅटो')) return '/images/sample-tomato.jpg';
    if (cLower.includes('rice') || cLower.includes('धान') || cLower.includes('भात')) return '/images/sample-rice.jpg';
    if (cLower.includes('soybean') || cLower.includes('सोयाबीन')) return '/images/sample-soybean.jpg';
    return '/images/sample-cotton.jpg';
  };

  const recentDiseaseName = recentScan?.diagnoses?.[0]?.disease_id || recentScan?.description?.split('-')?.[0]?.trim() || getCommonLabel('healthyCrop', lang);

  const hour = new Date().getHours();
  const greeting = hour < 12 
    ? (lang === 'hi' ? 'शुभ प्रभात' : 'Good Morning')
    : hour < 17 
    ? (lang === 'hi' ? 'शुभ दोपहर' : 'Good Afternoon')
    : (lang === 'hi' ? 'शुभ संध्या' : 'Good Evening');

  const temp = weather?.current?.temperatureC != null ? Math.round(weather.current.temperatureC) : 28;
  const humidity = weather?.current?.relativeHumidityPct != null ? Math.round(weather.current.relativeHumidityPct) : 76;
  const rainMm = weather?.current?.precipitationMm != null ? weather.current.precipitationMm : 0;
  const windKph = weather?.current?.windSpeedKmh != null ? Math.round(weather.current.windSpeedKmh) : 11;

  const rainLabel = rainMm === 0 
    ? (lang === 'hi' ? 'वर्षा नहीं (0mm)' : 'No Rain') 
    : rainMm < 2.5 
    ? (lang === 'hi' ? 'हल्की बारिश' : 'Light Rain') 
    : (lang === 'hi' ? 'मध्यम बारिश' : 'Rain Predicted');

  // Health assessment determination
  let healthScore = 94;
  let statusKey = lang === 'hi' ? 'फसल पूर्ण स्वस्थ व सुरक्षित' : 'Crop Healthy & Optimal';
  let statusDetail = lang === 'hi' 
    ? 'वर्तमान में कोई कीट या फफूंद प्रकोप नहीं है। पत्तियां पूर्ण स्वस्थ हैं।' 
    : 'No active fungal or pest stress detected. Photosynthetic vigor is high.';
  let statusTone: 'healthy' | 'attention' | 'urgent' = 'healthy';
  let StatusIcon = ShieldCheck;

  if (recentScan?.status === 'flagged' || recentScan?.priority === 'high' || risk?.riskLevel === 'high') {
    healthScore = 58;
    statusKey = recentScan?.diagnoses?.[0]?.disease_id || (lang === 'hi' ? 'त्वरित उपचार आवश्यक' : 'Action Required');
    statusDetail = lang === 'hi' 
      ? 'फसल में रोग के लक्षण पाए गए हैं। तुरंत सुझाई गई खुराक का छिड़काव करें।' 
      : 'Symptoms observed on leaves. Review IPM advisory & recommended treatment.';
    statusTone = 'urgent';
    StatusIcon = ShieldAlert;
  } else if (risk?.riskLevel === 'moderate') {
    healthScore = 78;
    statusKey = lang === 'hi' ? 'सावधानी बरतें (मध्यम जोखिम)' : 'Moderate Outbreak Risk';
    statusDetail = lang === 'hi' 
      ? 'आसपास के खेतों में मौसम अनुकूल होने से कीट प्रकोप का अंदेशा है।' 
      : 'Humid microclimate favorable for early blight/pest migration.';
    statusTone = 'attention';
    StatusIcon = AlertTriangle;
  }

  // Match visual photo to actual health state: use healthy field photo unless an active scan/alert exists
  const isHealthyFieldView = statusTone === 'healthy' && !recentScan;
  const fallbackCropImage = isHealthyFieldView ? '/images/hero-farmer.jpg' : getCropFallbackImage(rawCropName);

  const getRecentCropImage = () => {
    const scanImg = recentScan?.images?.[0]?.storage_path;
    if (scanImg && (scanImg.startsWith('data:') || scanImg.startsWith('/'))) {
      return scanImg;
    }
    const obsImg = latestObservation?.images?.[0]?.storage_path;
    if (obsImg && (obsImg.startsWith('data:') || obsImg.startsWith('/'))) {
      return obsImg;
    }
    return fallbackCropImage;
  };

  const cropImageUrl = getRecentCropImage();

  // 1-Tap Camera Scan Flow
  const handleTriggerCameraScan = () => {
    // Scroll down to the scanner section
    const el = document.getElementById('scanner-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      onNavigate('report');
    }
    // Directly trigger file / camera input dialog
    heroCameraInputRef.current?.click();
  };

  const handleHeroFileCaptured = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const scanEvent = new CustomEvent<File>('crophealth-direct-scan', { detail: file });
      window.dispatchEvent(scanEvent);

      const el = document.getElementById('scanner-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (heroCameraInputRef.current) heroCameraInputRef.current.value = '';
  };

  // 1-TAP DIRECT VOICE MIC ACTIVATION (सीधा माइक शुरू हो)
  const getSpeechLang = () => {
    switch (lang) {
      case 'hi': return 'hi-IN';
      case 'mr': return 'mr-IN';
      case 'te': return 'te-IN';
      case 'ta': return 'ta-IN';
      case 'gu': return 'gu-IN';
      case 'pa': return 'pa-IN';
      case 'bn': return 'bn-IN';
      default: return 'en-IN';
    }
  };

  const handleDirectMicQuery = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      // Browser doesn't support Web Speech API -> fallback to opening AI assistant
      window.dispatchEvent(new CustomEvent('open-ai-crop-doctor', {
        detail: { voice: true }
      }));
      return;
    }

    // Toggle off if already listening
    if (isVoiceListening) {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch {}
      }
      setIsVoiceListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = getSpeechLang();

      let finalTranscript = '';

      recognition.onstart = () => {
        setIsVoiceListening(true);
        setVoiceFeedback(
          lang === 'hi' 
            ? '🎙️ सुन रहे हैं... अपनी फसल की समस्या बोलें' 
            : lang === 'mr' 
            ? '🎙️ ऐकत आहोत... बोला' 
            : '🎙️ Listening... Speak your crop problem'
        );
      };

      recognition.onresult = (event: any) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const trans = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += trans;
          } else {
            interim += trans;
          }
        }
        const spoken = (finalTranscript || interim).trim();
        if (spoken) {
          setVoiceFeedback(`🗣️ "${spoken}"`);
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsVoiceListening(false);
        if (event.error === 'not-allowed') {
          setVoiceFeedback(lang === 'hi' ? 'माइक अनुमति दें' : 'Please allow mic permission');
        } else {
          setVoiceFeedback(lang === 'hi' ? 'आवाज़ पहचान में त्रुटि, पुनः प्रयास करें' : 'Could not hear, please retry');
        }
        if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
        feedbackTimerRef.current = setTimeout(() => setVoiceFeedback(null), 3000);
      };

      recognition.onend = () => {
        setIsVoiceListening(false);
        const spoken = finalTranscript.trim();
        if (spoken) {
          setVoiceFeedback(lang === 'hi' ? '✓ प्रश्न भेजा जा रहा है...' : '✓ Sending query to AI...');
          setTimeout(() => {
            setVoiceFeedback(null);
            // Open AICropDoctor and automatically ask Gemini!
            window.dispatchEvent(new CustomEvent('open-ai-crop-doctor', {
              detail: { query: spoken, autoSend: true, voice: true }
            }));
          }, 500);
        } else {
          if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
          feedbackTimerRef.current = setTimeout(() => setVoiceFeedback(null), 2000);
        }
      };

      recognition.start();
    } catch (err) {
      console.error('Failed to start microphone speech:', err);
      setIsVoiceListening(false);
      window.dispatchEvent(new CustomEvent('open-ai-crop-doctor', {
        detail: { voice: true }
      }));
    }
  };

  const isSafeSpray = humidity < 85 && windKph < 15 && rainMm < 1.0;

  // Dynamic Lifecycle Stages depending on crop
  const getCropStages = (cName: string) => {
    const c = cName.toLowerCase();
    if (c.includes('tomato') || c.includes('टमाटर')) {
      return [
        { label: lang === 'hi' ? '1. पौध/रोपणी' : '1. Transplant', done: true },
        { label: lang === 'hi' ? '2. वानस्पतिक' : '2. Vegetative', done: true },
        { label: lang === 'hi' ? '3. फल विकास' : '3. Fruiting', active: true },
        { label: lang === 'hi' ? '4. तुड़ाई' : '4. Harvest', future: true },
      ];
    }
    if (c.includes('rice') || c.includes('धान') || c.includes('भात')) {
      return [
        { label: lang === 'hi' ? '1. रोपाई' : '1. Nursery', done: true },
        { label: lang === 'hi' ? '2. कल्ले फूटना' : '2. Tillering', done: true },
        { label: lang === 'hi' ? '3. बाली निकलना' : '3. Panicle', active: true },
        { label: lang === 'hi' ? '4. कटाई' : '4. Harvest', future: true },
      ];
    }
    if (c.includes('soybean') || c.includes('सोयाबीन')) {
      return [
        { label: lang === 'hi' ? '1. अंकुरण' : '1. Emergence', done: true },
        { label: lang === 'hi' ? '2. वानस्पतिक' : '2. Vegetative', done: true },
        { label: lang === 'hi' ? '3. फली विकास' : '3. Pod Stage', active: true },
        { label: lang === 'hi' ? '4. कटाई' : '4. Harvest', future: true },
      ];
    }
    // Default / Cotton
    return [
      { label: lang === 'hi' ? '1. बुवाई' : '1. Sowing', done: true },
      { label: lang === 'hi' ? '2. वानस्पतिक' : '2. Vegetative', done: true },
      { label: lang === 'hi' ? '3. फूल व गूलर' : '3. Flowering & Boll', active: true },
      { label: lang === 'hi' ? '4. चुनाई' : '4. Harvest', future: true },
    ];
  };

  const stages = getCropStages(rawCropName);

  return (
    <section 
      aria-label="Farm Overview & Hero Command Center"
      className="relative w-full bg-gradient-to-b from-[#dbeae2] via-[#e6f0ea] to-[#edf2ee] border-b border-emerald-900/10"
    >
      {/* Subtle Ambient Hero Highlight */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
      {/* Hidden Camera / File Input for 1-Tap Direct Scan */}
      <input
        ref={heroCameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleHeroFileCaptured}
      />

      <div className="relative space-y-6 sm:space-y-7">

        {/* ============================================================= */}
        {/* 1. TOP UNIFIED COMMAND BAR (OPEN HAIRLINE STRIP)             */}
        {/* ============================================================= */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-emerald-900/10">
          
          {/* Greeting & Farmer Identity */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-800 to-teal-700 ring-1 ring-emerald-950/15 text-white flex items-center justify-center flex-shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_2px_8px_rgba(6,78,59,0.18)]">
              <Sprout className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <div className="text-xs font-semibold text-stone-500 flex items-center gap-1.5">
                <span>{greeting}, {farmerName || (lang === 'hi' ? 'किसान मित्र' : 'Kisan Mitra')}</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </div>
              <div className="text-sm font-black text-stone-900 flex items-center gap-1.5 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
                <span className="truncate">{district}, {state} · {farmArea} {t('home_acres') || 'Acres'}</span>
              </div>
            </div>
          </div>

          {/* Interactive Plot Switcher Pill */}
          <div className="relative flex-shrink-0" ref={farmDropdownRef}>
            <button
              type="button"
              onClick={() => setFarmDropdownOpen(!farmDropdownOpen)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/95 hover:bg-white ring-1 ring-stone-900/[0.08] hover:ring-emerald-700/25 text-stone-800 text-xs font-bold shadow-2xs transition-all group"
              aria-haspopup="menu"
              aria-expanded={farmDropdownOpen}
              title="Click to Switch Farm Plot"
            >
              <Tractor className="w-3.5 h-3.5 text-emerald-700" />
              <span className="truncate max-w-[140px] font-black">{farmName}</span>
              <span className="text-[10px] bg-emerald-50 text-emerald-800 ring-1 ring-emerald-700/15 px-1.5 py-0.5 rounded font-bold">
                {cropName}
              </span>
              <ChevronDown className={`w-3.5 h-3.5 text-stone-400 transition-transform duration-200 ${farmDropdownOpen ? 'rotate-180 text-emerald-700' : ''}`} />
            </button>

            {farmDropdownOpen && (
              <div className="absolute right-0 sm:left-auto top-full mt-2 w-72 bg-white rounded-2xl shadow-[0_18px_42px_-10px_rgba(15,23,42,0.18)] border border-stone-900/[0.08] p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-stone-400 border-b border-stone-900/[0.06] flex items-center justify-between">
                  <span>{lang === 'hi' ? 'पंजीकृत खेत (Plots)' : 'Registered Farm Plots'}</span>
                  <span className="text-emerald-700 font-bold">{allFarms.length}</span>
                </div>
                <div className="py-1 space-y-1 max-h-60 overflow-y-auto overscroll-contain">
                  {allFarms.map((farm) => {
                    const isSelected = activeFarm?.id === farm.id;
                    const fCropName = getLocalizedCropName(farm.crop?.name, lang);
                    return (
                      <button
                        key={farm.id}
                        type="button"
                        onClick={() => {
                          setActiveFarm(farm as any);
                          setFarmDropdownOpen(false);
                        }}
                        className={`w-full text-left p-2.5 rounded-xl transition-all flex items-center justify-between text-xs ${
                          isSelected 
                            ? 'bg-emerald-50 text-emerald-950 font-bold border border-emerald-200/80' 
                            : 'hover:bg-stone-50 text-stone-800'
                        }`}
                      >
                        <div className="truncate">
                          <div className="font-black truncate">{farm.farm_name}</div>
                          <div className="text-[10.5px] text-stone-500 mt-0.5">{fCropName} · {farm.area_acres} {t('home_acres') || 'Acres'} ({farm.district})</div>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-emerald-700 flex-shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {onOpenOnboarding && (
                  <div className="pt-1.5 border-t border-stone-100 mt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setFarmDropdownOpen(false);
                        onOpenOnboarding();
                      }}
                      className="w-full py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100/80 text-emerald-900 font-black text-xs transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>{lang === 'hi' ? 'नया खेत जोड़ें' : 'Add New Farm Plot'}</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>

        {/* ============================================================= */}
        {/* 2. MAIN GRID: CROP PASSPORT (LEFT) + VISUAL EVIDENCE (RIGHT)  */}
        {/* ============================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">

          {/* LEFT: Clean Crop Passport & Primary Actions */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Eyebrow & Crop Heading */}
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold text-emerald-900 bg-emerald-950/[0.045] px-3 py-1 rounded-full ring-1 ring-emerald-700/15">
                <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                <span>{lang === 'hi' ? 'डिजिटल फसल स्वास्थ्य पासपोर्ट' : 'Digital Crop Health Passport'}</span>
                <span className="text-emerald-400">·</span>
                <span className="text-emerald-700 flex items-center gap-1 font-semibold">
                  <Wifi className="w-3 h-3" />
                  {lang === 'hi' ? 'ऑफलाइन सुरक्षित' : 'Offline Ready'}
                </span>
              </div>
              
              <div className="flex items-baseline gap-3 flex-wrap">
                <h1 className="text-3xl sm:text-5xl font-black text-stone-900 tracking-tight leading-none">
                  {cropName}
                </h1>
                <span className="px-3 py-1 rounded-full bg-stone-900/[0.04] text-stone-700 text-xs font-bold ring-1 ring-stone-900/[0.07]">
                  {cropVariety}
                </span>
              </div>
            </div>

            {/* Minimal Growth Stage Progress */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-stone-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{lang === 'hi' ? 'विकास अवस्था' : 'Growth Stage'}</span>
                </span>
                <span className="text-emerald-800 font-black">{cropStage}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {stages.map((st, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className={`h-1.5 rounded-full transition-all ${
                      st.done 
                        ? 'bg-emerald-700' 
                        : st.active 
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-500' 
                        : 'bg-stone-900/[0.08]'
                    }`} />
                    <div className={`text-[11px] truncate ${
                      st.active ? 'text-emerald-900 font-black' : st.done ? 'text-stone-600 font-semibold' : 'text-stone-400 font-medium'
                    }`}>
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Open-air Health Status Summary (Hairline Accent instead of Box) */}
            <div 
              role="status" 
              className={`pl-4 py-1 border-l-[3px] transition-all ${
                statusTone === 'urgent' 
                  ? 'border-rose-600 text-rose-950' 
                  : statusTone === 'attention' 
                  ? 'border-amber-500 text-amber-950' 
                  : 'border-emerald-600 text-stone-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`px-2.5 py-1 rounded-lg text-xs font-black text-white flex-shrink-0 shadow-2xs ${
                  statusTone === 'urgent' 
                    ? 'bg-rose-600' 
                    : statusTone === 'attention' 
                    ? 'bg-amber-600' 
                    : 'bg-emerald-700'
                }`}>
                  {healthScore}% Health
                </span>
                <div className="font-extrabold text-sm sm:text-base truncate">
                  {statusKey}
                </div>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 mt-1 font-medium leading-relaxed">
                {statusDetail}
              </p>
            </div>

            {/* Action Hierarchy: Primary Scan + Voice (Side-by-side on mobile & desktop) */}
            <div className="space-y-3">
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 sm:gap-2.5">
                <button
                  type="button"
                  onClick={handleTriggerCameraScan}
                  className="px-3 sm:px-6 py-3 sm:py-3.5 min-h-[46px] rounded-2xl bg-gradient-to-r from-emerald-800 via-emerald-800 to-teal-800 hover:from-emerald-900 hover:to-teal-900 text-white font-black text-xs sm:text-base ring-1 ring-emerald-950/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_20px_-6px_rgba(6,78,59,0.34)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_12px_26px_-6px_rgba(6,78,59,0.42)] transition-all flex items-center justify-center gap-1.5 sm:gap-2.5 active:scale-[0.98] group min-w-0"
                >
                  <Camera className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.3] flex-shrink-0" />
                  <span className="truncate">{lang === 'hi' ? 'फसल स्कैन करें' : 'Scan Crop Leaf'}</span>
                  <ArrowDown className="hidden sm:block w-4 h-4 opacity-75 group-hover:translate-y-0.5 transition-transform flex-shrink-0" />
                </button>

                <div className="relative min-w-0">
                  <button
                    id="tour-voice-btn"
                    type="button"
                    onClick={handleDirectMicQuery}
                    className={`w-full sm:w-auto px-3 sm:px-5 py-3 sm:py-3.5 min-h-[46px] rounded-2xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 sm:gap-2.5 active:scale-[0.98] select-none cursor-pointer min-w-0 ${
                      isVoiceListening
                        ? 'bg-rose-600 text-white ring-4 ring-rose-400/35 shadow-lg animate-pulse'
                        : 'bg-white hover:bg-emerald-50/40 ring-1 ring-stone-900/[0.08] hover:ring-emerald-600/35 text-stone-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_8px_-2px_rgba(15,23,42,0.06)]'
                    }`}
                    title={isVoiceListening ? 'बोलना बंद करें (Stop listening)' : 'माइक से बोलकर पूछें (Voice Query)'}
                  >
                    <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                      isVoiceListening ? 'bg-white text-rose-600' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      <Mic className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[2.4]" />
                    </div>

                    {isVoiceListening ? (
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="font-black text-white text-[11px] sm:text-sm truncate">
                          {lang === 'hi' ? 'सुन रहे हैं...' : 'Listening...'}
                        </span>
                        <div className="flex items-center gap-0.5 h-3.5 flex-shrink-0">
                          <span className="w-0.5 bg-white rounded-full animate-soundwave-1" />
                          <span className="w-0.5 bg-white rounded-full animate-soundwave-2" />
                          <span className="w-0.5 bg-white rounded-full animate-soundwave-3" />
                          <span className="w-0.5 bg-white rounded-full animate-soundwave-4" />
                          <span className="w-0.5 bg-white rounded-full animate-soundwave-5" />
                        </div>
                      </div>
                    ) : (
                      <span className="truncate">{lang === 'hi' ? 'बोलकर पूछें' : lang === 'mr' ? 'बोलून विचारा' : 'Ask by Voice'}</span>
                    )}
                  </button>

                  {voiceFeedback && (
                    <div className="absolute bottom-full mb-2 right-0 sm:right-auto sm:left-0 z-50 px-3 py-1.5 rounded-xl bg-stone-900/95 backdrop-blur-md text-white text-xs font-bold shadow-xl border border-stone-700/60 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2 duration-150 pointer-events-none whitespace-nowrap">
                      <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping inline-block" />
                      <span>{voiceFeedback}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Clean Subtle Utility Links */}
              <div className="flex items-center gap-4 flex-wrap text-xs pt-0.5">
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent('open-crop-emergency'))}
                  className="text-rose-700 hover:text-rose-900 font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <AlertOctagon className="w-3.5 h-3.5 text-rose-600" />
                  <span>{lang === 'hi' ? 'आपातकालीन सहायता (24h)' : lang === 'mr' ? 'आपत्कालीन मदत (24h)' : '24h Emergency First-Aid'}</span>
                </button>
                <span className="text-stone-300">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate('medical-map')}
                  className="text-stone-600 hover:text-emerald-800 font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{lang === 'hi' ? 'कृषि केंद्र' : lang === 'mr' ? 'कृषी केंद्रे' : 'Nearby Agro Stores'}</span>
                </button>
                <span className="text-stone-300">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate('history')}
                  className="text-stone-600 hover:text-emerald-800 font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Clock className="w-3.5 h-3.5 text-stone-400" />
                  <span>{lang === 'hi' ? 'जांच इतिहास' : lang === 'mr' ? 'तपासणी इतिहास' : 'Scan History'}</span>
                </button>
                <span className="text-stone-300">·</span>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent('open-sih-jury-tour'))}
                  className="text-emerald-800 hover:text-emerald-950 font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{lang === 'hi' ? 'प्लेटफ़ॉर्म टूर (Demo)' : lang === 'mr' ? 'प्लॅटफॉर्म टूर' : 'Platform Tour'}</span>
                </button>
              </div>
            </div>

          </div>

          {/* RIGHT: Crisp Visual Crop Card (Unboxed bottom scrim + matched health visual) */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl premium-bezel ring-1 ring-black/15 shadow-[0_22px_50px_-14px_rgba(6,78,59,0.28)] hover:shadow-[0_26px_56px_-14px_rgba(6,78,59,0.34)] transition-all duration-300 relative overflow-hidden flex flex-col justify-between min-h-[340px] lg:min-h-[400px] group bg-stone-950">
              
              {/* Real Farmland / Crop Photo with guaranteed fallback */}
              <img 
                src={cropImageUrl} 
                alt={cropName}
                onError={(e) => {
                  const imgEl = e.currentTarget as HTMLImageElement;
                  if (!imgEl.dataset.fallbackApplied) {
                    imgEl.dataset.fallbackApplied = '1';
                    imgEl.src = fallbackCropImage;
                  }
                }}
                className={`absolute inset-0 w-full h-full object-cover ${isHealthyFieldView ? 'object-top' : 'object-center'} group-hover:scale-105 transition-transform duration-700`} 
              />

              {/* Top & Seamless Bottom Editorial Scrim */}
              <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-stone-950/55 to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-stone-950/95 via-stone-950/65 to-transparent pointer-events-none" />

              {/* Top Badges */}
              <div className="flex items-center justify-between p-4 z-10">
                <span className="text-[11px] font-bold text-white flex items-center gap-1.5 bg-stone-950/60 backdrop-blur-md px-3 py-1 rounded-full ring-1 ring-white/20">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{lang === 'hi' ? 'ICAR सत्यापित' : 'ICAR Verified'}</span>
                </span>

                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stone-950/60 backdrop-blur-md ring-1 ring-white/20 text-[10.5px] font-bold text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Bhuvan GIS</span>
                </div>
              </div>

              {/* Clean Flush Telemetry Footer (No Inner Floating Box) */}
              <div className="px-5 pb-5 pt-10 z-10">
                <div className="min-w-0">
                  <h3 className="text-lg font-black text-white tracking-tight truncate drop-shadow-sm">
                    {cropName} · {cropVariety}
                  </h3>
                  <div className={`text-xs font-bold flex items-center gap-1.5 mt-0.5 ${
                    statusTone === 'urgent'
                      ? 'text-rose-300'
                      : statusTone === 'attention'
                      ? 'text-amber-300'
                      : 'text-emerald-300'
                  }`}>
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${
                      statusTone === 'urgent'
                        ? 'bg-rose-400 animate-pulse'
                        : statusTone === 'attention'
                        ? 'bg-amber-400'
                        : 'bg-emerald-400'
                    }`} />
                    <span className="truncate">{recentDiseaseName}</span>
                  </div>
                </div>

                <div className="pt-2.5 mt-3 border-t border-white/15 flex items-center justify-between text-[11px] text-stone-200 font-medium">
                  <span>NDVI: <strong className="text-white">0.82</strong> ({lang === 'hi' ? 'स्वस्थ' : 'Optimal'})</span>
                  <span>{lang === 'hi' ? 'मिट्टी नमी:' : 'Soil Moisture:'} <strong className="text-white">38%</strong></span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* ============================================================= */}
        {/* 3. OPEN-AIR MICROCLIMATE BAR (HAIRLINE DIVIDED)               */}
        {/* ============================================================= */}
        <div className="pt-5 border-t border-emerald-900/10">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Sun className="w-4 h-4 text-amber-600 stroke-[2.2]" />
              <span className="text-xs font-extrabold text-stone-700 tracking-wider uppercase">
                {lang === 'hi' ? 'खेत का आज का मौसम' : 'Field Microclimate'}
              </span>
            </div>
            
            <button
              type="button"
              onClick={() => onNavigate('weather')}
              className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 transition-colors group"
            >
              <span>{lang === 'hi' ? '7-दिवसीय पूर्वानुमान' : '7-Day Forecast'}</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-0 sm:divide-x divide-emerald-900/10 py-1.5">
            
            <div className="sm:pr-6 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/[0.09] ring-1 ring-amber-600/15 text-amber-700 flex items-center justify-center flex-shrink-0">
                <Thermometer className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div className="min-w-0">
                <div className="text-lg font-black text-stone-900 leading-none tabular-nums">{temp}°C</div>
                <div className="text-[11px] text-stone-500 font-semibold mt-1 truncate">
                  {lang === 'hi' ? 'तापमान' : 'Temperature'}
                </div>
              </div>
            </div>

            <div className="sm:px-6 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-sky-500/[0.09] ring-1 ring-sky-600/15 text-sky-700 flex items-center justify-center flex-shrink-0">
                <Droplets className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div className="min-w-0">
                <div className="text-lg font-black text-stone-900 leading-none tabular-nums">{humidity}%</div>
                <div className="text-[11px] text-stone-500 font-semibold mt-1 truncate">
                  {lang === 'hi' ? 'नमी' : 'Humidity'}
                </div>
              </div>
            </div>

            <div className="sm:px-6 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-500/[0.09] ring-1 ring-blue-600/15 text-blue-700 flex items-center justify-center flex-shrink-0">
                <CloudRain className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div className="min-w-0">
                <div className="text-lg font-black text-stone-900 leading-none truncate">{rainLabel}</div>
                <div className="text-[11px] text-stone-500 font-semibold mt-1 truncate">
                  {lang === 'hi' ? 'वर्षा स्थिति' : 'Rain Status'}
                </div>
              </div>
            </div>

            <div className="sm:pl-6 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-500/[0.09] ring-1 ring-teal-600/15 text-teal-700 flex items-center justify-center flex-shrink-0">
                <Wind className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div className="min-w-0">
                <div className="text-lg font-black text-stone-900 leading-none tabular-nums">
                  {windKph} {lang === 'hi' ? 'किमी/घं' : 'km/h'}
                </div>
                <div className="text-[11px] text-stone-500 font-semibold mt-1 truncate">
                  {lang === 'hi' ? 'हवा की गति' : 'Wind Speed'}
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
      </div>
    </section>
  );
}