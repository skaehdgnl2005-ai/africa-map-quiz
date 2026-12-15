import { useState } from 'react';

export default function SetupScreen({ onStart }) {
    const [language, setLanguage] = useState('ko');
    const [questionCount, setQuestionCount] = useState(5);

    return (
        <div className="flex-1 flex flex-col items-center justify-center min-h-screen relative overflow-hidden bg-slate-50 dark:bg-[#0A0A0A] transition-colors duration-300">
            {/* Extremely Subtle Animated Grid Background */}
            <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] transition-colors duration-300"></div>

            {/* Radial Glow Setup */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-[120px] opacity-50 pointer-events-none transition-all duration-300"></div>

            <div className="relative z-10 w-full max-w-6xl px-6 flex flex-col md:flex-row gap-12 lg:gap-24 items-center justify-between">

                {/* Hero / Brand Area */}
                <div className="flex-1 flex flex-col items-start pt-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-semibold uppercase tracking-widest mb-8 shadow-sm dark:shadow-[0_0_15px_rgba(99,102,241,0.2)] transition-all duration-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.4)] dark:shadow-[0_0_8px_rgba(99,102,241,0.8)] animate-pulse"></span>
                        Africa Geodata
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-b dark:from-white dark:to-white/60 mb-6 tracking-tighter leading-tight drop-shadow-sm break-keep transition-colors duration-300">
                        {language === 'ko' ? '아프리카 대륙' : 'African'}<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-600 dark:from-indigo-400 dark:to-cyan-400">
                            {language === 'ko' ? '마스터 클래스' : 'Masterclass'}
                        </span>
                    </h1>

                    <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg font-light leading-relaxed max-w-lg break-keep transition-colors duration-300">
                        {language === 'ko'
                            ? '화면 우측 하단의 버튼으로 지도를 확대/축소하고 드래그하여 이동할 수 있습니다. 54개 국가의 위치를 정확히 찾아내세요.'
                            : 'Use the buttons to zoom in/out and drag to pan the map. Accurately locate all 54 countries.'}
                    </p>
                    <p className="text-indigo-500 dark:text-indigo-400 text-sm font-medium mt-3 break-keep transition-colors duration-300">
                        💡 {language === 'ko' ? '국경선이 잘 안 보이면 다크모드로 전환하세요!' : 'Switch to dark mode if borders are hard to see!'}
                    </p>
                </div>

                {/* Configuration Card */}
                <div className="w-full max-w-md shrink-0">
                    <div className="relative bg-white/80 dark:bg-white/[0.02] backdrop-blur-2xl border border-slate-200 dark:border-white/[0.05] p-8 sm:p-10 rounded-2xl md:rounded-[2rem] shadow-xl dark:shadow-2xl block before:absolute before:inset-0 before:rounded-[2rem] before:border before:border-white/50 dark:before:border-white/5 before:-z-10 before:pointer-events-none after:absolute after:inset-0 after:rounded-[2rem] after:shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] dark:after:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] after:-z-10 after:pointer-events-none transition-all duration-300">

                        <div className="space-y-10">
                            {/* Language Configuration */}
                            <div className="space-y-4">
                                <label className="flex items-center text-xs font-bold text-slate-500 uppercase tracking-widest">
                                    {language === 'ko' ? '시스템 언어' : 'System Language'}
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => setLanguage('ko')}
                                        className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${language === 'ko'
                                            ? 'bg-indigo-600 dark:bg-white/10 text-white shadow-md dark:shadow-[0_0_20px_rgba(255,255,255,0.05)] border-indigo-600 dark:border-white/20 border'
                                            : 'bg-white dark:bg-transparent text-slate-600 dark:text-slate-500 border-slate-200 dark:border-white/5 border hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-slate-300'
                                            }`}
                                    >
                                        한국어
                                    </button>
                                    <button
                                        onClick={() => setLanguage('en')}
                                        className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${language === 'en'
                                            ? 'bg-indigo-600 dark:bg-white/10 text-white shadow-md dark:shadow-[0_0_20px_rgba(255,255,255,0.05)] border-indigo-600 dark:border-white/20 border'
                                            : 'bg-white dark:bg-transparent text-slate-600 dark:text-slate-500 border-slate-200 dark:border-white/5 border hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-slate-300'
                                            }`}
                                    >
                                        English
                                    </button>
                                </div>
                            </div>

                            {/* Question Count Configuration */}
                            <div className="space-y-4">
                                <label className="flex items-center text-xs font-bold text-slate-500 uppercase tracking-widest">
                                    {language === 'ko' ? '데이터 세트 크기' : 'Dataset Size'}
                                </label>
                                <div className="grid grid-cols-3 gap-3">
                                    {[3, 5, 10].map(num => (
                                        <button
                                            key={num}
                                            onClick={() => setQuestionCount(num)}
                                            className={`py-3.5 rounded-xl border text-base font-bold transition-all duration-300 flex flex-col items-center justify-center gap-0.5 ${questionCount === num
                                                ? 'border-indigo-600 dark:border-indigo-500/50 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 shadow-sm dark:shadow-[0_0_15px_rgba(99,102,241,0.2)] ring-1 ring-indigo-600/30 dark:ring-indigo-500/30'
                                                : 'border-slate-200 dark:border-white/5 bg-white dark:bg-transparent text-slate-600 dark:text-slate-500 hover:border-slate-300 dark:hover:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-slate-300'
                                                }`}
                                        >
                                            <span>{num}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Submit Action */}
                            <div className="pt-2">
                                <button
                                    onClick={() => onStart(language, questionCount)}
                                    className="relative group w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-black hover:bg-slate-800 dark:hover:bg-slate-200 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden shadow-lg dark:shadow-[0_0_30px_rgba(255,255,255,0.15)]"
                                >
                                    <span className="relative z-10">{language === 'ko' ? '퀴즈 시작!' : 'Start Quiz!'}</span>
                                    <svg className="w-5 h-5 relative z-10 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>

                                    {/* Hover shimmer */}
                                    <div className="absolute top-0 -inset-full h-full w-1/2 z-0 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/20 dark:to-black/10 opacity-0 group-hover:opacity-100 group-hover:animate-shimmer transition-opacity duration-300"></div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Copyright Footer */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50 text-xs font-medium text-slate-400 dark:text-slate-500 tracking-wider w-full text-center">
                &copy; {new Date().getFullYear()} 남동휘 (Nam Donghwi). All rights reserved.
            </div>
        </div>
    );
}
