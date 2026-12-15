import { useState, useEffect } from 'react';
import {
  Search, Volume2, VolumeX, ShieldCheck,
  CheckCircle2, Info, ChevronRight, X, Phone,
  Filter, FlaskConical, Clock, BookOpen,
} from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import {
  AdvisoryService,
  type StructuredAdvisory
} from '@/services/AdvisoryService';

interface ExtendedAdvisory extends StructuredAdvisory {
  cropHi: string;
  issueHi: string;
  chemicalDosage: string;
  chemicalDosageHi: string;
  organicRemedy: string;
  organicRemedyHi: string;
  fieldInspectionStepsEn: string[];
  immediateNonChemicalActionsEn: string[];
  preventiveActionsEn: string[];
  phiDays: number;
}

const EXTENDED_ICAR_ADVISORIES: ExtendedAdvisory[] = [
  {
    cropName: 'Cotton',
    cropHi: 'कपास',
    issueName: 'Pink Bollworm (Pectinophora gossypiella)',
    issueHi: 'गुलाबी सुंडी (Pink Bollworm)',
    category: 'pest',
    affectedPart: 'Flower buds, Squares & Bolls',
    fieldInspectionSteps: [
      'गुलाब जैसे मुड़े हुए फूल (Rosette Flowers) दिखाई दें तो तुरंत खोलकर अंदर छोटी गुलाबी सुंडी की जांच करें।',
      'हरे बोंड (टिंडे) पर बारीक छेद और अंदर भूरे दागों की जांच करें।',
      'प्रति एकड़ 5 फेरोमोन ट्रैप लगाकर 8–10 पतंगे प्रति ट्रैप आने पर तुरंत नियंत्रण कदम उठाएं।',
    ],
    fieldInspectionStepsEn: [
      'Inspect rosette-shaped twisted flowers immediately for tiny pink larvae inside.',
      'Check green bolls for pin-sized entry holes and brown lint staining.',
      'Monitor 5 pheromone traps/acre; initiate action when catch exceeds 8–10 moths/trap.',
    ],
    immediateNonChemicalActions: [
      'खेत में प्रति एकड़ 5–8 गॉसीप्लूर फेरोमोन ट्रैप लगाएं।',
      'ट्राइकोग्रामा परजीवी कार्ड 1.5 लाख अंडे/एकड़ की दर से 3 बार छोड़ें।',
      'नीम का तेल (1500 ppm) 5 मिली/लीटर पानी में मिलाकर प्रारंभिक छिड़काव करें।',
    ],
    immediateNonChemicalActionsEn: [
      'Install 5–8 Gossyplure pheromone traps per acre across the field.',
      'Release Trichogramma parasitoids @ 1.5 lakh eggs/acre across 3 intervals.',
      'Apply cold-pressed Neem Oil (1500 ppm) @ 5 ml/L as an early deterrent.',
    ],
    preventiveActions: [
      'खेत में गिरे हुए फूलों व अवशेष बोंडों को एकत्र कर नष्ट करें।',
      'फसल कटाई के बाद गहरी जुताई करें ताकि प्यूपा नष्ट हो जाएं।',
    ],
    preventiveActionsEn: [
      'Collect and destroy fallen squares, rosette flowers, and leftover bolls.',
      'Perform deep summer ploughing after harvest to expose dormant pupae.',
    ],
    escalationTriggers: [
      'यदि 10% से अधिक बोंडों में सुंडी का प्रवेश दिखे (ETL सीमा पार हो)।',
    ],
    chemicalDosage: 'Emamectin Benzoate 5% SG @ 0.4 g/L or Profenofos 50% EC @ 2.0 ml/L',
    chemicalDosageHi: 'इमामेक्टिन बेंजोएट 5% SG @ 0.4 ग्राम/लीटर या प्रोफेनोफॉस 50% EC @ 2.0 मिली/लीटर',
    organicRemedy: 'Neem Oil 1500 ppm @ 5 ml/L + Beauveria bassiana @ 5 g/L',
    organicRemedyHi: 'नीम का तेल 1500 ppm @ 5 मिली/लीटर + बवेरिया बेसियाना @ 5 ग्राम/लीटर',
    phiDays: 14,
    sourceOrganization: 'ICAR-CICR (Central Institute for Cotton Research, Nagpur)',
    sourceDocument: 'ICAR-CICR Cotton IPM Package 2024-26',
    sourceDate: '2024',
    knowledgeVersion: 'icar-cicr-v2.4',
    status: 'verified',
  },
  {
    cropName: 'Tomato',
    cropHi: 'टमाटर',
    issueName: 'Early Blight (Alternaria solani)',
    issueHi: 'टमाटर का अगेती झुलसा (Early Blight)',
    category: 'disease',
    affectedPart: 'Older Lower Leaves & Stems',
    fieldInspectionSteps: [
      'निचली पुरानी पत्तियों पर गहरे भूरे रंग के छल्लेदार (Target Rings) धब्बे देखें।',
      'धब्बों के चारों ओर हल्का पीला घेरा (Yellow Halo) दिखाई देगा।',
      'गंभीर स्थिति में पत्तियाँ सूखकर समय से पहले नीचे गिर जाती हैं।',
    ],
    fieldInspectionStepsEn: [
      'Look for concentric dark-brown target-ring spots on older lower leaves.',
      'Check for a distinct yellow chlorotic halo surrounding each lesion.',
      'Severe infection causes premature defoliation starting from the lower canopy.',
    ],
    immediateNonChemicalActions: [
      'संक्रमित निचली पत्तियों को तोड़कर खेत से दूर मिट्टी में दबा दें।',
      'पौधों की जड़ों के पास ड्रिप या थाला विधि से सिंचाई करें, पत्तियों पर पानी न छिड़कें।',
      'खेत में हवा का संचार बढ़ाने के लिए खरपतवार साफ रखें।',
    ],
    immediateNonChemicalActionsEn: [
      'Prune heavily infected lower leaves and bury them away from the field.',
      'Use drip or furrow irrigation at the root zone; avoid overhead sprinkling.',
      'Remove weeds to improve airflow and reduce leaf wetness duration.',
    ],
    preventiveActions: [
      'बुवाई से पहले ट्राइकोडर्मा विरिडी (5–10 ग्राम/किग्रा बीज) से बीज उपचार करें।',
      'फसल चक्र अपनाएं; आलू या बैंगन के तुरंत बाद टमाटर न लगाएं।',
    ],
    preventiveActionsEn: [
      'Treat seeds with Trichoderma viride @ 5–10 g/kg before nursery sowing.',
      'Follow crop rotation; avoid planting tomato immediately after potato or brinjal.',
    ],
    escalationTriggers: [
      'यदि लक्षण मुख्य तने या फलों के डंठल तक फैलने लगें।',
    ],
    chemicalDosage: 'Copper Oxychloride 50% WP @ 2.5 g/L or Mancozeb 75% WP @ 2.5 g/L',
    chemicalDosageHi: 'कॉपर ऑक्सीक्लोराइड 50% WP @ 2.5 ग्राम/लीटर या मैंकोजेब 75% WP @ 2.5 ग्राम/लीटर',
    organicRemedy: 'Trichoderma viride 1% WP @ 5 g/L + Pseudomonas @ 5 g/L',
    organicRemedyHi: 'ट्राइकोडर्मा विरिडी 1% WP @ 5 ग्राम/लीटर + स्यूडोमोनास @ 5 ग्राम/लीटर',
    phiDays: 7,
    sourceOrganization: 'ICAR-IIVR (Indian Institute of Vegetable Research, Varanasi)',
    sourceDocument: 'Vegetable Pathology Bulletin 2024',
    sourceDate: '2024',
    knowledgeVersion: 'icar-iivr-v3.1',
    status: 'verified',
  },
  {
    cropName: 'Rice',
    cropHi: 'धान (चावल)',
    issueName: 'Rice Blast (Magnaporthe oryzae)',
    issueHi: 'धान का झोंका / ब्लास्ट रोग (Rice Blast)',
    category: 'disease',
    affectedPart: 'Leaves, Nodes & Neck',
    fieldInspectionSteps: [
      'पत्तियों पर आंख या नाव के आकार के (Spindle-shaped) धब्बे देखें जिनका केंद्र राख जैसा सफेद और किनारे कत्थई हों।',
      'बाली की गर्दन (Neck) पर काला धब्बा जांचें जिससे बाली टूटकर लटक जाती है।',
      'अधिक नाइट्रोजन (यूरिया) वाले खेतों में विशेष रूप से निगरानी करें।',
    ],
    fieldInspectionStepsEn: [
      'Look for spindle/eye-shaped lesions with grayish-white centers and reddish-brown margins.',
      'Check the panicle neck for dark necrotic lesions that cause neck breakage.',
      'Scout fields closely where heavy nitrogen/urea top-dressing was applied.',
    ],
    immediateNonChemicalActions: [
      'यूरिया (नाइट्रोजन) खाद का प्रयोग तुरंत रोकें।',
      'खेत में पानी का स्तर संतुलित रखें और अतिरिक्त खड़ा पानी निकालें।',
      'स्यूडोमोनास फ्लोरोसेंस @ 5 ग्राम/लीटर पानी में मिलाकर छिड़काव करें।',
    ],
    immediateNonChemicalActionsEn: [
      'Halt nitrogenous urea top-dressing immediately.',
      'Maintain balanced field moisture and drain excess stagnant water.',
      'Spray Pseudomonas fluorescens @ 5 g/L water as a biological shield.',
    ],
    preventiveActions: [
      'रोग-प्रतिरोधी किस्मों (जैसे पूसा 44, MTU 1010) का चयन करें।',
      'बुवाई से पहले कार्बेन्डाजिम 2 ग्राम/किग्रा से बीज उपचार करें।',
    ],
    preventiveActionsEn: [
      'Prefer blast-tolerant paddy varieties suited to your region.',
      'Perform seed treatment with Carbendazim @ 2 g/kg seed before sowing.',
    ],
    escalationTriggers: [
      'बाली निकलते समय गर्दन पर कालापन (Neck Blast) दिखाई देने पर।',
    ],
    chemicalDosage: 'Tricyclazole 75% WP @ 0.6 g/L or Isoprothiolane 40% EC @ 1.5 ml/L',
    chemicalDosageHi: 'ट्राइसाइक्लाजोल 75% WP @ 0.6 ग्राम/लीटर या आइसोप्रोथियोलेन 40% EC @ 1.5 मिली/लीटर',
    organicRemedy: 'Pseudomonas fluorescens @ 5 g/L water',
    organicRemedyHi: 'स्यूडोमोनास फ्लोरोसेंस @ 5 ग्राम/लीटर पानी',
    phiDays: 21,
    sourceOrganization: 'ICAR-NRRI (National Rice Research Institute, Cuttack)',
    sourceDocument: 'Rice Blast Management Protocol',
    sourceDate: '2024',
    knowledgeVersion: 'icar-nrri-v4.0',
    status: 'verified',
  },
  {
    cropName: 'Soybean',
    cropHi: 'सोयाबीन',
    issueName: 'Soybean Rust & Pod Borer',
    issueHi: 'सोयाबीन रस्ट (गेरुआ) व फली छेदक',
    category: 'disease',
    affectedPart: 'Lower Foliage & Developing Pods',
    fieldInspectionSteps: [
      'निचली पत्तियों की निचली सतह पर बारीक लाल-भूरे रंग के उभार (Pustules) देखें।',
      'पत्तियों का समय से पहले पीला पड़कर झड़ना जांचें।',
      'फूल और फलियों में छेद करने वाली हरी इल्लियों का निरीक्षण करें।',
    ],
    fieldInspectionStepsEn: [
      'Inspect the underside of lower leaves for tiny brick-red/tan pustules.',
      'Watch for premature yellowing and rapid early defoliation.',
      'Check flowers and developing pods for green pod borer caterpillars.',
    ],
    immediateNonChemicalActions: [
      'खेत में हवा का प्रवाह बनाए रखने के लिए मेड़ों की घास साफ करें।',
      'शाम के समय स्प्रिंकलर से सिंचाई करने से बचें।',
      'नीम अर्क 5% का पहला सुरक्षात्मक छिड़काव करें।',
    ],
    immediateNonChemicalActionsEn: [
      'Clear field bund weeds to maintain healthy airflow through the canopy.',
      'Avoid evening sprinkler irrigation that prolongs leaf wetness.',
      'Apply 5% Neem Seed Kernel Extract (NSKE) as an initial protective spray.',
    ],
    preventiveActions: [
      'उचित कतार दूरी (45 × 5 सेमी) पर बुवाई करें।',
      'सोयाबीन के साथ मक्का या ज्वार की अंतरफसली खेती अपनाएं।',
    ],
    preventiveActionsEn: [
      'Maintain recommended row spacing (45 × 5 cm) for canopy ventilation.',
      'Practice intercropping with maize or sorghum to reduce pest pressure.',
    ],
    escalationTriggers: [
      'फूल आने की अवस्था में रस्ट के दाने ऊपरी पत्तियों तक फैलने पर।',
    ],
    chemicalDosage: 'Hexaconazole 5% EC @ 2.0 ml/L or Tebuconazole 25.9% EC @ 1.5 ml/L',
    chemicalDosageHi: 'हेक्साकोनाजोल 5% EC @ 2.0 मिली/लीटर या टेबुकोनाजोल 25.9% EC @ 1.5 मिली/लीटर',
    organicRemedy: 'Neem Oil 1500 ppm @ 5 ml/L + Trichoderma @ 5 g/L',
    organicRemedyHi: 'नीम तेल 1500 ppm @ 5 मिली/लीटर + ट्राइकोडर्मा @ 5 ग्राम/लीटर',
    phiDays: 15,
    sourceOrganization: 'ICAR-IISR (Indian Institute of Soybean Research, Indore)',
    sourceDocument: 'Soybean Health Advisory Package',
    sourceDate: '2024',
    knowledgeVersion: 'icar-iisr-v2.8',
    status: 'verified',
  },
  {
    cropName: 'Chilli',
    cropHi: 'मिर्च',
    issueName: 'Chilli Leaf Curl & Thrips',
    issueHi: 'मिर्च का मरोड़िया रोग व थ्रिप्स',
    category: 'pest',
    affectedPart: 'Top Tender Leaves & Shoots',
    fieldInspectionSteps: [
      'पत्तियाँ ऊपर की ओर नाव जैसी मुड़ी हुई (Upward Cupping) दिखें तो थ्रिप्स की जांच करें।',
      'पत्तियाँ नीचे की ओर मुड़ी हुई (Downward Cupping) हों तो माइट्स (Mites) का प्रकोप होता है।',
      'पौधों की नई बढ़वार रुक जाना और पत्तियाँ छोटी व सिकुड़ी रह जाना।',
    ],
    fieldInspectionStepsEn: [
      'Upward boat-shaped leaf curling indicates thrips infestation.',
      'Downward curling on leaf undersides indicates broad mite damage.',
      'Check for stunted apical shoots and distorted cluster leaves.',
    ],
    immediateNonChemicalActions: [
      'खेत में प्रति एकड़ 20 नीले और पीले चिपचिपे ट्रैप (Sticky Traps) लगाएं।',
      'खेत के चारों ओर मक्का या ज्वार की 2 कतारें बॉर्डर क्रॉप के रूप में लगाएं।',
      'गंभीर रूप से वायरस ग्रसित पौधों को उखाड़कर नष्ट करें।',
    ],
    immediateNonChemicalActionsEn: [
      'Install 20 blue & yellow sticky traps per acre at crop canopy height.',
      'Grow 2 border rows of maize or sorghum around the field perimeter.',
      'Rogue out and safely dispose of severely virus-infected plants.',
    ],
    preventiveActions: [
      'सफेद मक्खी और थ्रिप्स का समय पर नियंत्रण करें जो वायरस फैलाते हैं।',
      'संतुलित पोषण दें और अत्यधिक यूरिया के प्रयोग से बचें।',
    ],
    preventiveActionsEn: [
      'Control whitefly and thrips early since they transmit leaf curl virus.',
      'Apply balanced nutrition and avoid excessive nitrogen application.',
    ],
    escalationTriggers: [
      'यदि 15% से अधिक पौधों में पत्तियों का गुच्छा (Leaf Curl) बनने लगे।',
    ],
    chemicalDosage: 'Acetamiprid 20% SP @ 0.3 g/L or Fipronil 5% SC @ 2.0 ml/L',
    chemicalDosageHi: 'एसिटामिप्रिड 20% SP @ 0.3 ग्राम/लीटर या फिप्रोनिल 5% SC @ 2.0 मिली/लीटर',
    organicRemedy: 'Neem Oil 10,000 ppm @ 2 ml/L + Verticillium lecanii @ 5 g/L',
    organicRemedyHi: 'नीम तेल 10,000 ppm @ 2 मिली/लीटर + वर्टिसिलियम लेकानी @ 5 ग्राम/लीटर',
    phiDays: 7,
    sourceOrganization: 'ICAR-IIHR (Indian Institute of Horticultural Research, Bengaluru)',
    sourceDocument: 'IPM for Solanaceous Crops',
    sourceDate: '2024',
    knowledgeVersion: 'icar-iihr-v3.0',
    status: 'verified',
  },
];

export default function AdvisoryList() {
  const { lang, t } = useLang();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCrop, setSelectedCrop] = useState<string>('all');
  const [selectedAdvisory, setSelectedAdvisory] = useState<ExtendedAdvisory | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const isIndic = lang !== 'en';

  useEffect(() => {
    if (!selectedAdvisory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedAdvisory(null);
        AdvisoryService.stopSpeaking();
        setIsSpeaking(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedAdvisory]);

  const filteredAdvisories = EXTENDED_ICAR_ADVISORIES.filter((item) => {
    const matchesCrop = selectedCrop === 'all' || item.cropName.toLowerCase() === selectedCrop.toLowerCase();
    const query = searchQuery.toLowerCase();
    const matchesQuery =
      item.cropName.toLowerCase().includes(query) ||
      item.cropHi.includes(query) ||
      item.issueName.toLowerCase().includes(query) ||
      item.issueHi.includes(query) ||
      item.chemicalDosage.toLowerCase().includes(query) ||
      item.chemicalDosageHi.includes(query);
    return matchesCrop && (searchQuery ? matchesQuery : true);
  });

  const handleSpeak = (advisory: ExtendedAdvisory) => {
    if (isSpeaking) {
      AdvisoryService.stopSpeaking();
      setIsSpeaking(false);
    } else {
      const speechText = isIndic
        ? `${advisory.cropHi}। ${advisory.issueHi}। रासायनिक उपचार: ${advisory.chemicalDosageHi}। जैविक उपचार: ${advisory.organicRemedyHi}।`
        : `${advisory.cropName}. ${advisory.issueName}. Chemical treatment: ${advisory.chemicalDosage}. Organic remedy: ${advisory.organicRemedy}.`;
      const ok = AdvisoryService.speakAdvisoryText(speechText, lang);
      if (ok) setIsSpeaking(true);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200 w-full py-2 pb-12">

      {/* Open-Air Header (No Outer Box) */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-emerald-900/10">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-teal-700 to-emerald-700 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
            <BookOpen className="w-5.5 h-5.5 stroke-[2.2]" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-black uppercase tracking-wider text-emerald-800">
              {t('home_kvk_bulletins')}
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight leading-snug">
              {t('advisory_title')}
            </h1>
            <p className="text-xs sm:text-sm text-stone-500 font-medium mt-0.5 line-clamp-2">
              {t('advisory_subtitle')}
            </p>
          </div>
        </div>

        <a
          href="tel:18001801551"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-emerald-50 text-emerald-900 font-black text-xs ring-1 ring-stone-900/[0.08] shadow-2xs flex-shrink-0 transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-emerald-700" />
          <span>1800-180-1551</span>
        </a>
      </div>

      {/* Search + Borderless Crop Filter Strip */}
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === 'hi' ? 'फसल या बीमारी खोजें (उदा. कपास सुंडी, टमाटर झुलसा, ब्लास्ट)...' : 'Search crop or disease (e.g. Cotton Bollworm, Tomato Blight, Blast)...'}
            className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-white ring-1 ring-stone-900/[0.1] shadow-2xs text-xs sm:text-sm font-semibold text-stone-900 placeholder:text-stone-400 outline-none focus:ring-2 focus:ring-teal-600/40"
          />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto pb-0.5 text-xs no-scrollbar">
          <span className="text-stone-500 font-bold flex items-center gap-1 mr-1 flex-shrink-0">
            <Filter className="w-3.5 h-3.5 text-emerald-700" />
          </span>
          {[
            { id: 'all', label: lang === 'hi' ? 'सभी फसलें' : 'All Crops' },
            { id: 'cotton', label: lang === 'hi' ? 'कपास' : 'Cotton' },
            { id: 'tomato', label: lang === 'hi' ? 'टमाटर' : 'Tomato' },
            { id: 'rice', label: lang === 'hi' ? 'धान' : 'Rice' },
            { id: 'soybean', label: lang === 'hi' ? 'सोयाबीन' : 'Soybean' },
            { id: 'chilli', label: lang === 'hi' ? 'मिर्च' : 'Chilli' },
          ].map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCrop(c.id)}
              className={`px-3.5 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
                selectedCrop === c.id
                  ? 'bg-gradient-to-r from-emerald-800 to-teal-800 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-white/85'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Advisory Cards (No Nested Dosage Boxes Inside) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredAdvisories.map((advisory, idx) => (
          <article
            key={idx}
            onClick={() => setSelectedAdvisory(advisory)}
            className="premium-card-interactive hover:!border-teal-600/45 rounded-2xl flex flex-col cursor-pointer group"
          >
            <div className="p-5 flex-1 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap min-w-0 text-[11px] font-bold">
                  <span className="text-[10.5px] font-black uppercase tracking-wider text-teal-800">
                    {isIndic ? advisory.cropHi : advisory.cropName}
                  </span>
                  <span className="text-stone-300">·</span>
                  <span className="text-stone-500">
                    {advisory.category === 'pest' ? (isIndic ? 'कीट' : 'Pest') : (isIndic ? 'रोग' : 'Disease')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSpeak(advisory);
                  }}
                  className="w-8 h-8 rounded-full hover:bg-teal-50 text-stone-500 hover:text-teal-700 flex items-center justify-center transition-colors"
                  title="Listen"
                  aria-label="Listen advisory"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <h2 className="font-black text-base text-stone-900 group-hover:text-teal-900 leading-snug transition-colors">
                {isIndic ? advisory.issueHi : advisory.issueName}
              </h2>

              <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed font-medium">
                {isIndic ? advisory.fieldInspectionSteps[0] : advisory.fieldInspectionStepsEn[0]}
              </p>

              {/* Open Left-Accented Dosages (No Nested Boxes) */}
              <div className="grid grid-cols-2 gap-3.5 pt-2 text-[11px]">
                <div className="pl-2.5 border-l-2 border-teal-600/40">
                  <div className="text-stone-400 font-bold text-[10px] uppercase tracking-wider mb-0.5">
                    {isIndic ? 'दवा मात्रा' : 'Chemical'}
                  </div>
                  <div className="font-extrabold text-teal-950 line-clamp-2">
                    {isIndic ? advisory.chemicalDosageHi : advisory.chemicalDosage}
                  </div>
                </div>
                <div className="pl-2.5 border-l-2 border-emerald-600/40">
                  <div className="text-stone-400 font-bold text-[10px] uppercase tracking-wider mb-0.5">
                    {isIndic ? 'जैविक उपाय' : 'Organic'}
                  </div>
                  <div className="font-bold text-emerald-950 line-clamp-2">
                    {isIndic ? advisory.organicRemedyHi : advisory.organicRemedy}
                  </div>
                </div>
              </div>
            </div>

            <div className="px-5 py-3 border-t border-stone-900/[0.06] flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-stone-500 font-bold">
                <Clock className="w-3.5 h-3.5 text-stone-400" />
                <span>PHI: {advisory.phiDays} {isIndic ? 'दिन' : 'Days'}</span>
              </div>
              <span className="text-teal-800 group-hover:text-teal-950 font-black text-xs flex items-center gap-1">
                <span>{isIndic ? 'पूरी सलाह देखें' : 'Full Plan'}</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Modal (Clean Hairline Sections — Zero Nested Boxes) */}
      {selectedAdvisory && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-4 bg-stone-950/65 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={() => {
            setSelectedAdvisory(null);
            AdvisoryService.stopSpeaking();
            setIsSpeaking(false);
          }}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-3xl shadow-[0_28px_72px_-16px_rgba(15,23,42,0.3)] ring-1 ring-black/10 overflow-hidden flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-5 border-b border-stone-900/[0.07] flex items-center justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap text-[11px] font-bold">
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-teal-500/10 text-teal-800 rounded-full ring-1 ring-teal-600/20">
                    {isIndic ? selectedAdvisory.cropHi : selectedAdvisory.cropName}
                  </span>
                  <span className="text-stone-500">
                    {isIndic ? 'प्रभावित भाग:' : 'Part:'} {selectedAdvisory.affectedPart}
                  </span>
                </div>
                <h3 className="font-black text-base sm:text-lg text-stone-900 leading-snug">
                  {isIndic ? selectedAdvisory.issueHi : selectedAdvisory.issueName}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  onClick={() => handleSpeak(selectedAdvisory)}
                  className="w-9 h-9 rounded-full bg-stone-100 hover:bg-teal-50 text-stone-600 hover:text-teal-700 flex items-center justify-center transition-colors"
                  title="Listen"
                >
                  {isSpeaking ? <VolumeX className="w-4 h-4 text-rose-600" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => {
                    setSelectedAdvisory(null);
                    AdvisoryService.stopSpeaking();
                    setIsSpeaking(false);
                  }}
                  className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-6 divide-y divide-stone-900/[0.07] overflow-y-auto overscroll-contain flex-1">
              <div className="pb-4 space-y-1.5">
                <div className="text-[11px] font-black text-stone-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Search className="w-3.5 h-3.5 text-teal-700" />
                  <span>{isIndic ? '1. खेत में जांच के कदम' : '1. Field Inspection Steps'}</span>
                </div>
                <ul className="text-xs text-stone-700 space-y-1 list-disc list-inside leading-relaxed">
                  {(isIndic ? selectedAdvisory.fieldInspectionSteps : selectedAdvisory.fieldInspectionStepsEn).map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </div>

              <div className="py-4 space-y-1.5">
                <div className="text-[11px] font-black text-emerald-900 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{isIndic ? '2. तुरंत जैविक व गैर-रासायनिक कदम' : '2. Immediate Bio & Non-Chemical Actions'}</span>
                </div>
                <ul className="text-xs text-emerald-950 space-y-1 list-disc list-inside leading-relaxed">
                  {(isIndic ? selectedAdvisory.immediateNonChemicalActions : selectedAdvisory.immediateNonChemicalActionsEn).map((act, i) => (
                    <li key={i}>{act}</li>
                  ))}
                </ul>
              </div>

              <div className="py-4 space-y-2">
                <div className="text-[11px] font-black text-teal-900 uppercase tracking-wider flex items-center gap-1.5">
                  <FlaskConical className="w-3.5 h-3.5 text-teal-700" />
                  <span>{isIndic ? '3. अनुमोदित रासायनिक दवा एवं मात्रा' : '3. Approved Chemical Dosage'}</span>
                </div>
                <div className="pl-3 border-l-[3px] border-teal-600 text-xs">
                  <div className="font-black text-teal-950 text-sm mb-0.5">
                    {isIndic ? selectedAdvisory.chemicalDosageHi : selectedAdvisory.chemicalDosage}
                  </div>
                  <div className="text-[11px] text-stone-600">
                    {isIndic
                      ? `सुबह 10 बजे से पहले या शाम 4 बजे के बाद छिड़काव करें। सुरक्षित तुड़ाई अंतराल (PHI): ${selectedAdvisory.phiDays} दिन।`
                      : `Spray before 10 AM or after 4 PM. Safe Pre-Harvest Interval (PHI): ${selectedAdvisory.phiDays} days.`}
                  </div>
                </div>
              </div>

              <div className="py-4 space-y-1.5">
                <div className="text-[11px] font-black text-sky-900 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-700" />
                  <span>{isIndic ? '4. दीर्घकालिक बचाव (Prevention)' : '4. Long-Term Prevention'}</span>
                </div>
                <ul className="text-xs text-stone-700 space-y-1 list-disc list-inside leading-relaxed">
                  {(isIndic ? selectedAdvisory.preventiveActions : selectedAdvisory.preventiveActionsEn).map((prev, i) => (
                    <li key={i}>{prev}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 text-[11px] text-stone-500 flex items-center justify-between flex-wrap gap-1.5">
                <span className="flex items-center gap-1">
                  <Info className="w-3 h-3 text-teal-700" />
                  {selectedAdvisory.sourceOrganization} ({selectedAdvisory.sourceDocument})
                </span>
                <span className="font-mono text-[10px] text-stone-400">{selectedAdvisory.knowledgeVersion}</span>
              </div>
            </div>

            <div className="p-3.5 bg-stone-50 border-t border-stone-900/[0.06] flex items-center justify-between">
              <a
                href="tel:18001801551"
                className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{isIndic ? 'KVK वैज्ञानिक से बात करें (1800-180-1551)' : 'Call KVK Scientist (1800-180-1551)'}</span>
              </a>

              <button
                onClick={() => {
                  setSelectedAdvisory(null);
                  AdvisoryService.stopSpeaking();
                  setIsSpeaking(false);
                }}
                className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs"
              >
                {isIndic ? 'बंद करें' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
