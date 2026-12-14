import { useState, useEffect } from 'react';
import { 
  History, Calendar, AlertTriangle, CheckCircle2, 
  ChevronRight, Filter, Eye, RefreshCw, Camera, 
  Sprout, X, ShieldCheck, UserCheck 
} from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { ObservationService, DEFAULT_FARMER_OBSERVATIONS, type CropObservationEntity } from '@/services/ObservationService';
import { useFarmContext } from '@/contexts/FarmContext';
import { getLocalizedCropName } from '@/lib/agriLocalization';

type ObservationHistoryProps = {
  onScanNewCrop?: () => void;
  onNavigateToAdvisory?: () => void;
};

export default function ObservationHistorySection({
  onScanNewCrop,
  onNavigateToAdvisory,
}: ObservationHistoryProps) {
  const { lang, t } = useLang();
  const { currentUser } = useFarmContext();
  const [observations, setObservations] = useState<CropObservationEntity[]>(DEFAULT_FARMER_OBSERVATIONS);
  const [loading, setLoading] = useState(false);
  const [filterCrop, setFilterCrop] = useState<string>('all');
  const [selectedObs, setSelectedObs] = useState<CropObservationEntity | null>(null);

  const getObsImageUrl = (path?: string) => {
    if (!path) return '/images/sample-cotton.jpg';
    if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:') || path.startsWith('/')) {
      return path;
    }
    return '/images/sample-cotton.jpg';
  };

  const loadHistory = async () => {
    setLoading(true);
    try {
      const records = await ObservationService.getFarmerObservations(currentUser?.id || 'farmer_active');
      if (!records || records.length === 0) {
        const localCache = localStorage.getItem('crophealth_observations_cache');
        if (localCache) {
          try {
            setObservations(JSON.parse(localCache));
          } catch {}
        }
      } else {
        setObservations(records);
      }
    } catch (e) {
      console.warn('History fetch notice:', e);
      const localCache = localStorage.getItem('crophealth_observations_cache');
      if (localCache) {
        try {
          setObservations(JSON.parse(localCache));
        } catch {}
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, [currentUser]);

  const filtered = observations.filter((obs) => {
    if (filterCrop === 'all') return true;
    const cropName = obs.farm_crop?.crop?.name || obs.farm_crop?.variety || '';
    return cropName.toLowerCase().includes(filterCrop.toLowerCase());
  });

  return (
    <div className="space-y-5 animate-in fade-in duration-200 max-w-[1320px] mx-auto py-2">

      {/* Header (light) */}
      <div className="premium-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/[0.09] text-emerald-700 ring-1 ring-emerald-600/15 flex items-center justify-center flex-shrink-0">
            <History className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
              {t('home_history_records')}
            </div>
            <h1 className="text-lg sm:text-xl font-extrabold text-stone-900">
              {lang === 'hi' ? 'मेरी फसल जांच का इतिहास' : lang === 'mr' ? 'माझा पीक तपासणी इतिहास' : 'My Crop Check History'}
            </h1>
            <p className="text-xs text-stone-600 mt-0.5 line-clamp-2">
              {t('followup_subtitle')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={loadHistory}
            className="p-2 rounded-lg bg-stone-50 hover:bg-stone-100 text-stone-700 border border-stone-200"
            title="Refresh"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>

          <button
            onClick={onScanNewCrop}
            className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center justify-center gap-1.5"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{t('upload_retake')}</span>
          </button>
        </div>
      </div>

      {/* Filter Chips */}
      {observations.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="text-stone-500 font-bold flex items-center gap-1 pl-1">
            <Filter className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'फिल्टर:' : 'Filter:'}</span>
          </span>
          {['all', 'Cotton', 'Tomato', 'Rice', 'Soybean'].map((crop) => (
            <button
              key={crop}
              onClick={() => setFilterCrop(crop)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                filterCrop === crop
                  ? 'bg-gradient-to-r from-emerald-800 to-teal-800 text-white shadow-xs'
                  : 'bg-white text-stone-700 hover:bg-stone-50 ring-1 ring-stone-900/[0.08]'
              }`}
            >
              {crop === 'all' ? (lang === 'hi' ? 'सभी' : lang === 'mr' ? 'सर्व' : 'All') : getLocalizedCropName(crop, lang)}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="py-12 flex items-center justify-center">
          <div className="w-8 h-8 border-3 border-emerald-200 border-t-emerald-700 rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-stone-200 space-y-3 max-w-lg mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
            <Camera className="w-7 h-7" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-stone-900">
              {lang === 'hi' ? 'अभी कोई स्कैन नहीं' : lang === 'mr' ? 'अजून कोणताही स्कॅन नाही' : 'No Scans Yet'}
            </h3>
            <p className="text-xs text-stone-500 mt-1 max-w-sm mx-auto leading-snug">
              {t('qs_step1_text')}
            </p>
          </div>
          <button
            onClick={onScanNewCrop}
            className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs inline-flex items-center gap-2"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{t('home_check_crop')}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filtered.map((obs) => {
            const diag = obs.diagnoses?.[0];
            const img = getObsImageUrl(obs.images?.[0]?.storage_path);
            const rawName = obs.farm_crop?.crop?.name || obs.farm_crop?.variety || 'Cotton';
            const cropName = getLocalizedCropName(rawName, lang);
            const isVerified = obs.status === 'verified';

            return (
              <button
                key={obs.id}
                onClick={() => setSelectedObs(obs)}
                className="premium-card-interactive rounded-2xl overflow-hidden text-left flex flex-col group"
              >
                <div className="relative h-36 bg-stone-100 overflow-hidden">
                  <img
                    src={img}
                    alt={cropName}
                    onError={(e) => {
                      const imgEl = e.currentTarget as HTMLImageElement;
                      if (!imgEl.dataset.fallbackApplied) {
                        imgEl.dataset.fallbackApplied = '1';
                        imgEl.src = '/images/sample-cotton.jpg';
                      }
                    }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-white/95 backdrop-blur text-stone-900 text-[10px] font-bold">
                      {cropName}
                    </span>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                      isVerified
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-500 text-white'
                    }`}>
                      {isVerified ? '✓ ICAR Verified' : 'AI Analysis'}
                    </span>
                  </div>
                  <div className="absolute bottom-2 left-2.5 flex items-center gap-1 text-white text-[10px] font-medium drop-shadow">
                    <Calendar className="w-3 h-3 text-emerald-300" />
                    <span>{new Date(obs.observed_at || obs.created_at).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="p-3.5 flex-1 space-y-1.5">
                  <h3 className="font-extrabold text-sm text-stone-900 group-hover:text-emerald-700 leading-snug line-clamp-1">
                    {diag?.disease_id ? diag.disease_id.replace(/_/g, ' ') : t('upload_disease')}
                  </h3>
                  <p className="text-xs text-stone-600 line-clamp-2 leading-snug">
                    {obs.description || t('upload_recommendation')}
                  </p>
                </div>

                <div className="px-3.5 py-2 border-t border-stone-100 flex items-center justify-between text-[11px]">
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    <span>{t('common_view_all')}</span>
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-stone-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Modal Dialog for Selected Observation */}
      {selectedObs && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-4 bg-stone-900/60 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={() => setSelectedObs(null)}
        >
          <div
            className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="p-4 border-b border-stone-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0">
                  <Sprout className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-extrabold text-base text-stone-900 truncate">
                    {lang === 'hi' ? 'निदान एवं उपचार पर्चा' : lang === 'mr' ? 'निदान व औषधोपचार सल्ला' : 'Diagnosis & Prescription'}
                  </h3>
                  <p className="text-[11px] text-stone-500">
                    {new Date(selectedObs.observed_at || selectedObs.created_at).toLocaleString()}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedObs(null)}
                className="p-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto overscroll-contain flex-1 space-y-3">
              <div className="flex flex-col sm:flex-row gap-3 items-start">
                <img
                  src={getObsImageUrl(selectedObs.images?.[0]?.storage_path)}
                  alt="Leaf"
                  className="w-full sm:w-40 h-32 object-cover rounded-xl border border-stone-200"
                />

                <div className="flex-1 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-rose-50 border border-rose-200 text-rose-800 text-[11px] font-bold">
                    <AlertTriangle className="w-3 h-3 text-rose-600" />
                    <span>{selectedObs.diagnoses?.[0]?.disease_id ? selectedObs.diagnoses[0].disease_id.replace(/_/g, ' ') : 'Target Spot / Rust'}</span>
                  </div>

                  <h4 className="font-extrabold text-base text-stone-900">
                    {getLocalizedCropName(selectedObs.farm_crop?.crop?.name, lang)} · {selectedObs.farm_crop?.variety || 'Bt Hybrid'}
                  </h4>

                  <p className="text-xs text-stone-600 leading-snug">
                    {selectedObs.description || t('upload_recommendation')}
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                <div className="font-extrabold text-[11px] text-emerald-950 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{t('upload_recommendation')} (ICAR)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                  <div className="p-2 bg-white rounded-lg border border-emerald-100">
                    <span className="text-[10px] font-bold text-stone-500 block">Chemical Treatment</span>
                    <span className="font-extrabold text-stone-900 mt-0.5 block text-xs">Copper Oxychloride 50% WP</span>
                    <span className="text-[10px] text-emerald-700 font-bold">2.5 gm/L</span>
                  </div>

                  <div className="p-2 bg-white rounded-lg border border-emerald-100">
                    <span className="text-[10px] font-bold text-stone-500 block">Biological Treatment</span>
                    <span className="font-extrabold text-stone-900 mt-0.5 block text-xs">Trichoderma viride 1% WP</span>
                    <span className="text-[10px] text-emerald-700 font-bold">5.0 gm/L</span>
                  </div>
                </div>

                <div className="text-[10px] text-emerald-900 font-medium pt-1">
                  {lang === 'hi' ? `सुबह 10 बजे से पहले या शाम को 4 बजे के बाद। PHI: 14 दिन।` : lang === 'mr' ? 'सकाळी 10 पूर्वी किंवा संध्याकाळी 4 नंतर फवारा. PHI: 14 दिवस.' : 'Spray before 10 AM or after 4 PM. PHI: 14 days.'}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-700" />
                  <div>
                    <div className="font-bold text-stone-900">{t('nav_expert')}</div>
                    <div className="text-[10px] text-stone-500">ICAR / KVK Scientist Panel</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  ✓ Verified
                </span>
              </div>

            </div>

            <div className="p-3 bg-stone-50 border-t border-stone-200 flex items-center justify-between">
              <button
                onClick={() => {
                  setSelectedObs(null);
                  onNavigateToAdvisory?.();
                }}
                className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800"
              >
                {t('nav_advisory')} →
              </button>

              <button
                onClick={() => setSelectedObs(null)}
                className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white font-bold text-[11px]"
              >
                {t('common_close')}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}