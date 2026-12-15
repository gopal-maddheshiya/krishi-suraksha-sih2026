import { useState, useEffect } from 'react';
import {
  Sprout, MapPin, Navigation, Check, ChevronRight,
  ArrowLeft, Sparkles, Loader2, Leaf, X,
  Lock, User, KeyRound, LogIn, AlertCircle, UserPlus
} from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { PAN_INDIA_STATES, LocationService } from '@/services/LocationService';
import { FarmService } from '@/services/FarmService';
import { AuthService, type UserProfile } from '@/services/AuthService';
import type { GeoLocation } from '@/services/types';

import { useFarmContext } from '@/contexts/FarmContext';

const CROP_QUICK_OPTIONS = [
  { id: 'Cotton', emoji: '🧶', hi: 'कपास', mr: 'कापूस' },
  { id: 'Tomato', emoji: '🍅', hi: 'टमाटर', mr: 'टोमॅटो' },
  { id: 'Rice', emoji: '🌾', hi: 'धान', mr: 'भात' },
  { id: 'Soybean', emoji: '🌱', hi: 'सोयाबीन', mr: 'सोयाबीन' },
  { id: 'Wheat', emoji: '🌿', hi: 'गेहूं', mr: 'गहू' },
  { id: 'Maize', emoji: '🌽', hi: 'मक्का', mr: 'मका' },
  { id: 'Grapes', emoji: '🍇', hi: 'अंगूर', mr: 'द्राक्षे' },
  { id: 'Sugarcane', emoji: '🎋', hi: 'गन्ना', mr: 'ऊस' },
];

interface FarmerOnboardingModalProps {
  isOpen: boolean;
  onComplete: () => void;
}

export default function FarmerOnboardingModal({ isOpen, onComplete }: FarmerOnboardingModalProps) {
  const { lang } = useLang();
  const { setCurrentUser: setGlobalCurrentUser, setActiveFarm: setGlobalActiveFarm } = useFarmContext();
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Step 1: Auth State
  const [authSubView, setAuthSubView] = useState<'login' | 'signup' | 'forgot_password'>('signup');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [recoveryKey, setRecoveryKey] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetSuccessMessage, setResetSuccessMessage] = useState<string | null>(null);
  const [fullName, setFullName] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  // Step 2: Location State
  const [selectedStateCode, setSelectedStateCode] = useState('MH');
  const [selectedDistrictId, setSelectedDistrictId] = useState('mh_pune');
  const [selectedTaluka] = useState('Haveli');
  const [loadingGps, setLoadingGps] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [detectedLocation, setDetectedLocation] = useState<GeoLocation | null>(null);

  // Step 3: Farm State
  const [farmName, setFarmName] = useState('Main Farm');
  const [farmAreaAcres, setFarmAreaAcres] = useState('2.5');
  const [soilType] = useState('Black Cotton');
  const [irrigationType, setIrrigationType] = useState('Drip Irrigation');

  // Step 4: Crop State
  const [selectedCropName, setSelectedCropName] = useState('Cotton');
  const [variety, setVariety] = useState('Bt Cotton');
  const [sowingDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [cropStage, setCropStage] = useState('Flowering Stage');

  // Check if user already logged in -> Skip Step 1 directly to Step 2/Farm config
  useEffect(() => {
    AuthService.getCurrentUser().then((user) => {
      if (user) {
        setCurrentUser(user);
        setGlobalCurrentUser(user);
        setFullName(user.fullName || '');
        if (user.phone) setPhone(user.phone);
        setStep(2);
      }
    });
  }, [isOpen, setGlobalCurrentUser]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleDismissOnboarding();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!isOpen) return null;

  const currentState = PAN_INDIA_STATES.find((s) => s.code === selectedStateCode) || PAN_INDIA_STATES[0];

  const handleDismissOnboarding = () => {
    localStorage.setItem('crophealth_onboarded', 'true');
    localStorage.setItem('kisanSarthi_onboarded', 'true');
    onComplete();
  };

  // Auth Handler: Farmer Sign Up
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError(null);

    if (password !== confirmPassword) {
      setAuthError('पासवर्ड और पुष्टि पासवर्ड मेल नहीं खाते (Passwords do not match).');
      setAuthLoading(false);
      return;
    }

    try {
      const user = await AuthService.signUpWithPhone(fullName, phone, password);
      setCurrentUser(user);
      setGlobalCurrentUser(user);
      setStep(2); // Proceed to location
    } catch (err: any) {
      setAuthError(err.message || 'खाता निर्माण विफल रहा (Sign up failed).');
    } finally {
      setAuthLoading(false);
    }
  };

  // Auth Handler: Farmer Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError(null);
    try {
      const user = await AuthService.loginWithPhone(phone, password);
      setCurrentUser(user);
      setGlobalCurrentUser(user);
      setStep(2); // Proceed to location
    } catch (err: any) {
      setAuthError(err.message || 'लॉगिन विफल रहा (Authentication failed).');
    } finally {
      setAuthLoading(false);
    }
  };

  // Auth Handler: Master Key Password Reset (SIH2026)
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError(null);
    setResetSuccessMessage(null);
    try {
      const res = await AuthService.resetPasswordWithKey(phone, recoveryKey, newPassword);
      setResetSuccessMessage(res.message);
      setPassword(newPassword);
      setTimeout(() => {
        setAuthSubView('login');
        setResetSuccessMessage(null);
      }, 2000);
    } catch (err: any) {
      setAuthError(err.message || 'पासवर्ड रीसेट विफल (Password reset failed).');
    } finally {
      setAuthLoading(false);
    }
  };

  // Auth Handler: Google OAuth
  const handleGoogleLogin = async () => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await AuthService.loginWithGoogle();
    } catch (err: any) {
      setAuthError(err.message || 'Google Sign-In failed.');
      setAuthLoading(false);
    }
  };

  // Skip / Fast Guest Access
  const handleGuestAccess = () => {
    const guestUser: UserProfile = {
      id: `farmer_${Date.now()}`,
      fullName: fullName || 'Kisan Mitra',
      phone: phone || '9876543210',
      role: 'farmer',
      preferredLanguage: lang,
    };
    setCurrentUser(guestUser);
    setGlobalCurrentUser(guestUser);
    setStep(2);
  };

  // GPS Detection Handler
  const handleDetectGPS = async () => {
    setLoadingGps(true);
    setGpsError(null);
    try {
      const loc = await LocationService.requestDeviceGPS();
      setDetectedLocation(loc);
      const matchedState = PAN_INDIA_STATES.find((s) => s.name.toLowerCase() === loc.state.toLowerCase());
      if (matchedState) {
        setSelectedStateCode(matchedState.code);
        const matchedDist = matchedState.districts.find((d) => d.name.toLowerCase() === loc.district.toLowerCase());
        if (matchedDist) setSelectedDistrictId(matchedDist.id);
      }
    } catch (err) {
      setGpsError(err instanceof Error ? err.message : 'GPS detection failed.');
    } finally {
      setLoadingGps(false);
    }
  };

  // Finalize & Persist to Supabase Database
  const handleFinishOnboarding = async () => {
    setAuthLoading(true);
    try {
      const activeLoc = detectedLocation || LocationService.setLocationByDistrictId(selectedStateCode, selectedDistrictId, selectedTaluka);
      const farmerId = currentUser?.id || `farmer_${Date.now()}`;

      // 1. Persist Farm in Supabase
      let databaseFarmId = `farm_${Date.now()}`;
      try {
        const farmPayload = {
          farmer_id: farmerId,
          farm_name: farmName || 'Main Farm',
          state: activeLoc.state,
          district: activeLoc.district,
          taluka: activeLoc.taluka,
          village: activeLoc.village || 'Gram Panchayat',
          latitude: activeLoc.latitude,
          longitude: activeLoc.longitude,
          area_acres: parseFloat(farmAreaAcres) || 2.5,
          soil_type: soilType,
          irrigation_type: irrigationType,
        };
        const created = await FarmService.createFarm(farmPayload);
        if (created) databaseFarmId = created.id;
      } catch (dbErr) {
        console.warn('Database farm insert warning (offline fallback active):', dbErr);
      }

      // 2. Local State Sync & Context Update
      const savedFarm = {
        id: databaseFarmId,
        farm_name: farmName || 'Main Farm',
        state: activeLoc.state,
        district: activeLoc.district,
        taluka: activeLoc.taluka,
        village: activeLoc.village || 'Gram Panchayat',
        latitude: activeLoc.latitude,
        longitude: activeLoc.longitude,
        area_acres: parseFloat(farmAreaAcres) || 2.5,
        soil_type: soilType,
        irrigation_type: irrigationType,
        crop: {
          name: selectedCropName,
          variety: variety,
          sowing_date: sowingDate,
          stage: cropStage,
        },
      };

      setGlobalActiveFarm(savedFarm);
      if (currentUser) setGlobalCurrentUser(currentUser);
      localStorage.setItem('crophealth_active_farm', JSON.stringify(savedFarm));
      localStorage.setItem('crophealth_onboarded', 'true');
      localStorage.setItem('kisanSarthi_onboarded', 'true');
      onComplete();
    } finally {
      setAuthLoading(false);
    }
  };

  const stepLabels = [
    { id: 1, label: lang === 'hi' ? 'खाता' : lang === 'mr' ? 'खाते' : 'Account' },
    { id: 2, label: lang === 'hi' ? 'स्थान' : lang === 'mr' ? 'ठिकाण' : 'Location' },
    { id: 3, label: lang === 'hi' ? 'खेत' : lang === 'mr' ? 'शेत' : 'Farm' },
    { id: 4, label: lang === 'hi' ? 'फसल' : lang === 'mr' ? 'पीक' : 'Crop' },
  ];

  const inputCls =
    'w-full py-2.5 rounded-2xl bg-white ring-1 ring-stone-900/[0.1] focus:ring-2 focus:ring-emerald-700/40 focus:outline-none text-xs sm:text-sm font-bold text-stone-900 placeholder:text-stone-400 placeholder:font-medium transition-all';

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={handleDismissOnboarding}
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-5 bg-stone-950/65 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-xl rounded-3xl shadow-[0_32px_90px_-16px_rgba(4,47,36,0.45)] ring-1 ring-emerald-950/15 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
      >

        {/* Top Atmospheric Botanical Header + 4-Step Progress Track */}
        <div className="relative bg-gradient-to-br from-[#061e17] via-[#0b2c23] to-[#08221b] text-white px-5 py-5 sm:px-7 sm:py-6 overflow-hidden">
          <div className="absolute -top-20 -right-16 w-52 h-52 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none" />

          <div className="relative flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-400 to-teal-300 text-stone-950 flex items-center justify-center flex-shrink-0 shadow-[0_6px_18px_rgba(52,211,153,0.3)] ring-1 ring-white/30">
                <Leaf className="w-5.5 h-5.5 stroke-[2.4]" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-300">
                  <Sparkles className="w-3 h-3" />
                  <span>{lang === 'hi' ? 'किसानसारथी डिजिटल पासपोर्ट' : 'KisanSarthi Digital Setup'}</span>
                </div>
                <h2 className="font-black text-lg sm:text-xl tracking-tight text-white leading-snug">
                  {lang === 'hi' ? 'किसान पंजीकरण एवं खेत सेटअप' : lang === 'mr' ? 'शेतकरी नोंदणी व शेत सेटअप' : 'Farmer Portal & Farm Setup'}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDismissOnboarding}
              aria-label="Close setup modal"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 ring-1 ring-white/15 text-emerald-100 hover:text-white flex items-center justify-center transition-all flex-shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive 4-Step Progress Bar */}
          <div className="relative grid grid-cols-4 gap-2 mt-4 pt-4 border-t border-white/10">
            {stepLabels.map((s) => {
              const isDone = step > s.id;
              const isCurrent = step === s.id;
              return (
                <div key={s.id} className="space-y-1.5">
                  <div className={`h-1.5 rounded-full transition-all duration-300 ${
                    isDone ? 'bg-emerald-400' : isCurrent ? 'bg-gradient-to-r from-emerald-300 to-teal-200' : 'bg-white/15'
                  }`} />
                  <div className={`text-[10.5px] font-bold flex items-center gap-1 truncate ${
                    isCurrent ? 'text-white' : isDone ? 'text-emerald-300' : 'text-emerald-100/45'
                  }`}>
                    {isDone ? <Check className="w-3 h-3 text-emerald-300 flex-shrink-0" /> : <span>{s.id}.</span>}
                    <span className="truncate">{s.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 bg-[#f6f9f7] overflow-y-auto overscroll-contain flex-1 space-y-5">

          {/* ================================================================= */}
          {/* STEP 1: AUTHENTICATION (SIGN UP VS LOGIN TABS + GOOGLE + GUEST)   */}
          {/* ================================================================= */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-150">

              {/* Segmented Pill Switcher */}
              {authSubView !== 'forgot_password' && (
                <div className="grid grid-cols-2 p-1 rounded-2xl bg-stone-900/[0.06] text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthError(null);
                      setAuthSubView('signup');
                    }}
                    className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 ${authSubView === 'signup'
                        ? 'bg-white text-emerald-950 shadow-xs font-black'
                        : 'text-stone-600 hover:text-stone-900'
                      }`}
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>{lang === 'hi' ? 'नया खाता बनाएं' : 'Create Account'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setAuthError(null);
                      setAuthSubView('login');
                    }}
                    className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 ${authSubView === 'login'
                        ? 'bg-white text-emerald-950 shadow-xs font-black'
                        : 'text-stone-600 hover:text-stone-900'
                      }`}
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>{lang === 'hi' ? 'लॉगिन करें' : 'Login'}</span>
                  </button>
                </div>
              )}

              {authError && (
                <div className="p-3 rounded-2xl bg-rose-50 ring-1 ring-rose-600/20 text-rose-800 text-xs flex items-center gap-2 font-semibold">
                  <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              {resetSuccessMessage && (
                <div className="p-3 rounded-2xl bg-emerald-50 ring-1 ring-emerald-600/20 text-emerald-800 text-xs flex items-center gap-2 font-semibold">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{resetSuccessMessage}</span>
                </div>
              )}

              {/* VIEW A: SIGN UP FORM */}
              {authSubView === 'signup' && (
                <form onSubmit={handleSignUp} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                        {lang === 'hi' ? 'किसान का पूरा नाम' : 'Full Name'}
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3 w-4 h-4 text-stone-400" />
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={lang === 'hi' ? 'जैसे: रमेश पाटिल' : 'e.g. Ramesh Patil'}
                          required
                          className={`${inputCls} pl-10 pr-3`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                        {lang === 'hi' ? 'मोबाइल नंबर (10 अंक)' : 'Mobile (10 Digits)'}
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-3 text-xs font-bold text-stone-400">+91</span>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="9876543210"
                          maxLength={10}
                          required
                          className={`${inputCls} pl-11 pr-3`}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                        {lang === 'hi' ? 'पासवर्ड (6+ अक्षर)' : 'Password (6+ chars)'}
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-3 w-4 h-4 text-stone-400" />
                        <input
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          minLength={6}
                          required
                          className={`${inputCls} pl-10 pr-3`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                        {lang === 'hi' ? 'पासवर्ड पुष्टि' : 'Confirm Password'}
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-3 w-4 h-4 text-stone-400" />
                        <input
                          type="password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="••••••••"
                          minLength={6}
                          required
                          className={`${inputCls} pl-10 pr-3`}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-800 hover:from-emerald-900 hover:to-teal-900 active:scale-[0.98] text-white font-black text-sm flex items-center justify-center gap-2 ring-1 ring-emerald-950/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_20px_-6px_rgba(6,78,59,0.3)] transition-all mt-1 cursor-pointer"
                  >
                    {authLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <span>{lang === 'hi' ? 'खाता बनाएं एवं आगे बढ़ें' : 'Create Account & Continue'}</span>
                        <ChevronRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* VIEW B: LOGIN FORM */}
              {authSubView === 'login' && (
                <form onSubmit={handleLogin} className="space-y-3">
                  <div>
                    <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                      {lang === 'hi' ? 'पंजीकृत मोबाइल नंबर (10 अंक)' : 'Registered Mobile Number'}
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-3 text-xs font-bold text-stone-400">+91</span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="9876543210"
                        maxLength={10}
                        required
                        className={`${inputCls} pl-12 pr-4`}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider">
                        {lang === 'hi' ? 'पासवर्ड' : 'Password'}
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setAuthError(null);
                          setAuthSubView('forgot_password');
                        }}
                        className="text-[11px] font-bold text-emerald-800 hover:text-emerald-950 underline"
                      >
                        {lang === 'hi' ? 'पासवर्ड भूल गए?' : 'Forgot Password?'}
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-3 w-4 h-4 text-stone-400" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        minLength={6}
                        required
                        className={`${inputCls} pl-10 pr-4`}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-800 hover:from-emerald-900 hover:to-teal-900 active:scale-[0.98] text-white font-black text-sm flex items-center justify-center gap-2 ring-1 ring-emerald-950/20 shadow-md transition-all mt-1 cursor-pointer"
                  >
                    {authLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <LogIn className="w-4 h-4" />
                        <span>{lang === 'hi' ? 'लॉगिन करें' : 'Login'}</span>
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* VIEW C: FORGOT PASSWORD WITH MASTER KEY (SIH2026) */}
              {authSubView === 'forgot_password' && (
                <div className="space-y-3 animate-in fade-in duration-150">
                  <div className="text-center pb-1">
                    <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-700 ring-1 ring-amber-600/20 flex items-center justify-center mx-auto mb-2">
                      <KeyRound className="w-5 h-5" />
                    </div>
                    <h3 className="font-black text-base text-stone-900">
                      {lang === 'hi' ? 'मास्टर कुंजी से पासवर्ड बदलें' : 'Reset Password with Master Key'}
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {lang === 'hi' ? 'मास्टर रिकवरी कुंजी "SIH2026" दर्ज करें।' : 'Enter Master Recovery Key "SIH2026".'}
                    </p>
                  </div>

                  <form onSubmit={handleResetPassword} className="space-y-3">
                    <div>
                      <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                        {lang === 'hi' ? 'मोबाइल नंबर' : 'Mobile Number'}
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="9876543210"
                        maxLength={10}
                        required
                        className={`${inputCls} px-4`}
                      />
                    </div>

                    <div>
                      <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                        {lang === 'hi' ? 'मास्टर रिकवरी कुंजी (Master Key)' : 'Master Recovery Key'}
                      </label>
                      <div className="relative">
                        <KeyRound className="absolute left-3.5 top-3 w-4 h-4 text-amber-600" />
                        <input
                          type="text"
                          value={recoveryKey}
                          onChange={(e) => setRecoveryKey(e.target.value)}
                          placeholder="SIH2026"
                          required
                          className="w-full pl-10 pr-4 py-2.5 rounded-2xl ring-1 ring-amber-600/30 focus:ring-2 focus:ring-amber-500 focus:outline-none text-sm font-black tracking-wider text-amber-950 bg-amber-50/70"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                        {lang === 'hi' ? 'नया पासवर्ड' : 'New Password (min 6 chars)'}
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-3 w-4 h-4 text-stone-400" />
                        <input
                          type="password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="••••••••"
                          minLength={6}
                          required
                          className={`${inputCls} pl-10 pr-4`}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={authLoading}
                      className="w-full py-3 rounded-2xl bg-amber-600 hover:bg-amber-700 active:scale-[0.98] text-white font-black text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                    >
                      {authLoading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          <KeyRound className="w-4 h-4" />
                          <span>{lang === 'hi' ? 'पासवर्ड रीसेट करें' : 'Reset & Save Password'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setAuthError(null);
                        setAuthSubView('login');
                      }}
                      className="w-full text-center py-1.5 text-xs font-bold text-stone-500 hover:text-stone-900"
                    >
                      ← {lang === 'hi' ? 'लॉगिन पर वापस जाएं' : 'Back to Login'}
                    </button>
                  </form>
                </div>
              )}

              {/* GOOGLE SIGN IN & GUEST DIRECT PASS */}
              {authSubView !== 'forgot_password' && (
                <>
                  <div className="relative flex items-center justify-center my-1">
                    <div className="border-t border-stone-900/[0.08] w-full" />
                    <span className="bg-[#f6f9f7] px-3 text-[10px] font-extrabold text-stone-400 uppercase tracking-wider">
                      {lang === 'hi' ? 'या' : 'OR'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleGoogleLogin}
                      disabled={authLoading}
                      className="py-2.5 px-3 rounded-2xl bg-white hover:bg-stone-50 active:scale-[0.98] ring-1 ring-stone-900/[0.1] text-stone-800 font-bold text-xs flex items-center justify-center gap-2 shadow-2xs transition-all cursor-pointer"
                    >
                      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                      </svg>
                      <span className="truncate">{lang === 'hi' ? 'Google से जुड़ें' : 'Google Sign-In'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleGuestAccess}
                      className="py-2.5 px-3 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/15 ring-1 ring-emerald-700/20 text-emerald-900 font-black text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Sprout className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{lang === 'hi' ? 'त्वरित डेमो (Guest)' : 'Quick Farm Setup →'}</span>
                    </button>
                  </div>
                </>
              )}

            </div>
          )}

          {/* ================================================================= */}
          {/* STEP 2: LOCATION & GPS SELECTION                                 */}
          {/* ================================================================= */}
          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-sm text-stone-900 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-700" />
                  <span>{lang === 'hi' ? 'खेत का स्थान चुनें' : 'Select Farm Location'}</span>
                </h3>
                <button
                  type="button"
                  onClick={handleDetectGPS}
                  disabled={loadingGps}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-emerald-50 text-emerald-800 text-xs font-bold ring-1 ring-emerald-700/20 shadow-2xs transition-colors"
                >
                  <Navigation className={`w-3.5 h-3.5 text-emerald-600 ${loadingGps ? 'animate-spin' : ''}`} />
                  <span>{loadingGps ? (lang === 'hi' ? 'GPS खोज रहा...' : 'Detecting...') : 'Auto GPS'}</span>
                </button>
              </div>

              {gpsError && (
                <div className="p-2.5 rounded-2xl bg-amber-50 ring-1 ring-amber-600/20 text-amber-900 text-xs font-medium">
                  {gpsError}
                </div>
              )}

              {detectedLocation && (
                <div className="p-3 rounded-2xl bg-emerald-50 ring-1 ring-emerald-600/20 text-xs font-bold text-emerald-900 flex items-center justify-between">
                  <span>📍 {detectedLocation.district}, {detectedLocation.state}</span>
                  <span className="text-[11px] font-mono text-emerald-700">GPS Verified</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider mb-1">State / राज्य</label>
                  <select
                    value={selectedStateCode}
                    onChange={(e) => {
                      setSelectedStateCode(e.target.value);
                      const st = PAN_INDIA_STATES.find(s => s.code === e.target.value);
                      if (st && st.districts.length > 0) setSelectedDistrictId(st.districts[0].id);
                    }}
                    className={`${inputCls} px-3.5 cursor-pointer`}
                  >
                    {PAN_INDIA_STATES.map((s) => (
                      <option key={s.code} value={s.code}>{s.name} ({s.nameHi})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider mb-1">District / जिला</label>
                  <select
                    value={selectedDistrictId}
                    onChange={(e) => setSelectedDistrictId(e.target.value)}
                    className={`${inputCls} px-3.5 cursor-pointer`}
                  >
                    {currentState.districts.map((d) => (
                      <option key={d.id} value={d.id}>{d.name} ({d.nameHi})</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* STEP 3: FARM DETAILS                                             */}
          {/* ================================================================= */}
          {step === 3 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <h3 className="font-black text-sm text-stone-900">
                {lang === 'hi' ? 'खेत का विवरण' : 'Farm Details'}
              </h3>

              <div>
                <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                  {lang === 'hi' ? 'खेत का नाम' : 'Farm Name'}
                </label>
                <input
                  type="text"
                  value={farmName}
                  onChange={(e) => setFarmName(e.target.value)}
                  placeholder="Main Farm / घर के पास वाला खेत"
                  className={`${inputCls} px-4`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                    {lang === 'hi' ? 'क्षेत्रफल (एकड़)' : 'Area (Acres)'}
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={farmAreaAcres}
                    onChange={(e) => setFarmAreaAcres(e.target.value)}
                    className={`${inputCls} px-4`}
                  />
                </div>

                <div>
                  <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                    {lang === 'hi' ? 'सिंचाई प्रणाली' : 'Irrigation'}
                  </label>
                  <select
                    value={irrigationType}
                    onChange={(e) => setIrrigationType(e.target.value)}
                    className={`${inputCls} px-3.5 cursor-pointer`}
                  >
                    <option value="Drip Irrigation">Drip Irrigation (ड्रिप)</option>
                    <option value="Sprinkler">Sprinkler (फव्वारा)</option>
                    <option value="Flood Irrigation">Flood (खुला पानी)</option>
                    <option value="Rainfed">Rainfed (वर्षा आधारित)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* STEP 4: CROP DETAILS (TACTILE VISUAL CROP CHIPS)                 */}
          {/* ================================================================= */}
          {step === 4 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div>
                <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider mb-2">
                  {lang === 'hi' ? 'मुख्य फसल चुनें' : 'Select Primary Crop'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {CROP_QUICK_OPTIONS.map((crop) => {
                    const isPicked = selectedCropName === crop.id;
                    const label = lang === 'hi' ? crop.hi : lang === 'mr' ? crop.mr : crop.id;
                    return (
                      <button
                        key={crop.id}
                        type="button"
                        onClick={() => setSelectedCropName(crop.id)}
                        className={`p-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                          isPicked
                            ? 'bg-white ring-2 ring-emerald-700 text-emerald-950 shadow-sm font-black'
                            : 'bg-white/80 hover:bg-white ring-1 ring-stone-900/[0.08] text-stone-700'
                        }`}
                      >
                        <span className="text-base leading-none">{crop.emoji}</span>
                        <span className="truncate">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                    {lang === 'hi' ? 'किस्म (Variety)' : 'Variety'}
                  </label>
                  <input
                    type="text"
                    value={variety}
                    onChange={(e) => setVariety(e.target.value)}
                    placeholder="Bt Cotton / देसी"
                    className={`${inputCls} px-3.5`}
                  />
                </div>

                <div>
                  <label className="block text-[10.5px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                    {lang === 'hi' ? 'वर्तमान अवस्था (Stage)' : 'Growth Stage'}
                  </label>
                  <select
                    value={cropStage}
                    onChange={(e) => setCropStage(e.target.value)}
                    className={`${inputCls} px-3.5 cursor-pointer`}
                  >
                    <option value="Vegetative Stage">Vegetative (वानस्पतिक)</option>
                    <option value="Flowering Stage">Flowering (फूल अवस्था)</option>
                    <option value="Boll/Fruit Formation">Fruiting / Boll (फल/टिंडे)</option>
                    <option value="Maturity/Harvest">Maturity / Harvest (कटाई)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        <div className="px-5 py-4 sm:px-7 bg-white border-t border-stone-900/[0.07] flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1) as 1 | 2 | 3 | 4)}
              className="px-3.5 py-2 rounded-full text-xs font-bold text-stone-600 hover:text-stone-950 hover:bg-stone-100 flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'पीछे' : 'Back'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleDismissOnboarding}
              className="text-xs font-bold text-stone-400 hover:text-stone-700 transition-colors"
            >
              {lang === 'hi' ? 'अभी छोड़ें (Skip)' : 'Skip for now'}
            </button>
          )}

          {step < 4 ? (
            step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(4, s + 1) as 1 | 2 | 3 | 4)}
                className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-800 hover:from-emerald-900 hover:to-teal-900 text-white text-xs font-black flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
              >
                <span>{lang === 'hi' ? 'आगे बढ़ें' : 'Next'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <span className="text-[11px] font-medium text-stone-400 hidden sm:inline">
                {lang === 'hi' ? '100% सुरक्षित व ऑफलाइन सिंक' : '100% Secure & Offline Sync'}
              </span>
            )
          ) : (
            <button
              type="button"
              onClick={handleFinishOnboarding}
              disabled={authLoading}
              className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-800 hover:from-emerald-900 hover:to-teal-900 text-white text-xs font-black flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
            >
              {authLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4 stroke-[2.4]" />}
              <span>{lang === 'hi' ? 'खेत सुरक्षित करें' : 'Save & Launch App'}</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
