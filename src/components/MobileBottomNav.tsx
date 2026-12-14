import { useRef } from 'react';
import { Home, CloudRain, Camera, User, Store } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { useFarmContext } from '@/contexts/FarmContext';

interface MobileBottomNavProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  onOpenAccount?: () => void;
}

export default function MobileBottomNav({ activeSection, onNavigate, onOpenAccount }: MobileBottomNavProps) {
  const { lang } = useLang();
  const { currentUser } = useFarmContext();
  const directCameraInputRef = useRef<HTMLInputElement>(null);

  const accountLabel = currentUser
    ? (currentUser.fullName ? currentUser.fullName.split(' ')[0] : (lang === 'hi' ? 'प्रोफाइल' : 'Profile'))
    : (lang === 'hi' ? 'खाता' : 'Account');

  const navItems = [
    {
      id: 'home',
      label: lang === 'hi' ? 'होम' : lang === 'mr' ? 'मुख्य' : 'Home',
      icon: Home,
    },
    {
      id: 'medical-map',
      label: lang === 'hi' ? 'दुकानें' : lang === 'mr' ? 'दुकाने' : 'Agro Stores',
      icon: Store,
    },
    {
      id: 'report',
      label: lang === 'hi' ? 'फसल जांच' : lang === 'mr' ? 'पीक तपासणी' : 'Check Crop',
      icon: Camera,
      primary: true,
    },
    {
      id: 'weather',
      label: lang === 'hi' ? 'मौसम' : lang === 'mr' ? 'हवामान' : 'Weather',
      icon: CloudRain,
    },
    {
      id: 'account',
      label: accountLabel,
      icon: User,
      isAccountAction: true,
    },
  ];

  // Handle direct 1-tap camera capture
  const handlePrimaryCameraClick = () => {
    onNavigate('report');
    directCameraInputRef.current?.click();
  };

  const handleCameraFileCaptured = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const directScanEvent = new CustomEvent<File>('crophealth-direct-scan', { detail: file });
      window.dispatchEvent(directScanEvent);
    }
    if (directCameraInputRef.current) directCameraInputRef.current.value = '';
  };

  return (
    <>
      {/* Invisible Native Mobile Camera Capture Shutter */}
      <input
        ref={directCameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleCameraFileCaptured}
      />

      {/* Forest-Emerald Glass Mobile Dock */}
      <nav 
        aria-label="Mobile Bottom Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-gradient-to-r from-[#07211a]/95 via-[#0b2b22]/95 to-[#08221b]/95 backdrop-blur-xl text-white border-t border-emerald-400/25 shadow-[0_-10px_32px_-8px_rgba(4,47,36,0.45)] px-2 pt-1.5 pb-2.5 safe-area-pb"
      >
        <div className="flex items-center justify-around max-w-md mx-auto relative">
          
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            const Icon = item.icon;

            const handleClick = () => {
              if (item.isAccountAction && onOpenAccount) {
                onOpenAccount();
              } else {
                onNavigate(item.id);
              }
            };

            // -------------------------------------------------------------
            // CENTER ELEVATED CAMERA SHUTTER (FLUSH MINT-EMERALD DISC)
            // -------------------------------------------------------------
            if (item.primary) {
              return (
                <div key={item.id} className="relative -mt-5 flex flex-col items-center z-10 px-1">
                  <button
                    type="button"
                    onClick={handlePrimaryCameraClick}
                    aria-current={isActive ? 'page' : undefined}
                    className="relative group focus:outline-none select-none active:scale-90 transition-transform duration-150"
                    aria-label={item.label}
                  >
                    <div className={`w-[50px] h-[50px] sm:w-[54px] sm:h-[54px] rounded-full flex items-center justify-center transition-all duration-150 ring-[3px] ring-[#09241d] ${
                      isActive 
                        ? 'bg-gradient-to-tr from-emerald-300 via-teal-200 to-emerald-400 text-stone-950 shadow-[0_6px_22px_rgba(52,211,153,0.55)] scale-105' 
                        : 'bg-gradient-to-tr from-emerald-500 via-emerald-400 to-teal-300 hover:from-emerald-400 hover:to-teal-200 text-stone-950 shadow-[0_6px_20px_rgba(16,185,129,0.4)]'
                    }`}>
                      <Icon className="w-5.5 h-5.5 stroke-[2.5]" />
                    </div>
                  </button>

                  <span className={`text-[11px] font-bold tracking-tight mt-1 ${
                    isActive ? 'text-emerald-200' : 'text-emerald-100/90'
                  }`}>
                    {item.label}
                  </span>
                </div>
              );
            }

            // -------------------------------------------------------------
            // STANDARD NAVIGATION ICONS
            // -------------------------------------------------------------
            return (
              <button
                key={item.id}
                type="button"
                onClick={handleClick}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center py-1.5 px-2.5 rounded-xl transition-all duration-150 min-w-[56px] min-h-[44px] active:scale-95 ${
                  isActive
                    ? 'text-white font-bold bg-emerald-400/15 ring-1 ring-emerald-300/25'
                    : 'text-emerald-100/70 hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 transition-transform duration-150 ${
                  isActive ? 'stroke-[2.3] text-emerald-300 scale-105' : 'stroke-[1.9]'
                }`} />
                <span className={`text-[10.5px] mt-0.5 tracking-tight ${
                  isActive ? 'font-bold text-white' : 'font-medium text-emerald-100/75'
                }`}>
                  {item.label}
                </span>
              </button>
            );
          })}

        </div>
      </nav>
    </>
  );
}
