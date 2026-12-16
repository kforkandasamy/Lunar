import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import CharacteristicsPage from './components/CharacteristicsPage.jsx';
import FriendsPage from './components/FriendsPage.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
import OnboardingForm from './components/OnboardingForm.jsx';
import ProPage from './components/ProPage.jsx';
import ReadingStage from './components/ReadingStage.jsx';
import TopNav from './components/TopNav.jsx';
import { generateDailyReading } from './lib/horoscopeService.js';

const MoonCanvas = lazy(() => import('./components/MoonCanvas.jsx'));

const STORAGE_KEY = 'lunar.birthProfile.v1';
const PRO_STORAGE_KEY = 'lunar.proActive.v1';
const VALID_PAGES = new Set(['today', 'friends', 'characteristics', 'pro']);

function readStoredProfile() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.birthDate && parsed.birthTime) {
      return {
        birthDate: String(parsed.birthDate),
        birthTime: String(parsed.birthTime),
        birthCity: parsed.birthCity ? String(parsed.birthCity) : '',
      };
    }
  } catch {
    // Ignore malformed storage entries
  }
  return null;
}

function readStoredPro() {
  try {
    return window.localStorage.getItem(PRO_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function readInitialPage() {
  const hash = window.location.hash.replace('#', '');
  return VALID_PAGES.has(hash) ? hash : 'today';
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export default function App() {
  const [profile, setProfile] = useState(() => readStoredProfile());
  const [isEditing, setIsEditing] = useState(() => readStoredProfile() === null);
  const [moonReady, setMoonReady] = useState(false);
  const [activePage, setActivePage] = useState(() => readInitialPage());
  const [isPro, setIsPro] = useState(() => readStoredPro());
  const [moonBounds, setMoonBounds] = useState({ x: 640, y: 360, diameter: 340 });

  const reducedMotion = useReducedMotion();
  const scrollTargetRef = useRef(0);

  const reading = useMemo(() => {
    if (!profile) return null;
    return generateDailyReading(profile, new Date());
  }, [profile]);

  const showMoonExperience = Boolean(profile && !isEditing);

  // Lock page-level scrolling on the Home moon page so only scrolling on the moon turns it
  useEffect(() => {
    const lockViewport = showMoonExperience && activePage === 'today';
    document.body.classList.toggle('is-moon-locked', lockViewport);
    if (!lockViewport) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    return () => document.body.classList.remove('is-moon-locked');
  }, [showMoonExperience, activePage]);

  // Sync browser hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace('#', '');
      if (VALID_PAGES.has(next)) setActivePage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((page) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
  }, []);

  const handleProfileSubmit = useCallback((nextProfile) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProfile));
    } catch {
      // Safe fallback if storage is restricted
    }
    scrollTargetRef.current = 0;
    setProfile(nextProfile);
    setIsEditing(false);
    setActivePage('today');
  }, []);

  const handleMoonReady = useCallback(() => {
    setMoonReady(true);
  }, []);

  const handleEditProfile = useCallback(() => {
    setMoonReady(false);
    setIsEditing(true);
  }, []);

  const handleActivatePro = useCallback(() => {
    setIsPro(true);
    try {
      window.localStorage.setItem(PRO_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage error
    }
  }, []);

  return (
    <div className="app-root">
      {showMoonExperience && (
        <>
          <LoadingScreen visible={!moonReady} />
          <Suspense fallback={null}>
            <MoonCanvas
              scrollTargetRef={scrollTargetRef}
              reducedMotion={reducedMotion}
              onReady={handleMoonReady}
              onMoonBoundsChange={setMoonBounds}
              isInteractive={moonReady && activePage === 'today'}
              showMoon={activePage === 'today'}
            />
          </Suspense>

          {reading && (
            <div className="experience-layer">
              <TopNav
                activePage={activePage}
                onNavigate={handleNavigate}
                reading={reading}
                isPro={isPro}
                onEditProfile={handleEditProfile}
              />

              {activePage === 'today' && (
                <ReadingStage
                  reading={reading}
                  scrollTargetRef={scrollTargetRef}
                  moonBounds={moonBounds}
                  reducedMotion={reducedMotion}
                />
              )}

              {activePage === 'friends' && <FriendsPage userReading={reading} />}

              {activePage === 'characteristics' && <CharacteristicsPage reading={reading} />}

              {activePage === 'pro' && (
                <ProPage
                  reading={reading}
                  isPro={isPro}
                  onActivatePro={handleActivatePro}
                />
              )}
            </div>
          )}
        </>
      )}

      {!showMoonExperience && (
        <OnboardingForm
          initialProfile={profile}
          onSubmit={handleProfileSubmit}
          reducedMotion={reducedMotion}
        />
      )}
    </div>
  );
}
