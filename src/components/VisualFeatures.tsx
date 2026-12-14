import { Bug, MapPin, CloudRain, ShieldCheck, Microscope, Volume2, ArrowUpRight, Cpu } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';

interface VisualFeaturesProps {
  onNavigate: (section: string) => void;
}

export default function VisualFeatures({ onNavigate }: VisualFeaturesProps) {
  const { lang } = useLang();

  const features = [
    {
      id: 'pest',
      title: lang === 'hi' ? 'IoT स्मार्ट फेरोमोन कीट जाल' : lang === 'mr' ? 'IoT स्मार्ट कामगंध कीटक सापळे' : 'IoT Smart Pheromone Pest Traps',
      subtitle: lang === 'hi'
        ? 'स्वचालित ऑप्टिकल कीट गणना और आर्थिक सीमा (ETL) पार होने पर तुरंत फोन अलर्ट।'
        : lang === 'mr'
        ? 'स्वयंचलित कीटक मोजणी आणि आर्थिक मर्यादा (ETL) ओलांडल्यास त्वरित मोबाइल अलर्ट.'
        : 'Automated optical insect counts & threshold breach alarms before infestation spreads.',
      tag: lang === 'hi' ? 'हार्डवेयर व सेंसर' : lang === 'mr' ? 'हार्डवेअर व सेन्सर' : 'IoT & Sensors',
      image: '/images/smart-trap.jpg',
      icon: Cpu,
      color: 'from-amber-500 to-orange-600',
      action: 'pest'
    },
    {
      id: 'hotspots',
      title: lang === 'hi' ? 'GIS भू-स्थानिक हॉटस्पॉट और सैटेलाइट मैप' : lang === 'mr' ? 'GIS उपग्रह व जिओ-हॉटस्पॉट नकाशा' : 'GIS Geospatial Outbreak Hotspots',
      subtitle: lang === 'hi'
        ? 'तहसील व जिला स्तर पर बीमारी प्रसार का रियल-टाइम हीटमैप और सरकारी कृषि अधिकारियों के लिए निगरानी।'
        : lang === 'mr'
        ? 'तालुका व जिल्हा स्तरावर रोग प्रसाराचा थेट हीटमॅप आणि कृषी अधिकाऱ्यांसाठी देखरेख.'
        : 'Real-time regional outbreak cluster mapping & surveillance dashboards for agriculture officers.',
      tag: lang === 'hi' ? 'सैटेलाइट व GIS' : lang === 'mr' ? 'उपग्रह व GIS' : 'Satellite & GIS',
      image: '/images/satellite-map.jpg',
      icon: MapPin,
      color: 'from-blue-600 to-indigo-600',
      action: 'hotspots'
    }
  ];

  const quickPillars = [
    {
      icon: CloudRain,
      title: lang === 'hi' ? 'माइक्रो-क्लाइमेट मौसम जोखिम' : lang === 'mr' ? 'हवामान आधारित रोग जोखीम' : 'Weather Risk Forecasting',
      desc: lang === 'hi'
        ? 'आर्द्रता, तापमान व बारिश के आधार पर फंगल व बैक्टीरियल बीमारी का 7-दिवसीय पूर्वानुमान।'
        : lang === 'mr'
        ? 'तापमान व आर्द्रतेच्या आधारे बुरशीजन्य रोगांचे ७ दिवसांचे आगाऊ भाकीत.'
        : 'Predicts spore germination and pest multiplication 7 days ahead based on microclimate.',
      action: 'weather',
      color: 'text-sky-700 bg-sky-500/[0.09] ring-1 ring-sky-600/15'
    },
    {
      icon: ShieldCheck,
      title: lang === 'hi' ? 'समेकित कीट प्रबंधन (IPM)' : lang === 'mr' ? 'एकात्मिक कीड नियंत्रण (IPM)' : 'Integrated Pest Management (IPM)',
      desc: lang === 'hi'
        ? 'जैविक नियंत्रण को प्राथमिकता, रसायनों की सटीक खुराक और फसल कटाई सुरक्षा अंतराल (PHI)।'
        : lang === 'mr'
        ? 'जैविक उपायांना प्राधान्य, रसायनांचे अचूक प्रमाण आणि कापणी सुरक्षा कालावधी.'
        : 'Eco-friendly biologicals first, exact pesticide grams/acre, and harvest safety intervals.',
      action: 'advisory',
      color: 'text-emerald-700 bg-emerald-500/[0.09] ring-1 ring-emerald-600/15'
    },
    {
      icon: Microscope,
      title: lang === 'hi' ? 'KVK वैज्ञानिक व लैब सत्यापन' : lang === 'mr' ? 'KVK तज्ज्ञ व लॅब तपासणी' : 'KVK Expert Validation & Lab Referral',
      desc: lang === 'hi'
        ? 'संदिग्ध व दुर्लभ मामलों को सीधे कृषि विज्ञान केंद्र (KVK) व पैथोलॉजी लैब में रेफर करने की सुविधा।'
        : lang === 'mr'
        ? 'संशयास्पद नमुने थेट कृषी विज्ञान केंद्र व प्रयोगशाळेकडे पाठवण्याची सोय.'
        : 'Direct referral of complex/unknown cases to Krishi Vigyan Kendra & pathology labs.',
      action: 'expert',
      color: 'text-teal-700 bg-teal-500/[0.09] ring-1 ring-teal-600/15'
    },
    {
      icon: Volume2,
      title: lang === 'hi' ? '8+ भारतीय भाषाओं में सलाह' : lang === 'mr' ? '८+ प्रादेशिक भाषांत सल्ला' : '8+ Regional Indian Languages',
      desc: lang === 'hi'
        ? 'हिंदी, मराठी, बंगाली, तमिल, तेलुगु, गुजराती आदि में स्थानीय कृषि सिफारिशें।'
        : lang === 'mr'
        ? 'मराठी, हिंदी, इंग्रजी सह ८ प्रादेशिक भाषांमध्ये शेतीविषयक अचूक मार्गदर्शन.'
        : 'Localized advisories available in Hindi, Marathi, Bengali, Tamil, Telugu, and more.',
      action: 'advisory',
      color: 'text-amber-700 bg-amber-500/[0.09] ring-1 ring-amber-600/15'
    }
  ];

  return (
    <section className="relative rounded-3xl bg-[#f9faf7] border border-stone-300/75 shadow-[0_12px_34px_-10px_rgba(15,23,42,0.07)] p-5 sm:p-8">
      <div className="w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/[0.045] ring-1 ring-emerald-700/15 text-emerald-900 text-[11px] font-bold uppercase tracking-wider mb-2">
              <Cpu className="w-3.5 h-3.5 text-emerald-700" />
              <span>{lang === 'hi' ? 'संपूर्ण कृषि सुरक्षा तंत्र' : 'Complete Protection Stack'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-stone-900 tracking-tight leading-snug">
              {lang === 'hi'
                ? 'किसानों व कृषि अधिकारियों के लिए तकनीकी समाधान'
                : lang === 'mr'
                ? 'शेतकरी व कृषी अधिकाऱ्यांसाठी तांत्रिक प्रणाली'
                : 'Farm-to-Government Surveillance & Management'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-500 font-medium max-w-md">
            {lang === 'hi'
              ? 'आधुनिक AI, IoT सेंसर, सैटेलाइट हीटमैप और कृषि वैज्ञानिकों की विशेषज्ञता का संगम।'
              : lang === 'mr'
              ? 'AI, IoT सेन्सर्स, उपग्रह हीटमॅप आणि कृषी वैज्ञानिकांचे मार्गदर्शन एकाच ठिकाणी.'
              : 'End-to-end framework connecting AI diagnosis, IoT traps, and regional surveillance.'}
          </p>
        </div>

        {/* 2 Featured Large Cards with Real Images */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.id}
                onClick={() => onNavigate(feat.action)}
                className="group relative premium-card-interactive rounded-2xl overflow-hidden cursor-pointer flex flex-col"
              >
                {/* Image */}
                <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-stone-900">
                  <img
                    src={feat.image}
                    alt={feat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  
                  <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md text-stone-900 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-xs">
                    <Icon className="w-3.5 h-3.5 text-emerald-700" />
                    {feat.tag}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg sm:text-xl font-extrabold text-white group-hover:text-emerald-300 transition-colors">
                      {feat.title}
                    </h3>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-4 font-medium">
                    {feat.subtitle}
                  </p>

                  <div className="flex items-center justify-between text-xs font-bold text-emerald-800 pt-3 border-t border-stone-900/[0.06]">
                    <span>
                      {lang === 'hi' ? 'विस्तार से देखें' : lang === 'mr' ? 'सविस्तर पहा' : 'Explore Feature'}
                    </span>
                    <div className="w-7 h-7 rounded-full bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4 Open-Air Pillars Grid (Borderless Editorial Columns) */}
        <div className="pt-6 mt-2 border-t border-stone-300/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {quickPillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={i}
                onClick={() => onNavigate(pillar.action)}
                className="group cursor-pointer flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${pillar.color} transition-transform group-hover:scale-105`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-extrabold text-stone-900 text-sm mb-1.5 group-hover:text-emerald-800 transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed font-medium">
                    {pillar.desc}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-xs font-bold text-emerald-800 group-hover:text-emerald-950">
                  <span>{lang === 'hi' ? 'खोलें' : lang === 'mr' ? 'उघडा' : 'Open'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
