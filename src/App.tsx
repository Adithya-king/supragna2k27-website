import ErrorBoundary from './components/ErrorBoundary';
import { withDeadline, NAVIGATION_LIMITS, routeIdentity } from './site/navigationReliability';
import PageMetadata from './site/PageMetadata';
import { phoneTransition, prepareMobileTransition } from './transition/mobilePlayback';
import FallbackTransition from './transition/FallbackTransition';
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useRef, useLayoutEffect, useEffect, lazy, Suspense, useCallback, startTransition } from "react";

/** Runs only when the destination and its lazy page have committed inside Suspense. */
function RouteReady({ route, onReady }: { route: string; onReady: (route: string) => void }) {
  useLayoutEffect(() => onReady(route), [route, onReady]);
  return null;
}

const Homepage = lazy(() => import("./home/Home"));
const Registration = lazy(() => import("./pages/registration/Registration"));
const PhonePageTransition = lazy(() => import("./transition/MobileTransition").catch(() => ({ default: FallbackTransition })));
const DesktopPageTransition = lazy(() => import("./transition/FireDragonTransition").catch(() => ({ default: FallbackTransition })));
const AboutUs = lazy(() => import("./pages/aboutus/AboutUs"));
const Contact = lazy(() => import("./pages/contact/ContactPage"));
const ComingSoon = lazy(() => import("./pages/comingSoon/ComingSoon"));

import useCanonicalUrl from "./UseCanonicalUrl";

const Events = lazy(() => import("./events/EventsHub"));
const EngineeringPage = lazy(() => import("./EngineeringDepartmentsPage"));
const SciencePage = lazy(() => import("./ScienceDepartmentsPage"));
const ManagementPage = lazy(() => import("./ManagementDepartmentsPage"));
const ArtsCommercePage = lazy(() => import("./ArtsCommerceDepartmentsPage"));
const LawPage = lazy(() => import("./LawDepartmentsPage"));

const routeImports = {
  home: () => import("./home/Home"),
  aboutus: () => import("./pages/aboutus/AboutUs"),
  contact: () => import("./pages/contact/ContactPage"),
  comingSoon: () => import("./pages/comingSoon/ComingSoon"),
  events: () => import("./events/EventsHub"),
  register: () => import("./pages/registration/Registration"),
  brochure: () => import("./pages/brochure/Brochure"),
  sponsors: () => import("./pages/sponsers/Sponers"),
  mediaPartners: () => import("./pages/mediaPartners/MediaPartners"),
  gallery: () => import("./pages/gallery/Gallery"),
  schools: () => import("./events/EventsHub"),
  "school-of-engineering": () => import("./EngineeringDepartmentsPage"),
  "school-of-science": () => import("./ScienceDepartmentsPage"),
  "school-of-management": () => import("./ManagementDepartmentsPage"),
  "school-of-arts-and-commerce": () => import("./ArtsCommerceDepartmentsPage"),
  "school-of-law": () => import("./LawDepartmentsPage"),
};

const routeCache = new Map<string, Promise<unknown>>();
function preloadRoute(path: string) {
  const cleanPath = path.split("?")[0].replace(/^\/|\/$/g, "");
  const key = (cleanPath || 'home') as keyof typeof routeImports;
  if (!(key in routeImports)) return Promise.resolve();
  if (!routeCache.has(key)) routeCache.set(key, routeImports[key]().catch(error => {routeCache.delete(key); throw error}));
  return routeCache.get(key)!;
}

import { navContext } from "./navigationContext";

const Brochure = lazy(() => import("./pages/brochure/Brochure"));
const Sponsors = lazy(() => import("./pages/sponsers/Sponers"));
const MediaPatners = lazy(() => import("./pages/mediaPartners/MediaPartners"));
const Gallery = lazy(() => import("./pages/gallery/Gallery"));

const pageList = [
  "home",
  "register",
  "events",
  "aboutus",
  "contact",
  "brochure",
  "sponsors",
  "mediaPartners",
  // "gallery", // ponytail: parked until event photos/videos arrive; uncomment here + nav.ts + sitemap.xml
  "schools",
  "school-of-engineering",
  "school-of-science",
  "school-of-management",
  "school-of-arts-and-commerce",
  "school-of-law",
];

export default function App() {
  const PageTransition = phoneTransition() ? PhonePageTransition : DesktopPageTransition;
  useCanonicalUrl();
  useEffect(() => {
    if (!phoneTransition()) return;
    const timer = setTimeout(() => { void import('./transition/MobileTransition').catch(() => {}); void prepareMobileTransition().catch(() => {}); }, 1200);
    return () => clearTimeout(timer);
  }, []);
  const navigate = useNavigate();
  const location = useLocation();

  const rawPath = location.pathname.split("?")[0].replace(/^\/|\/$/g, "");
  const currentPage = rawPath === ""
      ? "home"
      : pageList.includes(rawPath)
      ? rawPath
      : "comingSoon";

  const [routeError, setRouteError] = useState(false);
  const [fallbackTransition, setFallbackTransition] = useState(false);

  const [doorPhase, setDoorPhase] = useState<
    "idle" | "closing" | "waiting" | "opening"
  >("idle");
  const [doorPLPercentageLoaded, setDoorPLPercentageLoaded] =
    useState<number>(0);

  const isPreloading = false;
  const nextRoute = useRef<string | null>(null);
  const handingOff = useRef(false);
  const navigationRequest = useRef(0);

  const revealDestination = useCallback((route: string) => {
    if (!handingOff.current || route !== nextRoute.current) return;
    window.scrollTo(0, 0);
    handingOff.current = false;
    nextRoute.current = null;
    setDoorPLPercentageLoaded(0);
    setDoorPhase("idle");
  }, []);

  const clearNavigation = useCallback(() => {
    handingOff.current = false; nextRoute.current = null;
    setDoorPhase('idle'); setDoorPLPercentageLoaded(0);
  }, []);

  // Back/Forward and redirects invalidate pending async work and remove its cover.
  useLayoutEffect(() => {
    if (handingOff.current && routeIdentity(location.pathname, location.search) === routeIdentity((nextRoute.current ?? '').split('?')[0], nextRoute.current?.includes('?') ? nextRoute.current.slice(nextRoute.current.indexOf('?')) : '')) return;
    navigationRequest.current++;
    clearNavigation(); setRouteError(false);
  }, [location.key, location.pathname, location.search, clearNavigation]);

  const handleDoorsClosed = useCallback(async () => {
    const target = nextRoute.current, request = navigationRequest.current;
    if (!target) return;
    setDoorPhase('waiting');
    const decoration = phoneTransition() ? prepareMobileTransition()
      : import('./dragon/dragon3d').then(({ loadDragon }) => loadDragon());
    try {
      await Promise.all([
        withDeadline(preloadRoute(target), NAVIGATION_LIMITS.route),
        withDeadline<unknown>(decoration, NAVIGATION_LIMITS.decoration).catch(() => {
          if (request === navigationRequest.current) setFallbackTransition(true);
        }),
      ]);
      if (request !== navigationRequest.current || nextRoute.current !== target) return;
      setDoorPLPercentageLoaded(100); setDoorPhase('opening');
    } catch {
      if (request !== navigationRequest.current) return;
      setRouteError(true); clearNavigation();
    }
  }, [clearNavigation]);

  const handleDoorsOpened = useCallback(() => {
    const target = nextRoute.current;
    if (!target || handingOff.current) return;
    handingOff.current = true;
    navigate(target, { state: { startAnimation: true } });
  }, [navigate]);

  // Normal transitions keep their authored timings. These guards only recover missing callbacks.
  useEffect(() => {
    if (doorPhase === 'idle') return;
    const delay = doorPhase === 'closing' ? NAVIGATION_LIMITS.closing
      : doorPhase === 'opening' ? NAVIGATION_LIMITS.opening : NAVIGATION_LIMITS.handoff;
    const timer = window.setTimeout(() => {
      if (handingOff.current) { setRouteError(true); clearNavigation(); return; }
      setFallbackTransition(true);
      if (doorPhase === 'closing') void handleDoorsClosed();
      else if (doorPhase === 'opening') handleDoorsOpened();
      else { navigationRequest.current++; setRouteError(true); clearNavigation(); }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [doorPhase, handleDoorsClosed, handleDoorsOpened, clearNavigation]);

  const goToPage = (path: string, { transition = false }: { transition?: boolean } = {}) => {
    if (doorPhase !== 'idle') return;
    const cleanPath = path.split('?')[0];
    const request = ++navigationRequest.current;
    if (routeIdentity(location.pathname, location.search) === routeIdentity(cleanPath, path.includes('?') ? path.slice(path.indexOf('?')) : '')) return;
    setRouteError(false); setFallbackTransition(false);
    if (location.pathname.replace(/\/+$/, '') === cleanPath.replace(/\/+$/, '')) { navigate(path); return; }
    void preloadRoute(path).catch(() => {});
    if (!transition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      void withDeadline(preloadRoute(path), NAVIGATION_LIMITS.route).then(() => {
        if (request !== navigationRequest.current) return;
        startTransition(() => navigate(path, { state: { startAnimation: true } }));
        window.scrollTo(0, 0);
      }).catch(() => { if (request === navigationRequest.current) setRouteError(true); });
    } else { nextRoute.current = path; setDoorPhase('closing'); }
  };
  const Transition = fallbackTransition ? FallbackTransition : PageTransition;
  const recovery = <div className="route-error" role="alert">This page could not load. <button onClick={() => window.location.reload()}>Reload</button><a href={import.meta.env.BASE_URL}>Home</a></div>;

  return (
    <navContext.Provider value={{ goToPage, preloadPage: path => {void preloadRoute(path).catch(() => {})} }}>
      {routeError && recovery}
      {doorPhase !== "idle" && <ErrorBoundary resetKey={String(navigationRequest.current)} fallback={<FallbackTransition phase={doorPhase} onClosed={handleDoorsClosed} onOpened={handleDoorsOpened} />}><Suspense fallback={null}><Transition
        phase={doorPhase}
        onClosed={handleDoorsClosed}
        onOpened={handleDoorsOpened}
        percentageLoaded={doorPLPercentageLoaded}
        targetPageRef={nextRoute}
      /></Suspense></ErrorBoundary>}
      <ErrorBoundary resetKey={location.key} fallback={recovery}><Suspense fallback={<PageMetadata><title>SUPRAGNA2K27</title><div className="page-loading" role="status">Loading…</div></PageMetadata>}>
      <h1 style={{ display: "none" }}>SUPRAGNA2K27</h1>

      {!isPreloading && currentPage === "home" && (
        <Homepage />
      )}

      {!isPreloading && currentPage === "register" && <Registration />}

      {!isPreloading && currentPage === "events" && <Events />}

      {!isPreloading && currentPage === "schools" && <Events />}

      {!isPreloading && currentPage === "school-of-engineering" && (
        <EngineeringPage
          onNavigateHome={() => goToPage("/")}
          onNavigateSchools={() => goToPage("/schools")}
          onNavigateSchool={(id) =>
            goToPage(
              id === "arts-commerce"
                ? "/school-of-arts-and-commerce"
                : `/school-of-${id}`
            )
          }
          onBackToSchools={() => goToPage("/schools")}
          onOpenRegister={() => goToPage("/register?school=engineering")}
          onSelectEvent={(evt, dept) =>
            goToPage(`/register?school=engineering&dept=${dept.id}&event=${evt.id}`)
          }
        />
      )}

      {!isPreloading && currentPage === "school-of-science" && (
        <SciencePage
          onNavigateHome={() => goToPage("/")}
          onNavigateSchools={() => goToPage("/schools")}
          onNavigateSchool={(id) =>
            goToPage(
              id === "arts-commerce"
                ? "/school-of-arts-and-commerce"
                : `/school-of-${id}`
            )
          }
          onBackToSchools={() => goToPage("/schools")}
          onOpenRegister={() => goToPage("/register?school=science")}
          onSelectEvent={(evt, dept) =>
            goToPage(`/register?school=science&dept=${dept.id}&event=${evt.id}`)
          }
        />
      )}

      {!isPreloading && currentPage === "school-of-management" && (
        <ManagementPage
          onNavigateHome={() => goToPage("/")}
          onNavigateSchools={() => goToPage("/schools")}
          onNavigateSchool={(id) =>
            goToPage(
              id === "arts-commerce"
                ? "/school-of-arts-and-commerce"
                : `/school-of-${id}`
            )
          }
          onBackToSchools={() => goToPage("/schools")}
          onOpenRegister={() => goToPage("/register?school=management")}
          onSelectEvent={(evt, dept) =>
            goToPage(`/register?school=management&dept=${dept.id}&event=${evt.id}`)
          }
        />
      )}

      {!isPreloading && currentPage === "school-of-arts-and-commerce" && (
        <ArtsCommercePage
          onNavigateHome={() => goToPage("/")}
          onNavigateSchools={() => goToPage("/schools")}
          onNavigateSchool={(id) =>
            goToPage(
              id === "arts-commerce"
                ? "/school-of-arts-and-commerce"
                : `/school-of-${id}`
            )
          }
          onBackToSchools={() => goToPage("/schools")}
          onOpenRegister={() => goToPage("/register?school=arts-commerce")}
          onSelectEvent={(evt, dept) =>
            goToPage(`/register?school=arts-commerce&dept=${dept.id}&event=${evt.id}`)
          }
        />
      )}

      {!isPreloading && currentPage === "school-of-law" && (
        <LawPage
          onNavigateHome={() => goToPage("/")}
          onNavigateSchools={() => goToPage("/schools")}
          onNavigateSchool={(id) =>
            goToPage(
              id === "arts-commerce"
                ? "/school-of-arts-and-commerce"
                : `/school-of-${id}`
            )
          }
          onBackToSchools={() => goToPage("/schools")}
          onOpenRegister={() => goToPage("/register?school=law")}
          onSelectEvent={(evt, dept) =>
            goToPage(`/register?school=law&dept=${dept.id}&event=${evt.id}`)
          }
        />
      )}

      {!isPreloading && currentPage === "aboutus" && <AboutUs />}
      {!isPreloading && currentPage === "contact" && <Contact />}
      {!isPreloading && currentPage === "brochure" && <Brochure />}
      {!isPreloading && currentPage === "gallery" && <Gallery />}
      {!isPreloading && currentPage === "comingSoon" && <ComingSoon />}
      {!isPreloading && currentPage === "sponsors" && <Sponsors />}
      {!isPreloading && currentPage === "mediaPartners" && <MediaPatners />}
      <RouteReady route={location.pathname + location.search} onReady={revealDestination} />
    </Suspense></ErrorBoundary>
    </navContext.Provider>
  );
}
