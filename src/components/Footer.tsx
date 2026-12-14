import { Leaf, Mail, Phone, Globe, Info, ShieldCheck, HeartHandshake } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { languages, type LanguageCode } from '@/lib/i18n';

type FooterProps = {
  onNavigate?: (section: string) => void;
  onOpenAccount?: () => void;
};

export default function Footer({ onNavigate }: FooterProps) {
  const { lang, setLang, t } = useLang();

  const navigationLinks = [
    { key: 'nav_home', section: 'home', label: t('nav_home') },
    { key: 'nav_report', section: 'report', label: t('nav_report') },
    { key: 'nav_weather', section: 'weather', label: t('nav_weather') },
    { key: 'nav_advisory', section: 'advisory', label: t('nav_advisory') },
    { key: 'nav_hotspots', section: 'hotspots', label: t('nav_hotspots') },
    { key: 'nav_history', section: 'history', label: lang === 'hi' ? 'जांच इतिहास' : 'Scan History' },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#07211a] via-[#061c16] to-[#04120e] text-white border-t border-emerald-400/20 mt-16 pb-28 lg:pb-10 relative z-10 overflow-hidden">
      {/* Subtle Top Specular Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent pointer-events-none" />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 mb-10">
          
          {/* 1. Brand & Mission Statement (4 Columns) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 ring-1 ring-white/25 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_10px_rgba(16,185,129,0.3)]">
                <Leaf className="w-4.5 h-4.5 text-stone-950 stroke-[2.5]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="font-extrabold text-lg text-white tracking-tight">
                    KisanSarthi
                  </span>
                  <span className="text-emerald-300 text-xs font-black uppercase tracking-wider">
                    AI
                  </span>
                </div>
                <div className="text-[11px] text-emerald-300/80 font-semibold tracking-wide mt-0.5">
                  {lang === 'hi' ? 'भारतीय कृषि सुरक्षा एवं रोग प्रबंधन' : 'National Crop Protection System'}
                </div>
              </div>
            </div>
            
            <p className="text-xs text-stone-300/90 leading-relaxed font-medium max-w-sm">
              {lang === 'hi' 
                ? 'किसानों और कृषि वैज्ञानिकों को सटीक रोग पहचान, मौसम पूर्वानुमान और ICAR प्रमाणित मार्गदर्शन प्रदान करने वाला आधुनिक डिजिटल मंच।'
                : 'Empowering Indian farmers and agronomists with instant disease diagnosis, microclimate advisories, and certified ICAR prescriptions.'}
            </p>

            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/10 text-emerald-200 ring-1 ring-emerald-400/25 text-[11px] font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                <span>ICAR Standard Aligned</span>
              </span>
            </div>
          </div>

          {/* 2. Quick Navigation Links (3 Columns) */}
          <div className="lg:col-span-3">
            <h3 className="font-bold text-[11px] text-emerald-300/80 uppercase tracking-wider mb-3.5 pb-2 border-b border-white/[0.08]">
              {t('footer_quick_links')}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-medium">
              {navigationLinks.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => onNavigate?.(item.section)}
                    className="text-stone-300 hover:text-emerald-200 transition-colors text-left py-1 flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-emerald-400/50 group-hover:bg-emerald-300 transition-colors" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Multi-Language Switcher (3 Columns — Clean Hairline Pills) */}
          <div className="lg:col-span-3">
            <h3 className="font-bold text-[11px] text-emerald-300/80 uppercase tracking-wider mb-3.5 pb-2 border-b border-white/[0.08] flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-emerald-300" />
              <span>{lang === 'hi' ? 'भाषा चुनें (Languages)' : 'Select Language'}</span>
            </h3>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {languages.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code as LanguageCode)}
                  className={`text-left px-2.5 py-1.5 rounded-lg transition-all text-xs font-semibold ${
                    lang === l.code
                      ? 'text-white font-bold bg-emerald-400/20 ring-1 ring-emerald-300/40'
                      : 'text-stone-300/85 hover:bg-white/[0.07] hover:text-white'
                  }`}
                >
                  {l.nativeName}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Farmer Helpline & Support (2 Columns — Open Hairline List) */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-[11px] text-emerald-300/80 uppercase tracking-wider mb-3.5 pb-2 border-b border-white/[0.08] flex items-center gap-1.5">
              <HeartHandshake className="w-3.5 h-3.5 text-emerald-300" />
              <span>{lang === 'hi' ? 'किसान सहायता' : 'Helpline'}</span>
            </h3>
            
            <div className="divide-y divide-white/[0.08] text-xs">
              <div className="pb-2.5 space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-stone-400 block">Kisan Call Center</span>
                <a 
                  href="tel:18001801551" 
                  className="font-black text-emerald-200 hover:text-white flex items-center gap-1.5 text-sm transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-300" />
                  <span>1800-180-1551</span>
                </a>
              </div>

              <div className="py-2.5 space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-stone-400 block">PMFBY Crop Claim</span>
                <a 
                  href="tel:14447" 
                  className="font-bold text-amber-200 hover:text-white flex items-center gap-1.5 text-xs transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                  <span>14447 (Toll-Free)</span>
                </a>
              </div>

              <div className="pt-2.5 space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-stone-400 block">Technical Support</span>
                <a 
                  href="mailto:support@crophealth.gov.in" 
                  className="font-medium text-stone-300 hover:text-emerald-200 flex items-center gap-1.5 text-[11px] truncate transition-colors"
                >
                  <Mail className="w-3 h-3 text-emerald-300 flex-shrink-0" />
                  <span className="truncate">support@crophealth.gov.in</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Disclaimer Strip */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400 font-medium">
          <div className="text-stone-300">
            © {new Date().getFullYear()} KisanSarthi AI · {lang === 'hi' ? 'भारतीय कृषि सुरक्षा प्रणाली' : 'Indian Agricultural Protection System'}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-stone-400">
            <Info className="w-3.5 h-3.5 text-emerald-400/80 flex-shrink-0" />
            <span>{lang === 'hi' ? 'AI जांच प्रारंभिक है। रासायनिक उपचार के लिए KVK वैज्ञानिकों से परामर्श लें।' : 'AI diagnosis is preliminary. Follow ICAR & KVK guidelines for chemical treatment.'}</span>
          </div>
        </div>

      </div>
    </footer>
  );
}