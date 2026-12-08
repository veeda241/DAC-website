import React, { lazy, Suspense } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { PageView } from '../../types';
import { COLLEGE_LOGO_URL, DEPT_LOGO_URL, LOGO_URL, WHATSAPP_GROUP_LINK } from '../../constants';
import { useTheme } from '../../contexts/ThemeContext';
import WarpText from '../WarpText';
import LogoLoop, { LogoItem } from '../LogoLoop';

const ThreeDMascot = lazy(() => import('../ThreeDMascot'));

const AFFILIATION_LOGOS: LogoItem[] = [
    {
        src: COLLEGE_LOGO_URL,
        alt: "St. Joseph's College of Engineering",
        title: "St. Joseph's College of Engineering",
        hoverColor: '#c084fc',
    },
    {
        src: DEPT_LOGO_URL,
        alt: 'Department of AI & Data Science',
        title: 'Department of AI & Data Science',
        hoverColor: '#38bdf8',
    },
    {
        src: LOGO_URL,
        alt: 'Data Analytics Club',
        title: 'Data Analytics Club',
        hoverColor: '#a855f7',
    },
];

interface HomeProps {
    onLoginClick: () => void;
    setCurrentPage: (page: PageView) => void;
}

const Home: React.FC<HomeProps> = ({ setCurrentPage }) => {
    const { isDark } = useTheme();
    const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches;

    return (
        <>
            <section className="relative z-20 min-h-[100dvh] flex flex-col justify-center overflow-hidden">
                {/* Dynamic Background Elements */}
                <div className="absolute inset-0 -z-10 pointer-events-none">
                    <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_50%_50%,transparent_20%,rgba(0,0,0,0.4)_100%)] z-[1]"></div>
                    <div className={`absolute top-[-15%] left-[-10%] w-[800px] h-[800px] rounded-full filter blur-[150px] animate-blob ${isDark ? 'bg-purple-600 mix-blend-screen opacity-15' : 'bg-purple-300 mix-blend-multiply opacity-20'}`}></div>
                    <div className={`absolute top-[10%] right-[-10%] w-[800px] h-[800px] rounded-full filter blur-[150px] animate-blob animation-delay-2000 ${isDark ? 'bg-slate-500 mix-blend-screen opacity-15' : 'bg-slate-300 mix-blend-multiply opacity-20'}`}></div>
                    <div className={`absolute bottom-[-15%] left-[10%] w-[800px] h-[800px] rounded-full filter blur-[150px] animate-blob animation-delay-4000 ${isDark ? 'bg-indigo-900 mix-blend-screen opacity-15' : 'bg-indigo-300 mix-blend-multiply opacity-20'}`}></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-8 md:pt-24 md:pb-8 relative z-10">
                    <div className="flex flex-col md:flex-row items-center gap-6 md:gap-4">
                        <div className="w-full md:w-1/2 space-y-5 sm:space-y-8 animate-fade-in-up">
                            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-500 text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                                <span className="w-2 h-2 rounded-full bg-purple-600 animate-pulse shadow-[0_0_10px_rgba(168,85,247,0.5)]"></span>
                                <span>Official Department Club</span>
                            </div>

                            <h1 className="w-full sm:-ml-2">
                                <WarpText
                                    text={"Unlock the\nPower of Data"}
                                    warpStrength={0.08}
                                    warpScale={1.7}
                                    speed={0.55}
                                    lens="bulge"
                                    pointerInfluence={0.42}
                                    pointerStrength={0.38}
                                    refraction={0.018}
                                    chromatic={0.35}
                                    idleDrift={0.2}
                                    ripple
                                    clickRipple
                                    intro
                                    align="left"
                                    color={isDark ? '#ffffff' : '#0f172a'}
                                    fontFamily="Inter, sans-serif"
                                    fontSize="clamp(2.15rem, 8.5vw, 4.5rem)"
                                    fontWeight={800}
                                    letterSpacing="-0.04em"
                                    lineHeight={1.08}
                                    style={{ height: 'clamp(112px, 28vw, 200px)', minHeight: '112px' }}
                                />
                            </h1>

                            <p className={`text-base sm:text-lg md:text-2xl max-w-lg leading-relaxed font-light ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                                <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>St. Joseph's College of Engineering</span> <br />
                                Department of AI & Data Science.
                                <span className={`block mt-3 sm:mt-4 text-sm sm:text-base md:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Empowering the next generation of innovators directly from the campus.</span>
                            </p>

                            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-2 sm:pt-4">
                                <button
                                    onClick={() => setCurrentPage('events')}
                                    className="group relative overflow-hidden w-full sm:w-auto flex items-center justify-center space-x-2.5 bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-500 hover:from-violet-500 hover:via-purple-500 hover:to-cyan-400 text-white px-8 py-4 rounded-full font-bold border border-white/20 shadow-[0_8px_28px_rgba(124,58,237,0.38)] hover:shadow-[0_12px_36px_rgba(6,182,212,0.45)] transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5"
                                >
                                    <span className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-50 pointer-events-none" />
                                    <span className="relative">View Events</span>
                                    <ArrowRight className="relative h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>

                        <div className="w-full md:w-1/2 mt-2 sm:mt-6 md:mt-0 flex justify-center items-center">
                            <Suspense fallback={
                                <div className="relative w-full h-[290px] sm:h-[420px] md:h-[520px] lg:h-[560px] flex items-center justify-center">
                                    <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-purple-600/15 blur-3xl animate-pulse" />
                                </div>
                            }>
                                <ThreeDMascot />
                            </Suspense>
                        </div>
                    </div>
                </div>

                <div className="hidden md:block absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-500 cursor-pointer hover:text-purple-500 transition-colors" onClick={() => setCurrentPage('about')}>
                    <ChevronDown className="w-8 h-8 opacity-50" />
                </div>
            </section>

            {/* Logo Loop Section - College, Department & Club Logos */}
            <section className={`py-7 sm:py-10 border-y relative z-20 backdrop-blur-md ${isDark ? 'bg-black/25 border-white/5' : 'bg-white/50 border-black/5'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-center text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] sm:tracking-[0.25em] text-slate-400 mb-4 sm:mb-6">
                        Institution · Department · Club
                    </p>
                    <LogoLoop
                        logos={AFFILIATION_LOGOS}
                        speed={isMobile ? 65 : 80}
                        direction="left"
                        logoHeight={isMobile ? 42 : 54}
                        gap={isMobile ? 48 : 72}
                        hoverSpeed={0}
                        scaleOnHover
                        fadeOut
                        fadeOutWidth={0.08}
                        labels="inline"
                        ariaLabel="College, Department, and Data Analytics Club logos"
                        className={isDark ? 'text-slate-200' : 'text-slate-800'}
                    />
                </div>
            </section>

            {/* CTA Section - Glassy Card */}
            <section className="py-14 sm:py-24 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/10 to-transparent pointer-events-none"></div>
                <div className="max-w-5xl mx-auto px-4 relative z-10">
                    <div className={`backdrop-blur-2xl border rounded-3xl sm:rounded-[2.5rem] p-7 sm:p-12 md:p-20 text-center shadow-2xl relative overflow-hidden group ${isDark ? 'bg-[#0A0A0A]/50 border-white/5' : 'bg-white/70 border-black/5'}`}>
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-slate-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"></div>

                        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 sm:mb-6 tracking-tight">Ready to shape the future?</h2>
                        <p className={`mb-8 sm:mb-10 max-w-2xl mx-auto text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Join a community of innovators, thinkers, and builders. Your data science journey starts here.</p>

                        <a
                            href={WHATSAPP_GROUP_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative z-10 overflow-hidden w-full sm:w-auto inline-flex items-center justify-center space-x-3 bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-500 hover:from-violet-500 hover:via-purple-500 hover:to-cyan-400 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold border border-white/20 shadow-[0_8px_30px_rgba(124,58,237,0.38)] hover:shadow-[0_12px_38px_rgba(6,182,212,0.45)] transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5"
                        >
                            <span className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-50 pointer-events-none" />
                            <span className="relative">Join via WhatsApp</span>
                            <ArrowRight className="relative w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
