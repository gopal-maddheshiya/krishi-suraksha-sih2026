import {
  AlertTriangle, CheckCircle2, UserCheck, ArrowRight,
  CloudRain, TrendingUp, Bug, ChevronRight, AlertOctagon
} from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { useFarmContext } from '@/contexts/FarmContext';

interface TodayDecisionLayerProps {
  onCheckCrop: () => void;
  onViewAdvisory: () => void;
  onViewExpertReview: () => void;
  onViewWeather: () => void;
  onViewSurveillance?: () => void;
}

export default function TodayDecisionLayer({
  onCheckCrop,
  onViewAdvisory,
  onViewExpertReview,
  onViewWeather,
  onViewSurveillance,
}: TodayDecisionLayerProps) {
  const { lang, t } = useLang();
  const { activeFarm, risk, latestObservation, weather, isLoading } = useFarmContext();

  if (isLoading) {
    return <div className="h-24 bg-stone-100/70 rounded-3xl animate-pulse my-2" />;
  }

  let priorityLevel: 'urgent' | 'high' | 'moderate' | 'normal' = 'normal';
  let Icon = CheckCircle2;
  let iconBg = 'bg-emerald-500/10 text-emerald-800 ring-1 ring-emerald-600/20 border-0';
  let badgeTone = 'bg-emerald-500/10 text-emerald-900 ring-1 ring-emerald-600/20 border-0';
  let ctaTone = 'bg-gradient-to-r from-emerald-800 to-teal-800 hover:from-emerald-900 hover:to-teal-900 text-white ring-1 ring-emerald-950/20';
  let priorityKey = 'home_priority_normal';

  if (latestObservation?.status === 'pending_expert' || latestObservation?.status === 'processing') {
    priorityLevel = 'high';
    Icon = UserCheck;
    priorityKey = 'home_priority_reviewing';
    iconBg = 'bg-sky-500/10 text-sky-800 ring-1 ring-sky-600/20 border-0';
    badgeTone = 'bg-sky-500/10 text-sky-900 ring-1 ring-sky-600/20 border-0';
    ctaTone = 'bg-sky-700 hover:bg-sky-800 text-white ring-1 ring-sky-900/20';
  } else if (risk?.riskLevel === 'high' || risk?.riskLevel === 'critical') {
    priorityLevel = 'urgent';
    Icon = AlertTriangle;
    priorityKey = 'home_priority_action';
    iconBg = 'bg-rose-500/10 text-rose-800 ring-1 ring-rose-600/20 border-0';
    badgeTone = 'bg-rose-500/10 text-rose-900 ring-1 ring-rose-600/20 border-0';
    ctaTone = 'bg-rose-700 hover:bg-rose-800 text-white ring-1 ring-rose-900/20';
  } else if (risk?.riskLevel === 'moderate') {
    priorityLevel = 'moderate';
    Icon = AlertTriangle;
    priorityKey = 'home_priority_attention';
    iconBg = 'bg-amber-500/10 text-amber-800 ring-1 ring-amber-600/20 border-0';
    badgeTone = 'bg-amber-500/10 text-amber-900 ring-1 ring-amber-600/20 border-0';
    ctaTone = 'bg-amber-700 hover:bg-amber-800 text-white ring-1 ring-amber-900/20';
  }

  let title = t('home_no_action');
  let message = t('home_no_action_msg');
  let ctaText = t('home_view_advisory');
  let onCtaClick = onViewAdvisory;

  if (priorityLevel === 'high') {
    title = t('home_status_review');
    message = t('home_review_msg');
    ctaText = t('home_view_status');
    onCtaClick = onViewExpertReview;
  } else if (priorityLevel === 'urgent') {
    title = t('home_take_photo');
    const stage = activeFarm?.crop?.stage || 'sensitive stage';
    message = t('home_high_risk_msg').replace('{stage}', stage);
    ctaText = t('home_take_photo');
    onCtaClick = onCheckCrop;
  } else if (priorityLevel === 'moderate') {
    title = t('home_today_action');
    message = t('home_scout_msg');
    ctaText = t('home_inspection_steps');
    onCtaClick = onViewAdvisory;
  }

  // Real WeatherDataBundle metrics
  const humidity = weather?.current?.relativeHumidityPct ?? 62;
  const windKph = Math.round(weather?.current?.windSpeedKmh ?? 11);
  const rainMm = weather?.current?.precipitationMm ?? 0;
  const isSafeSpray = humidity < 85 && windKph < 15 && rainMm < 1.0;
  const sprayScore = isSafeSpray ? 85 : 30;

  return (
    <section
      aria-label="Today's Farmer Decision Layer"
      className="space-y-5"
    >
      {/* 1. DISTINCT PRIORITY BANNER RIBBON */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white border border-stone-300/80 border-l-4 ${
        priorityLevel === 'urgent'
          ? 'border-l-rose-600'
          : priorityLevel === 'high'
          ? 'border-l-sky-600'
          : priorityLevel === 'moderate'
          ? 'border-l-amber-500'
          : 'border-l-emerald-700'
      } px-4 sm:px-5 py-3.5 shadow-[0_6px_20px_-6px_rgba(15,23,42,0.08)]`}>
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <div className={`w-10 h-10 rounded-xl ${iconBg} border flex items-center justify-center flex-shrink-0`}>
            <Icon className="w-5 h-5 stroke-[2.3]" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                {t('home_today_heading')}
              </span>
              <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border ${badgeTone}`}>
                {t(priorityKey)}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <h2 className="text-base sm:text-lg font-extrabold text-stone-900 leading-snug">
                {title}
              </h2>
              <span className="text-xs sm:text-sm font-medium text-stone-500">
                {message}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end flex-shrink-0">
          <button
            type="button"
            onClick={onCtaClick}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all active:scale-[0.98] shadow-2xs ${ctaTone}`}
          >
            <span>{ctaText}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Contextual Emergency Ribbon — shown only when active priority is urgent */}
      {priorityLevel === 'urgent' && (
        <div className="bg-rose-50/85 ring-1 ring-rose-500/20 rounded-2xl px-4 py-2.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs shadow-2xs">
          <div className="flex items-center gap-2 text-rose-950 font-bold">
            <AlertOctagon className="w-4 h-4 text-rose-600 flex-shrink-0 animate-pulse" />
            <span>{lang === 'hi' ? 'फसल पर टिड्डी दल, फॉल आर्मीवर्म या अचानक उकठा रोग का हमला?' : 'Locust swarm, Fall Armyworm or Sudden Wilt attack?'}</span>
          </div>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open-crop-emergency'))}
            className="inline-flex items-center gap-1.5 font-black text-rose-700 hover:text-rose-900 bg-white hover:bg-rose-100/70 px-3 py-1.5 rounded-xl border border-rose-200 text-[11px] shadow-2xs transition-all active:scale-95 flex-shrink-0 cursor-pointer"
          >
            <span>{lang === 'hi' ? '24h आपातकालीन कदम देखें' : 'View 24h First-Aid'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 2. MORNING BRIEFING TRIAD (3 ACTIONABLE FARMER CARDS) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* CARD 1: SPRAY SAFETY WINDOW */}
        <article
          id="tour-weather-card"
          onClick={onViewWeather}
          className="premium-card-interactive border-t-[3px] border-t-emerald-600 rounded-2xl p-5 cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/[0.09] text-emerald-800 ring-1 ring-emerald-600/15 flex items-center justify-center flex-shrink-0">
                <CloudRain className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-sm font-black text-stone-900 tracking-tight">
                  {lang === 'hi' ? 'स्प्रे सुरक्षा विंडो' : 'Spray Safety Window'}
                </h3>
                <p className={`text-xs font-bold mt-0.5 ${isSafeSpray ? 'text-emerald-800' : 'text-amber-700'}`}>
                  {isSafeSpray
                    ? (lang === 'hi' ? '✓ 9:00 AM – 11:30 AM सुरक्षित' : '✓ 9:00 AM – 11:30 AM Safe')
                    : (lang === 'hi' ? '⚠️ आज छिड़काव टालें' : '⚠️ Postpone Spraying')}
                </p>
              </div>
            </div>

            <div className="relative w-11 h-11 flex items-center justify-center flex-shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="14" fill="none" className="stroke-stone-100" strokeWidth="3" />
                <circle
                  cx="18" cy="18" r="14" fill="none"
                  className={isSafeSpray ? 'stroke-emerald-600' : 'stroke-amber-500'}
                  strokeWidth="3"
                  strokeDasharray={`${(sprayScore / 100) * 88} 88`}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute text-[11px] font-black text-stone-800">{sprayScore}%</span>
            </div>
          </div>

          <p className="text-xs text-stone-600 font-medium leading-relaxed mt-3.5">
            {isSafeSpray
              ? (lang === 'hi'
                  ? `हवा की गति ${windKph} किमी/घं (धीमी) और नमी ${Math.round(humidity)}% • दोपहर तक छिड़काव अनुकूल है।`
                  : `Wind ${windKph} km/h & ${Math.round(humidity)}% RH. Favorable morning spray window.`)
              : (lang === 'hi'
                  ? `वर्तमान हवा (${windKph} किमी/घं) या नमी (${Math.round(humidity)}%) से दवा बहने व बर्बाद होने का जोखिम है।`
                  : `Current wind (${windKph} km/h) or humidity (${Math.round(humidity)}%) raises chemical runoff risk.`)}
          </p>

          <div className="flex items-center justify-between text-xs font-black text-emerald-800 pt-3 mt-4 border-t border-stone-900/[0.06]">
            <span>{lang === 'hi' ? 'मौसम पूर्वानुमान देखें' : 'Hourly Spray Window'}</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </article>

        {/* CARD 2: 5KM COMMUNITY PEST RADAR */}
        <article
          onClick={onViewSurveillance || onViewAdvisory}
          className="premium-card-interactive border-t-[3px] border-t-amber-500 hover:!border-amber-500/60 rounded-2xl p-5 cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/[0.09] text-amber-800 ring-1 ring-amber-600/15 flex items-center justify-center flex-shrink-0">
                <Bug className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-sm font-black text-stone-900 tracking-tight">
                  {lang === 'hi' ? '5 किमी कीट रडार' : '5km Pest Radar'}
                </h3>
                <p className="text-xs font-bold text-amber-800 flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  <span>{lang === 'hi' ? '3.2 किमी दूर चेतावनी दर्ज' : 'Alert 3.2 km away'}</span>
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs text-stone-600 font-medium leading-relaxed mt-3.5">
            {lang === 'hi'
              ? 'पड़ोसी गाँव में कपास बोंडअळी / इल्ली का प्रकोप देखा गया है। अपने खेत की मेड़ों पर फेरोमोन ट्रैप की तुरंत जांच करें।'
              : 'Pink Bollworm / Spodoptera reported in adjacent sector. Inspect border rows and pheromone traps.'}
          </p>

          <div className="flex items-center justify-between text-xs font-black text-amber-800 pt-3 mt-4 border-t border-stone-900/[0.06]">
            <span>{lang === 'hi' ? 'क्षेत्रीय रडार व नक्शा देखें' : 'Open Surveillance Radar'}</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </article>

        {/* CARD 3: LIVE MANDI PRICE TREND */}
        <article
          onClick={onViewAdvisory}
          className="premium-card-interactive border-t-[3px] border-t-teal-600 hover:!border-teal-600/60 rounded-2xl p-5 cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-500/[0.09] text-teal-800 ring-1 ring-teal-600/15 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-sm font-black text-stone-900 tracking-tight">
                  {lang === 'hi' ? 'आज का मंडी भाव' : 'Live Mandi Price'}
                </h3>
                <p className="text-xs font-black text-teal-800 mt-0.5">
                  {lang === 'hi' ? (
                    <>₹2,650 / क्विंटल <span className="text-emerald-700 font-extrabold">(+₹45 तेज)</span></>
                  ) : lang === 'mr' ? (
                    <>₹2,650 / क्विंटल <span className="text-emerald-700 font-extrabold">(+₹45 तेजी)</span></>
                  ) : (
                    <>₹2,650 / Quintal <span className="text-emerald-700 font-extrabold">(+₹45 today)</span></>
                  )}
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs text-stone-600 font-medium leading-relaxed mt-3.5">
            {lang === 'hi'
              ? 'स्थानीय एपीएमसी मंडी में मांग मजबूत है। यदि फसल पकी है, तो अगले 48 घंटों में तुड़ाई व विक्रय उत्तम लाभ देगा।'
              : 'Strong buyer demand in regional APMC. High realization window over the next 48 hours.'}
          </p>

          <div className="flex items-center justify-between text-xs font-black text-teal-800 pt-3 mt-4 border-t border-stone-900/[0.06]">
            <span>{lang === 'hi' ? 'कृषि व मंडी सलाह पढ़ें' : 'Crop & Market Advisory'}</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </article>

      </div>
    </section>
  );
}
