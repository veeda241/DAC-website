import React from 'react';
import { Target, Lightbulb, Code, Award, BookOpen } from 'lucide-react';
import { LOGO_URL, COLLEGE_LOGO_URL, DEPT_LOGO_URL } from '../../constants';
import { useTheme } from '../../contexts/ThemeContext';

const About: React.FC = () => {
    const { isDark } = useTheme();
    return (
        <div className="animate-fade-in-up">
            {/* About Hero Title Card */}
            <section className="pt-24 sm:pt-36 md:pt-40 pb-10 sm:pb-16 px-4 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[420px] bg-purple-600/20 rounded-full blur-[120px] -z-10"></div>
                <div className="max-w-5xl mx-auto">
                    <div className={`relative rounded-3xl sm:rounded-[2.25rem] border backdrop-blur-2xl px-6 py-10 sm:px-12 sm:py-14 text-center overflow-hidden shadow-2xl ${isDark ? 'bg-[#090B16]/75 border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.5)]' : 'bg-white/85 border-black/10'}`}>
                        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/80 to-cyan-400/70" />
                        <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

                        <div className={`relative inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full border backdrop-blur-md ${isDark ? 'border-purple-500/30 bg-purple-500/10 text-purple-300' : 'border-purple-500/25 bg-purple-50 text-purple-700'}`}>
                            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                            <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest">St. Joseph's College of Engineering</span>
                        </div>

                        <h1 className={`relative text-3xl sm:text-5xl md:text-6xl font-extrabold mb-5 tracking-tight leading-[1.1] ${isDark ? 'text-white' : 'text-slate-900'}`}>
                            Department of <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400">
                                AI & Data Science
                            </span>
                        </h1>

                        <p className={`relative text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light mb-8 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                            A vibrant, inclusive community empowering students to learn, innovate, and lead in the fields of AI, Machine Learning, and Data Science.
                        </p>

                        <div className="relative flex flex-wrap justify-center gap-2.5 sm:gap-3">
                            {[
                                'Est. 1994 · Autonomous',
                                'NAAC A++ Accredited',
                                'Data Analytics Club',
                            ].map((tag) => (
                                <span
                                    key={tag}
                                    className={`text-xs font-semibold px-3.5 py-1.5 rounded-full border ${isDark ? 'bg-white/5 border-white/10 text-slate-300' : 'bg-slate-100 border-black/10 text-slate-700'}`}
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* College & Department Logos - Glass Cards */}
            <section className="py-8 sm:py-14 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                        {/* College Logo */}
                        <div className={`group relative backdrop-blur-xl border p-6 sm:p-10 rounded-3xl sm:rounded-[2rem] overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl ${isDark ? 'bg-[#090B16]/70 border-white/10 hover:border-purple-500/40' : 'bg-white/80 border-black/10 hover:border-purple-500/40'}`}>
                            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/70 to-transparent opacity-70 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="relative z-10 flex flex-col items-center text-center">
                                <div className="relative mb-6 sm:mb-8">
                                    <div className="absolute -inset-2 bg-gradient-to-tr from-purple-500/25 to-cyan-500/20 rounded-[1.75rem] blur-lg opacity-60 group-hover:opacity-100 transition-opacity" />
                                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 p-4 sm:p-5 bg-white rounded-3xl shadow-2xl ring-1 ring-white/20 group-hover:scale-105 transition-transform duration-500">
                                        <img
                                            src={COLLEGE_LOGO_URL}
                                            alt="St. Joseph's College of Engineering Logo"
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                </div>
                                <h3 className={`text-xl sm:text-2xl font-bold mb-3 sm:mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>St. Joseph's College of Engineering</h3>
                                <p className={`leading-relaxed mb-6 text-sm sm:text-base ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                    Established in 1994, St. Joseph's College of Engineering is an autonomous institution affiliated to Anna University.
                                    <span className="text-purple-400 font-medium"> NAAC 'A++' Grade</span> accredited.
                                </p>
                                <div className="flex flex-wrap gap-2 justify-center">
                                    <span className={`text-xs font-bold px-4 py-1.5 rounded-full border ${isDark ? 'bg-purple-500/15 text-purple-300 border-purple-500/30' : 'bg-purple-50 text-purple-700 border-purple-200'}`}>NAAC A++</span>
                                    <span className={`text-xs font-bold px-4 py-1.5 rounded-full border ${isDark ? 'bg-white/5 text-slate-300 border-white/15' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>Autonomous</span>
                                </div>
                            </div>
                        </div>

                        {/* Department Logo */}
                        <div className={`group relative backdrop-blur-xl border p-6 sm:p-10 rounded-3xl sm:rounded-[2rem] overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl ${isDark ? 'bg-[#090B16]/70 border-white/10 hover:border-cyan-500/40' : 'bg-white/80 border-black/10 hover:border-cyan-500/40'}`}>
                            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent opacity-70 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="relative z-10 flex flex-col items-center text-center">
                                <div className="relative mb-6 sm:mb-8">
                                    <div className="absolute -inset-2 bg-gradient-to-tr from-cyan-500/25 to-purple-500/20 rounded-[1.75rem] blur-lg opacity-60 group-hover:opacity-100 transition-opacity" />
                                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 p-4 sm:p-5 bg-gradient-to-br from-slate-900 to-[#060916] rounded-3xl shadow-2xl group-hover:scale-105 transition-transform duration-500 flex items-center justify-center border border-white/15">
                                        <img
                                            src={DEPT_LOGO_URL}
                                            alt="Department Logo"
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                </div>
                                <h3 className={`text-xl sm:text-2xl font-bold mb-3 sm:mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Department of AI & Data Science</h3>
                                <p className={`leading-relaxed mb-6 text-sm sm:text-base ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                    Dedicated to shaping the next generation of data scientists. Cutting-edge curriculum, industry partnerships, and
                                    <span className="text-cyan-400 font-medium"> advanced research focus</span>.
                                </p>
                                <div className="flex flex-wrap gap-2 justify-center">
                                    <span className={`text-xs font-bold px-4 py-1.5 rounded-full border ${isDark ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30' : 'bg-cyan-50 text-cyan-700 border-cyan-200'}`}>AI & ML Focus</span>
                                    <span className={`text-xs font-bold px-4 py-1.5 rounded-full border ${isDark ? 'bg-white/5 text-slate-300 border-white/15' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>Industry Ready</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-10 sm:py-16 px-4 max-w-6xl mx-auto">
                <div className="grid md:grid-cols-2 gap-6">
                    <div className={`relative overflow-hidden p-6 sm:p-10 rounded-3xl sm:rounded-[2rem] border backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 group ${isDark ? 'bg-[#090B16]/70 border-white/10 hover:border-purple-500/40' : 'bg-white/85 border-black/10 hover:border-purple-500/40 hover:shadow-lg'}`}>
                        <div className="absolute -top-12 -right-12 w-36 h-36 bg-purple-600/15 rounded-full blur-2xl opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none" />
                        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-500/20 to-indigo-500/10 border border-purple-500/25 rounded-2xl flex items-center justify-center mb-5 sm:mb-6 text-purple-400 group-hover:scale-110 transition-transform">
                            <Target className="w-7 h-7 sm:w-8 sm:h-8" />
                        </div>
                        <h3 className={`text-xl sm:text-2xl font-bold mb-3 sm:mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Our Mission</h3>
                        <p className={`leading-relaxed text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                            To democratize data science education and create opportunities for students to engage with cutting-edge technologies while building practical skills for their careers.
                        </p>
                    </div>

                    <div className={`relative overflow-hidden p-6 sm:p-10 rounded-3xl sm:rounded-[2rem] border backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 group ${isDark ? 'bg-[#090B16]/70 border-white/10 hover:border-cyan-500/40' : 'bg-white/85 border-black/10 hover:border-cyan-500/40 hover:shadow-lg'}`}>
                        <div className="absolute -top-12 -right-12 w-36 h-36 bg-cyan-500/15 rounded-full blur-2xl opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none" />
                        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-cyan-500/20 to-blue-500/10 border border-cyan-500/25 rounded-2xl flex items-center justify-center mb-5 sm:mb-6 text-cyan-400 group-hover:scale-110 transition-transform">
                            <Lightbulb className="w-7 h-7 sm:w-8 sm:h-8" />
                        </div>
                        <h3 className={`text-xl sm:text-2xl font-bold mb-3 sm:mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Our Vision</h3>
                        <p className={`leading-relaxed text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                            To be the premier platform for data science learning and innovation, fostering the next generation of data scientists and AI experts.
                        </p>
                    </div>
                </div>
            </section>

            {/* What You'll Learn - Shiny Pills */}
            <section className={`py-14 sm:py-24 relative border-t ${isDark ? 'border-white/5' : 'border-black/5'}`}>
                <div className="max-w-6xl mx-auto px-4 text-center">
                    <div className="inline-flex items-center gap-2 mb-8 sm:mb-12">
                        <Code className="text-purple-500 w-6 h-6" />
                        <h3 className={`text-2xl sm:text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Technical Arsenal</h3>
                    </div>

                    <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
                        {[
                            'Python', 'R', 'SQL', 'TensorFlow', 'PyTorch',
                            'Data Visualization', 'Statistical Analysis', 'Deep Learning',
                            'NLP', 'Computer Vision', 'Generative AI', 'Big Data Engineering'
                        ].map((skill, i) => (
                            <div key={i} className="group relative">
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-purple-800 rounded-full blur opacity-20 group-hover:opacity-100 transition duration-500"></div>
                                <span className={`relative block px-4 py-2 text-sm sm:px-6 sm:py-3 sm:text-base rounded-full border transition-colors cursor-default ${isDark ? 'bg-[#0A0A0A] text-slate-300 border-white/10 group-hover:text-white' : 'bg-white text-slate-700 border-black/10 group-hover:text-slate-900 shadow-sm hover:shadow-md'}`}>
                                    {skill}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
