import { useState, useEffect } from 'react';
import { FileText, Flame, CloudRain, Bug, TrendingUp, AlertTriangle, BarChart3 } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { supabase, type CropReport, type DiseaseHotspot, type WeatherRisk, type PestTrap } from '@/lib/supabase';
import { Section, SectionHeader, Card, StatCard, LoadingState, EmptyState, SolidBadge, type Tone } from './ui';

const HOTSPOT_TONE: Record<string, Tone> = { active: 'red', contained: 'amber', resolved: 'green' };

const DEFAULT_DEMO_REPORTS: CropReport[] = [
  { id: 'rep_1', reporter_name: 'Ramesh Patil', crop_type: 'Cotton', crop_stage: 'Flowering', variety: 'Bt Cotton', soil_condition: 'Black Cotton', location_name: 'Yavatmal, MH', latitude: 20.3888, longitude: 78.1204, image_url: null, symptom_description: 'Boll infestation detected', detected_disease: 'Pink Bollworm (गुलाबी सुंडी)', confidence_score: 0.96, severity: 'high', status: 'verified', language: 'hi', created_at: new Date(Date.now() - 3600000 * 4).toISOString() },
  { id: 'rep_2', reporter_name: 'Suresh Deshmukh', crop_type: 'Tomato', crop_stage: 'Fruiting', variety: 'Abhinav Hybrid', soil_condition: 'Loamy', location_name: 'Nashik, MH', latitude: 20.0059, longitude: 73.7898, image_url: null, symptom_description: 'Foliar concentric lesions', detected_disease: 'Early Blight (अगेती झुलसा)', confidence_score: 0.95, severity: 'high', status: 'verified', language: 'hi', created_at: new Date(Date.now() - 3600000 * 8).toISOString() },
  { id: 'rep_3', reporter_name: 'Mahesh Kulkarni', crop_type: 'Soybean', crop_stage: 'Pod Formation', variety: 'JS-335', soil_condition: 'Black Soil', location_name: 'Sangli, MH', latitude: 16.8524, longitude: 74.5815, image_url: null, symptom_description: 'Pustules on lower leaves', detected_disease: 'Soybean Rust (सोयाबीन गेरुआ)', confidence_score: 0.94, severity: 'moderate', status: 'verified', language: 'mr', created_at: new Date(Date.now() - 3600000 * 12).toISOString() },
  { id: 'rep_4', reporter_name: 'Harpreet Singh', crop_type: 'Rice', crop_stage: 'Panicle', variety: 'Pusa 44', soil_condition: 'Alluvial', location_name: 'Ludhiana, PB', latitude: 30.901, longitude: 75.8573, image_url: null, symptom_description: 'Spindle-shaped leaf spots', detected_disease: 'Rice Blast (धान का ब्लास्ट)', confidence_score: 0.93, severity: 'moderate', status: 'verified', language: 'pa', created_at: new Date(Date.now() - 3600000 * 18).toISOString() },
  { id: 'rep_5', reporter_name: 'Kisan Rao', crop_type: 'Cotton', crop_stage: 'Vegetative', variety: 'Bt Cotton II', soil_condition: 'Black Cotton', location_name: 'Solapur, MH', latitude: 17.6599, longitude: 75.9064, image_url: null, symptom_description: 'Upward leaf curling', detected_disease: 'Leaf Curl Virus', confidence_score: 0.91, severity: 'moderate', status: 'pending_expert', language: 'hi', created_at: new Date(Date.now() - 3600000 * 24).toISOString() },
  { id: 'rep_6', reporter_name: 'Anita Pawar', crop_type: 'Tomato', crop_stage: 'Vegetative', variety: 'Arka Rakshak', soil_condition: 'Red Loam', location_name: 'Pune, MH', latitude: 18.5204, longitude: 73.8567, image_url: null, symptom_description: 'Mines on upper canopy', detected_disease: 'Tomato Leaf Miner (पिनवर्म)', confidence_score: 0.89, severity: 'low', status: 'verified', language: 'mr', created_at: new Date(Date.now() - 3600000 * 36).toISOString() },
  { id: 'rep_7', reporter_name: 'Vikram Jadhav', crop_type: 'Sugarcane', crop_stage: 'Grand Growth', variety: 'Co-86032', soil_condition: 'Clay Loam', location_name: 'Kolhapur, MH', latitude: 16.705, longitude: 74.2433, image_url: null, symptom_description: 'Stem reddening', detected_disease: 'Red Rot', confidence_score: 0.94, severity: 'high', status: 'verified', language: 'mr', created_at: new Date(Date.now() - 3600000 * 48).toISOString() },
  { id: 'rep_8', reporter_name: 'Raju Verma', crop_type: 'Rice', crop_stage: 'Tillering', variety: 'MTU 1010', soil_condition: 'Alluvial', location_name: 'Raipur, CG', latitude: 21.2514, longitude: 81.6296, image_url: null, symptom_description: 'Hopper burn symptoms', detected_disease: 'Brown Plant Hopper (BPH)', confidence_score: 0.92, severity: 'moderate', status: 'verified', language: 'hi', created_at: new Date(Date.now() - 3600000 * 52).toISOString() },
];

const DEFAULT_DEMO_HOTSPOTS: DiseaseHotspot[] = [
  { id: 'hs_1', location_name: 'Yavatmal Core Cluster', disease_type: 'Cotton Pink Bollworm', crop_type: 'Cotton', latitude: 20.3888, longitude: 78.1204, intensity: 'high', affected_area_acres: 420, status: 'active', created_at: new Date().toISOString() },
  { id: 'hs_2', location_name: 'Nashik Valley North', disease_type: 'Tomato Early Blight', crop_type: 'Tomato', latitude: 20.0059, longitude: 73.7898, intensity: 'high', affected_area_acres: 280, status: 'active', created_at: new Date().toISOString() },
  { id: 'hs_3', location_name: 'Sangli APMC Belt', disease_type: 'Soybean Rust', crop_type: 'Soybean', latitude: 16.8524, longitude: 74.5815, intensity: 'moderate', affected_area_acres: 165, status: 'contained', created_at: new Date().toISOString() },
];

const DEFAULT_DEMO_WEATHER: WeatherRisk[] = [
  { id: 'w_1', location_name: 'Yavatmal Core Belt', latitude: 20.3888, longitude: 78.1204, temperature: 29, humidity: 86, rainfall: 2.4, wind_speed: 12, risk_level: 'high', disease_risk: 'Heavy Humidity & Fungal Risk', forecast_date: new Date(Date.now() + 86400000).toISOString().split('T')[0], created_at: new Date().toISOString() },
  { id: 'w_2', location_name: 'Nashik Agro Zone', latitude: 20.0059, longitude: 73.7898, temperature: 27, humidity: 64, rainfall: 0, wind_speed: 22, risk_level: 'high', disease_risk: 'High Wind Drift (>22 km/h)', forecast_date: new Date(Date.now() + 86400000).toISOString().split('T')[0], created_at: new Date().toISOString() },
];

const DEFAULT_DEMO_TRAPS: PestTrap[] = [
  { id: 'tr_1', trap_id: 'TRAP-SL-04', location_name: 'Solapur Trap #04', latitude: 17.6599, longitude: 75.9064, pest_type: 'Pink Bollworm', count: 42, crop_type: 'Cotton', risk_level: 'high', observation_date: new Date().toISOString().split('T')[0], notes: 'ETL threshold exceeded (42 vs 25 limit)', created_at: new Date().toISOString() },
  { id: 'tr_2', trap_id: 'TRAP-NS-02', location_name: 'Nashik Trap #02', latitude: 20.0059, longitude: 73.7898, pest_type: 'Grapes Thrips', count: 28, crop_type: 'Grapes', risk_level: 'high', observation_date: new Date().toISOString().split('T')[0], notes: 'Sticky trap count above advisory limit', created_at: new Date().toISOString() },
];

export default function Dashboard() {
  const { t } = useLang();
  const [reports, setReports] = useState<CropReport[]>(DEFAULT_DEMO_REPORTS);
  const [hotspots, setHotspots] = useState<DiseaseHotspot[]>(DEFAULT_DEMO_HOTSPOTS);
  const [weather, setWeather] = useState<WeatherRisk[]>(DEFAULT_DEMO_WEATHER);
  const [traps, setTraps] = useState<PestTrap[]>(DEFAULT_DEMO_TRAPS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [{ data: r }, { data: h }, { data: w }, { data: tr }] = await Promise.all([
          supabase.from('crop_reports').select('*').order('created_at', { ascending: false }),
          supabase.from('disease_hotspots').select('*'),
          supabase.from('weather_risks').select('*'),
          supabase.from('pest_traps').select('*'),
        ]);
        if (r && r.length > 0) setReports(r);
        if (h && h.length > 0) setHotspots(h);
        if (w && w.length > 0) setWeather(w);
        if (tr && tr.length > 0) setTraps(tr);
      } catch {
        // Retain default demo telemetry
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const activeHotspots = hotspots.filter((h) => h.status === 'active').length;
  const highRiskWeather = weather.filter((w) => w.risk_level === 'high').length;
  const highRiskTraps = traps.filter((tr) => tr.risk_level === 'high').length;

  const cropCounts: Record<string, number> = {};
  reports.forEach((r) => {
    cropCounts[r.crop_type] = (cropCounts[r.crop_type] || 0) + 1;
  });
  const maxCropCount = Math.max(...Object.values(cropCounts), 1);

  const severityCounts: Record<string, number> = { high: 0, moderate: 0, low: 0, unknown: 0 };
  reports.forEach((r) => {
    severityCounts[r.severity] = (severityCounts[r.severity] || 0) + 1;
  });

  const totalData = reports.length + hotspots.length + weather.length + traps.length;

  return (
    <Section id="dashboard" tone="green">
      <SectionHeader title={t('dashboard_title')} subtitle={t('dashboard_subtitle')} />

      {loading ? (
        <LoadingState />
      ) : totalData === 0 ? (
        <EmptyState icon={<BarChart3 className="w-6 h-6" />} title={t('common_none')} description={t('dashboard_subtitle')} />
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
            <StatCard icon={<FileText className="w-4 h-4 text-white" />} value={reports.length} label={t('dashboard_total_reports')} tone="green" />
            <StatCard icon={<Flame className="w-4 h-4 text-white" />} value={activeHotspots} label={t('dashboard_active_hotspots')} tone="red" />
            <StatCard icon={<CloudRain className="w-4 h-4 text-white" />} value={highRiskWeather} label={t('dashboard_high_risk_weather')} tone="blue" />
            <StatCard icon={<Bug className="w-4 h-4 text-white" />} value={highRiskTraps} label={t('dashboard_high_risk_traps')} tone="amber" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">
            <Card className="p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm sm:text-base">
                <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4" />
                </span>
                {t('dashboard_reports_by_crop')}
              </h3>
              {Object.keys(cropCounts).length === 0 ? (
                <p className="text-sm text-gray-400 py-4">{t('common_none')}</p>
              ) : (
                <div className="space-y-2.5">
                  {Object.entries(cropCounts)
                    .sort((a, b) => b[1] - a[1])
                    .map(([crop, count]) => (
                      <div key={crop} className="flex items-center gap-3">
                        <div className="w-20 text-xs sm:text-sm text-gray-600 font-medium flex-shrink-0 truncate">{crop}</div>
                        <div className="flex-1 h-7 bg-gray-100 rounded-lg overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-400 to-green-500 rounded-lg flex items-center justify-end pr-2 transition-all"
                            style={{ width: `${(count / maxCropCount) * 100}%` }}
                          >
                            <span className="text-[11px] text-white font-bold">{count}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </Card>

            <Card className="p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm sm:text-base">
                <span className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4" />
                </span>
                {t('dashboard_severity_dist')}
              </h3>
              <div className="grid grid-cols-4 gap-2 sm:gap-3 items-end pt-2">
                {[
                  { label: t('upload_severity_high'), value: severityCounts.high, color: 'from-rose-400 to-red-500' },
                  { label: t('upload_severity_moderate'), value: severityCounts.moderate, color: 'from-amber-400 to-orange-500' },
                  { label: t('upload_severity_low'), value: severityCounts.low, color: 'from-emerald-400 to-green-500' },
                  { label: t('upload_severity_unknown'), value: severityCounts.unknown, color: 'from-gray-300 to-gray-400' },
                ].map((s, i) => {
                  const maxVal = Math.max(...Object.values(severityCounts), 1);
                  return (
                    <div key={i} className="flex flex-col items-center gap-1.5">
                      <div className="text-base sm:text-lg font-bold text-gray-900">{s.value}</div>
                      <div className="w-full h-24 bg-gray-100 rounded-lg overflow-hidden flex items-end">
                        <div className={`w-full bg-gradient-to-b ${s.color} rounded-b-lg transition-all duration-500`} style={{ height: `${(s.value / maxVal) * 100}%` }} />
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-gray-500 text-center font-medium leading-tight">{s.label}</div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <Card className="p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2 text-sm sm:text-base">
                <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </span>
                {t('dashboard_recent_reports')}
              </h3>
              {reports.length === 0 ? (
                <p className="text-sm text-gray-400 py-2">{t('common_none')}</p>
              ) : (
                <div className="space-y-1.5 max-h-80 overflow-y-auto -mr-1 pr-1 scrollbar-thin">
                  {reports.slice(0, 10).map((r) => (
                    <div key={r.id} className="flex items-center justify-between gap-2 p-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-gray-900 text-xs sm:text-sm truncate">{r.reporter_name} · {r.crop_type}</div>
                        <div className="text-[11px] text-gray-500 truncate">{r.detected_disease || 'Pending'} · {r.location_name}</div>
                      </div>
                      <div className="text-[10px] sm:text-xs text-gray-400 flex-shrink-0">{new Date(r.created_at).toLocaleDateString()}</div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            <Card className="p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2 text-sm sm:text-base">
                <span className="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center">
                  <Flame className="w-4 h-4" />
                </span>
                {t('dashboard_hotspot_list')}
              </h3>
              {hotspots.length === 0 ? (
                <p className="text-sm text-gray-400 py-2">{t('common_none')}</p>
              ) : (
                <div className="space-y-1.5 max-h-80 overflow-y-auto -mr-1 pr-1 scrollbar-thin">
                  {hotspots.map((h) => (
                    <div key={h.id} className="flex items-center justify-between gap-2 p-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-gray-900 text-xs sm:text-sm truncate">{h.location_name}</div>
                        <div className="text-[11px] text-gray-500 truncate">{h.disease_type} · {h.crop_type}</div>
                      </div>
                      <SolidBadge tone={HOTSPOT_TONE[h.status] || 'green'}>{t(`hotspot_${h.status}`)}</SolidBadge>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </>
      )}
    </Section>
  );
}
