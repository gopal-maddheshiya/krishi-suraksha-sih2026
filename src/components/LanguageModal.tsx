import { useState, useEffect } from 'react';
import { Globe, Check, Sparkles, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { languages, type LanguageCode } from '@/lib/i18n';

interface LanguageModalProps {
  forceOpen?: boolean;
  onClose?: () => void;
}

const LANG_REGIONS: Record<LanguageCode, { region: string; promise: string }> = {
  hi: {
    region: 'उत्तर व मध्य भारत',
    promise: 'पत्तियों की फोटो से तुरंत रोग पहचान और ICAR प्रमाणित सलाह',
  },
  mr: {
    region: 'महाराष्ट्र',
    promise: 'पानांच्या फोटोवरून त्वरित रोग निदान आणि ICAR प्रमाणित सल्ला',
  },
  bn: {
    region: 'পশ্চিমবঙ্গ ও ত্রিপুরা',
    promise: 'ফসলের পাতার ছবি থেকে তাৎক্ষণিক রোগ নির্ণয় ও পরামর্শ',
  },
  ta: {
    region: 'தமிழ்நாடு',
    promise: 'பயிர் இலை புகைப்படம் மூலம் உடனடி நோய் கண்டறிதல்',
  },
  te: {
    region: 'ఆంధ్రప్రదేశ్ & తెలంగాణ',
    promise: 'పంట ఆకు ఫోటోతో తక్షణ వ్యాధి నిర్ధారణ మరియు ICAR సలహా',
  },
  gu: {
    region: 'ગુજરાત',
    promise: 'પાંદડાના ફોટા પરથી તાત્કાલિક રોગ નિદાન અને ICAR સલાહ',
  },
  pa: {
    region: 'ਪੰਜਾਬ',
    promise: 'ਫਸਲ ਦੇ ਪੱਤੇ ਦੀ ਫੋਟੋ ਤੋਂ ਤੁਰੰਤ ਬਿਮਾਰੀ ਦੀ ਪਛਾਣ ਅਤੇ ਸਲਾਹ',
  },
  en: {
    region: 'All India',
    promise: 'Instant AI crop leaf diagnosis, microclimate risk & ICAR prescriptions',
  },
};

export default function LanguageModal({ forceOpen = false, onClose }: LanguageModalProps) {
  const { lang, setLang } = useLang();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState<LanguageCode>(lang);

  useEffect(() => {
    const hasChosen = localStorage.getItem('crophealth_lang_chosen');
    if (!hasChosen || forceOpen) {
      setIsOpen(true);
    }
  }, [forceOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleDismiss();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!isOpen) return null;

  const handleSelect = (code: LanguageCode) => {
    setSelectedLang(code);
    setLang(code);
  };

  const finishAndNotify = () => {
    localStorage.setItem('crophealth_lang_chosen', 'true');
    setIsOpen(false);
    window.dispatchEvent(new CustomEvent('crophealth-language-chosen'));
    if (onClose) onClose();
  };

  const handleConfirm = () => finishAndNotify();
  const handleDismiss = () => finishAndNotify();

  const activeMeta = LANG_REGIONS[selectedLang] || LANG_REGIONS.en;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={handleDismiss}
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 bg-stone-950/65 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-[0_32px_90px_-16px_rgba(4,47,36,0.45)] ring-1 ring-emerald-950/15 overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Atmospheric Botanical Header */}
        <div className="relative bg-gradient-to-br from-[#061e17] via-[#0b2c23] to-[#08221b] px-6 py-6 sm:px-8 sm:py-7 text-white overflow-hidden">
          <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-16 w-48 h-48 rounded-full bg-teal-400/10 blur-3xl pointer-events-none" />

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Close language selector"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 ring-1 ring-white/15 text-emerald-100 hover:text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="relative flex items-start sm:items-center gap-4 pr-10">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-400 to-teal-300 text-stone-950 flex items-center justify-center flex-shrink-0 shadow-[0_8px_20px_rgba(52,211,153,0.3)] ring-1 ring-white/30">
              <Globe className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-300 mb-1">
                <Sparkles className="w-3 h-3" />
                <span>KisanSarthi AI · 8 Indian Languages</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-snug">
                अपनी भाषा चुनें · Choose Language
              </h2>
              <p className="text-xs text-emerald-100/80 mt-0.5 font-medium">
                {activeMeta.promise}
              </p>
            </div>
          </div>
        </div>

        {/* Language Grid */}
        <div className="p-5 sm:p-7 bg-[#f6f9f7] max-h-[58vh] overflow-y-auto overscroll-contain">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            {languages.map((item) => {
              const isSelected = selectedLang === item.code;
              const meta = LANG_REGIONS[item.code as LanguageCode];
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleSelect(item.code as LanguageCode)}
                  className={`relative p-3.5 rounded-2xl text-left transition-all duration-150 flex flex-col justify-between min-h-[86px] group cursor-pointer ${
                    isSelected
                      ? 'bg-white ring-2 ring-emerald-700 shadow-[0_10px_24px_-8px_rgba(6,78,59,0.22)] -translate-y-0.5'
                      : 'bg-white/90 hover:bg-white ring-1 ring-stone-900/[0.08] hover:ring-emerald-600/40 shadow-2xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-1">
                    <span className={`text-base sm:text-lg font-black leading-tight ${isSelected ? 'text-emerald-950' : 'text-stone-900'}`}>
                      {item.nativeName}
                    </span>
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                      isSelected ? 'bg-emerald-700 text-white scale-100' : 'bg-stone-100 text-transparent group-hover:bg-emerald-50'
                    }`}>
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  </div>

                  <div className="mt-2 pt-2 border-t border-stone-900/[0.06]">
                    <div className="text-[11px] font-bold text-stone-700 leading-none">{item.name}</div>
                    {meta && (
                      <div className="text-[10px] text-stone-400 font-medium mt-0.5 truncate">
                        {meta.region}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 sm:px-7 bg-white border-t border-stone-900/[0.07] flex items-center justify-between gap-3">
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-stone-500 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>आप इसे कभी भी ऊपर नेवबार से बदल सकते हैं</span>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            className="w-full sm:w-auto px-7 py-3 rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-800 hover:from-emerald-900 hover:to-teal-900 active:scale-[0.98] text-white font-black text-sm flex items-center justify-center gap-2 ring-1 ring-emerald-950/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_20px_-6px_rgba(6,78,59,0.35)] transition-all ml-auto cursor-pointer"
          >
            <span>आगे बढ़ें · Continue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
