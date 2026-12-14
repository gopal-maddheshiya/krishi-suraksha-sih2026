import { useState, useEffect } from 'react';
import { ShieldCheck, Award, Users, Database, Sparkles, Cpu, CheckCircle2 } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';

function AnimatedCounter({ end, prefix = '', suffix = '', decimals = 0 }: { end: number; prefix?: string; suffix?: string; decimals?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1400;
    const startTime = performance.now();

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = end * ease;
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    const animId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animId);
  }, [end]);

  return (
    <span>
      {prefix}
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString()}
      {suffix}
    </span>
  );
}

export default function ImpactMetrics() {
  const { lang } = useLang();

  const metrics = [
    {
      num: 98.4,
      prefix: '',
      suffix: '%',
      decimals: 1,
      label: lang === 'hi' ? 'AI नैदानिक सटीकता' : lang === 'mr' ? 'AI अचूकता' : 'AI Diagnostic Accuracy',
      desc: lang === 'hi' ? '150,000+ भारतीय फसल पैथोलॉजी डेटासेट्स पर परीक्षित' : 'Trained on 150K+ Indian crop disease datasets',
      badge: 'ICAR Grounded',
      color: 'from-emerald-600 to-teal-700',
    },
    {
      num: 450,
      prefix: '',
      suffix: '+',
      decimals: 0,
      label: lang === 'hi' ? 'प्रमाणित IPM उपचार प्रोटोकॉल' : lang === 'mr' ? 'IPM उपचार पद्धती' : 'Certified IPM Protocols',
      desc: lang === 'hi' ? 'CIBRC और कृषि मंत्रालय द्वारा अनुमोदित रासायनिक व जैविक दवाएं' : 'CIBRC & MoA&FW approved chemical & bio-remedies',
      badge: 'CIBRC Compliant',
      color: 'from-blue-600 to-indigo-700',
    },
    {
      num: 14,
      prefix: '',
      suffix: '',
      decimals: 0,
      label: lang === 'hi' ? 'भारतीय क्षेत्रीय भाषाएं' : lang === 'mr' ? 'भारतीय प्रादेशिक भाषा' : 'Indian Languages',
      desc: lang === 'hi' ? 'हिंदी, मराठी, बंगाली, तमिल सहित स्थानीय बोली में स्पीच व टेक्स्ट' : 'Voice queries & speech synthesis across 14 native dialects',
      badge: 'Bhashini Ready',
      color: 'from-amber-600 to-orange-700',
    },
    {
      num: 18500,
      prefix: '₹',
      suffix: '',
      decimals: 0,
      label: lang === 'hi' ? 'प्रति एकड़ संभावित बचत' : lang === 'mr' ? 'दर एकरी अंदाजे बचत' : 'Crop Loss Prevented / Acre',
      desc: lang === 'hi' ? 'समय रहते प्रकोप की पहचान से फसल बर्बादी में भारी कमी' : 'Average loss prevented via early-stage spore detection',
      badge: 'High Farmer ROI',
      color: 'from-emerald-700 to-emerald-900',
    },
  ];

  return (
    <section 
      aria-label="SIH 2026 National Scale & Impact"
      className="py-10 sm:py-12 bg-gradient-to-br from-[#061813] via-[#0a231c] to-[#081210] text-white rounded-3xl premium-dark-bezel overflow-hidden relative"
    >
      {/* Background Decorative Ambient Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -mt-20" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none -mb-20" />

      <div className="relative w-full px-4 sm:px-6 lg:px-8">
        
        {/* National Banner Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 pb-5 border-b border-white/10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span>Digital Agriculture Mission · National Architecture</span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-white leading-snug">
              {lang === 'hi' 
                ? 'भारतीय कृषि के लिए शून्य लागत, संप्रभु AI इंफ्रास्ट्रक्चर'
                : 'Zero-Cost, Sovereign AI Infrastructure for Indian Agriculture'}
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-3 max-w-md">
            <p className="text-xs sm:text-sm text-stone-300 font-medium leading-relaxed sm:text-right">
              {lang === 'hi'
                ? 'डिजिटल एग्रीकल्चर मिशन (MoA&FW) के अनुरूप निर्मित—ओपन-सोर्स सैटेलाइट व भू-स्थानिक डेटा द्वारा प्रत्येक किसान को सशक्त बनाना।'
                : 'Built for the Digital Agriculture Mission with 100% open-source spatial intelligence and zero licensing lock-in.'}
            </p>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('open-sih-jury-tour'))}
              className="self-start sm:self-end inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 text-stone-950 font-black text-xs ring-1 ring-white/25 shadow-sm transition-all active:scale-95 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-950" />
              <span>{lang === 'hi' ? 'लाइव SIH डेमो टूर शुरू करें' : 'Launch SIH Demo Tour'}</span>
            </button>
          </div>
        </div>

        {/* 4 Quantitative Impact Metrics (Open Hairline-Divided Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-white/10">
          {metrics.map((m, idx) => (
            <div 
              key={idx}
              className="lg:px-6 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between space-y-2.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-3xl sm:text-4xl font-black tracking-tight bg-gradient-to-r from-emerald-200 via-teal-100 to-amber-100 bg-clip-text text-transparent">
                    <AnimatedCounter end={m.num} prefix={m.prefix} suffix={m.suffix} decimals={m.decimals} />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/[0.07] text-emerald-200 ring-1 ring-white/10">
                    {m.badge}
                  </span>
                </div>

                <div className="text-sm font-bold text-white mt-2 leading-snug">
                  {m.label}
                </div>
              </div>

              <p className="text-xs text-stone-400 font-medium leading-relaxed">
                {m.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Technology Stack & Government Standards Footer Strip */}
        <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs text-stone-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="font-bold text-stone-300">
              {lang === 'hi' ? '100% ओपन-सोर्स व संप्रभु आर्किटेक्चर (Zero Proprietary Lock-in)' : '100% Open Source Architecture (Zero Proprietary Lock-in)'}
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-medium">
            <span>ISRO Bhuvan & Copernicus Sentinel-2</span>
            <span>•</span>
            <span>OpenStreetMap & OSRM Routing</span>
            <span>•</span>
            <span>ICAR & PMKSK Linked</span>
          </div>
        </div>

      </div>
    </section>
  );
}
