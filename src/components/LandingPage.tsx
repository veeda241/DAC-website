import React, { useEffect, useState, lazy, Suspense } from 'react';
import { Calendar, Home as HomeIcon, Users, Images, MessageCircle } from 'lucide-react';
import { ClubEvent, ClubReport, Photo, PageView, TeamMember } from '../types';
import { LOGO_URL, SOCIAL_LINKS } from '../constants';
import DepthText from './DepthText';
import StickerPeel from './StickerPeel';
import StaggeredMenu from './StaggeredMenu';
import { useTheme } from '../contexts/ThemeContext';

// Eagerly loaded initial page, lazy-loaded secondary pages
import Home from './pages/Home';
const loadAbout = () => import('./pages/About');
const loadMembers = () => import('./pages/Members');
const loadEvents = () => import('./pages/Events');
const loadReports = () => import('./pages/Reports');
const loadGallery = () => import('./pages/GalleryPage');
const loadConnect = () => import('./pages/Connect');

const About = lazy(loadAbout);
const Members = lazy(loadMembers);
const Events = lazy(loadEvents);
const Reports = lazy(loadReports);
const GalleryPage = lazy(loadGallery);
const Connect = lazy(loadConnect);

const prefetchPages = () => {
  loadAbout();
  loadMembers();
  loadEvents();
  loadReports();
  loadGallery();
  loadConnect();
};

interface LandingPageProps {
  events: ClubEvent[];
  reports: ClubReport[];
  photos: Photo[];
  teamMembers: TeamMember[];
  onLoginClick: () => void;
  onRegisterClick: () => void;
  onPageChange?: (page: PageView) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ events, reports, photos, teamMembers, onLoginClick, onRegisterClick, onPageChange }) => {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [lightboxPhoto, setLightboxPhoto] = useState<Photo | null>(null);
  const [logoClickCount, setLogoClickCount] = useState(0);
  const { isDark } = useTheme();

  const menuItems = [
    { label: 'Home', ariaLabel: 'Go to home page', link: '#home', isActive: currentPage === 'home', onClick: () => setCurrentPage('home') },
    { label: 'About', ariaLabel: 'Learn about us', link: '#about', isActive: currentPage === 'about', onClick: () => setCurrentPage('about') },
    { label: 'Members', ariaLabel: 'Meet our members', link: '#members', isActive: currentPage === 'members', onClick: () => setCurrentPage('members') },
    { label: 'Events', ariaLabel: 'View our events', link: '#events', isActive: currentPage === 'events', onClick: () => setCurrentPage('events') },
    { label: 'Reports', ariaLabel: 'View club reports', link: '#reports', isActive: currentPage === 'reports', onClick: () => setCurrentPage('reports') },
    { label: 'Gallery', ariaLabel: 'Explore gallery photos', link: '#gallery', isActive: currentPage === 'photos', onClick: () => setCurrentPage('photos') },
    { label: 'Connect', ariaLabel: 'Get in touch with us', link: '#connect', isActive: currentPage === 'connect', onClick: () => setCurrentPage('connect') },
  ];

  const socialItems = [
    { label: 'LinkedIn', link: SOCIAL_LINKS.linkedin },
    { label: 'Discord', link: SOCIAL_LINKS.discord },
    { label: 'Instagram', link: SOCIAL_LINKS.instagram },
  ].filter(item => Boolean(item.link));

  useEffect(() => {
    if (logoClickCount === 0) return;
    const timer = setTimeout(() => setLogoClickCount(0), 1000);
    if (logoClickCount === 3) {
      onLoginClick();
      setLogoClickCount(0);
    }
    return () => clearTimeout(timer);
  }, [logoClickCount, onLoginClick]);

  useEffect(() => {
    // Scroll to top on page change and notify parent for on-demand data loading
    window.scrollTo({ top: 0, behavior: 'smooth' });
    onPageChange?.(currentPage);
  }, [currentPage, onPageChange]);

  return (
    <div className={`min-h-screen ${isDark ? 'bg-transparent text-white' : 'bg-[#f8fafc] text-[#0f172a]'} overflow-x-hidden selection:bg-cyan-500/30 font-sans relative`}>

      {/* --- Staggered Navigation Menu --- */}
      <StaggeredMenu
        position="right"
        isFixed={true}
        theme={isDark ? 'dark' : 'light'}
        items={menuItems}
        socialItems={socialItems}
        displaySocials={true}
        displayItemNumbering={true}
        menuButtonColor={isDark ? '#ffffff' : '#0f172a'}
        openMenuButtonColor={isDark ? '#ffffff' : '#0f172a'}
        changeMenuColorOnOpen={true}
        colors={['#B497CF', '#5227FF']}
        accentColor={isDark ? '#a78bfa' : '#5227ff'}
        closeOnClickAway={true}
        onMenuOpen={() => setTimeout(prefetchPages, 380)}
        onToggleHover={prefetchPages}
        renderLogo={
          <div
            className="flex items-center space-x-3 group cursor-pointer"
            onClick={() => {
              setCurrentPage('home');
              setLogoClickCount(prev => prev + 1);
            }}
          >
            <div className="relative w-12 h-12 sm:w-16 sm:h-16 shrink-0 flex items-center justify-center">
              <div className="absolute inset-1 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-full blur opacity-25 group-hover:opacity-70 transition duration-500 pointer-events-none"></div>
              <StickerPeel
                imageSrc={LOGO_URL}
                width={54}
                finish="gloss"
                peelBackHoverPct={26}
                peelBackActivePct={42}
                curlRadius={6}
                backColor="#cbd5e1"
                lightingIntensity={0.45}
                shadowIntensity={0.5}
                followPointer
                draggable={false}
                intro
              />
            </div>
            <span className="hidden sm:inline-block">
              <DepthText
                text="Data Analytics Club"
                layers={8}
                depth={0.55}
                depthColor="#7c3aed"
                faceColor={isDark ? '#ffffff' : '#0f172a'}
                gradientDepth={false}
                hoverPush={0.35}
                float={false}
                tilt={4}
                pointerTracking
                smoothing={0.14}
                perspective={1000}
                autoOrbit={false}
                fontSize="1.3rem"
                fontWeight={700}
                letterSpacing="0.01em"
                shadow={false}
                outline={false}
                intro
                className="!cursor-pointer"
              />
            </span>
            <span className={`text-lg font-bold sm:hidden tracking-tight ${isDark ? 'text-white' : 'text-slate-800'}`}>DAC</span>
          </div>
        }
      />

      {/* --- Content Area --- */}
      <div>
        <Suspense fallback={
          <div className="min-h-[70vh] flex items-center justify-center pt-32">
            <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
          </div>
        }>
          {currentPage === 'home' && <Home onLoginClick={onLoginClick} setCurrentPage={setCurrentPage} />}
          {currentPage === 'about' && <About />}
          {currentPage === 'members' && <Members teamMembers={teamMembers} />}
          {currentPage === 'events' && (
            <Events
              events={events}
              photos={photos}
              onLoginClick={onLoginClick}
              onRegisterClick={onRegisterClick}
              setCurrentPage={setCurrentPage}
              setLightboxPhoto={setLightboxPhoto}
            />
          )}
          {currentPage === 'reports' && <Reports reports={reports} />}
          {currentPage === 'photos' && (
            <GalleryPage
              photos={photos}
              onLoginClick={onLoginClick}
              setCurrentPage={setCurrentPage}
            />
          )}
          {currentPage === 'connect' && <Connect />}
        </Suspense>

        {/* Photo Lightbox */}
        {lightboxPhoto && (
          <div
            className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in-up"
            onClick={() => setLightboxPhoto(null)}
          >
            <button
              onClick={() => setLightboxPhoto(null)}
              className="absolute top-4 right-4 p-3 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-colors z-10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>

            <div
              className="max-w-5xl max-h-[90vh] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxPhoto.url}
                alt={lightboxPhoto.caption}
                className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl">
                <span className="inline-flex items-center gap-1 bg-cyan-600 text-white text-xs px-3 py-1 rounded-full mb-2">
                  <Calendar className="w-3 h-3" />
                  {events.find(e => e.id === lightboxPhoto.eventId)?.title || 'Event'}
                </span>
                <p className="text-white text-lg font-medium">{lightboxPhoto.caption}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Translucent Footer */}
      {currentPage !== 'connect' && (
        <footer
          className="border-t py-10 pb-28 md:py-12 md:pb-12 mt-12 sm:mt-20 backdrop-blur-xl transition-all duration-500"
          style={{
            backgroundColor: isDark ? 'rgba(2, 6, 23, 0.7)' : 'rgba(248, 250, 252, 0.75)',
            borderColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.06)',
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center opacity-70 hover:opacity-100 transition-opacity">
            <div className="mb-3 md:mb-0 flex items-center gap-3">
              <img src={LOGO_URL} alt="DAC Logo" width={32} height={32} loading="lazy" decoding="async" className="h-8 w-8 object-contain" />
              <span className={`text-lg sm:text-xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>Data Analytics Club</span>
            </div>
            <div className={`text-sm text-center md:text-right mt-2 md:mt-0 md:pr-24 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
              <p>&copy; 2027 Data Analytics Club.</p>
            </div>
          </div>
        </footer>
      )}

      {/* Fixed Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className={`md:hidden fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-2xl transition-colors pb-[env(safe-area-inset-bottom,0px)] ${isDark
          ? 'bg-[#040919]/90 border-white/10 shadow-[0_-8px_30px_rgba(0,0,0,0.45)]'
          : 'bg-white/90 border-black/10 shadow-[0_-8px_30px_rgba(0,0,0,0.08)]'
          }`}
      >
        <div className="grid grid-cols-5 items-center h-16 px-1">
          {[
            { id: 'home' as PageView, label: 'Home', Icon: HomeIcon },
            { id: 'members' as PageView, label: 'Members', Icon: Users },
            { id: 'events' as PageView, label: 'Events', Icon: Calendar },
            { id: 'photos' as PageView, label: 'Gallery', Icon: Images },
            { id: 'connect' as PageView, label: 'Connect', Icon: MessageCircle },
          ].map(({ id, label, Icon }) => {
            const active = currentPage === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setCurrentPage(id)}
                onMouseEnter={prefetchPages}
                className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-all active:scale-95 ${active
                  ? (isDark ? 'text-purple-400' : 'text-purple-700')
                  : (isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-800')
                  }`}
                aria-current={active ? 'page' : undefined}
              >
                <span className={`px-3 py-1 rounded-full transition-colors ${active ? (isDark ? 'bg-purple-500/20' : 'bg-purple-100') : ''}`}>
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-[10px] font-semibold tracking-wide leading-none">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default LandingPage;
