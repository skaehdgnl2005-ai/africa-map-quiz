import React from 'react';

export default function ResultScreen({ results, config, onRestart }) {
    const { score, total, incorrectAnswers } = results;
    const language = config?.language || 'ko';
    const percentage = Math.round((score / total) * 100);

    let message = '';
    if (percentage === 100) message = language === 'ko' ? '완벽한 스코어입니다. 아프리카 지리에 완벽히 통달하셨군요.' : 'Flawless execution. Master of African geography.';
    else if (percentage >= 80) message = language === 'ko' ? '훌륭한 성과입니다. 거의 모든 국가를 정확히 식별했습니다.' : 'Excellent performance. High precision achieved.';
    else if (percentage >= 50) message = language === 'ko' ? '절반 이상의 정밀도를 달성했습니다. 조금 더 분발하세요.' : 'Moderate accuracy. Room for calibration.';
    else message = language === 'ko' ? '정밀도가 낮습니다. 데이터 세트 재학습이 권장됩니다.' : 'Low precision detected. Retraining recommended.';

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 relative overflow-y-auto w-full bg-slate-50 dark:bg-[#0A0A0A] min-h-screen transition-colors duration-300">
            {/* Subtle Grid Background */}
            <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:48px_48px] transition-colors duration-300"></div>

            <div className="relative z-10 max-w-3xl w-full mx-auto flex flex-col items-center">

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-widest mb-6 transition-colors duration-300">
                    {language === 'ko' ? '검증 완료' : 'Validation Complete'}
                </div>

                <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight text-center transition-colors duration-300">
                    {language === 'ko' ? '최종 분석 결과' : 'Session Analysis'}
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-12 text-center max-w-xl transition-colors duration-300">{message}</p>

                {/* Score Card */}
                <div className="relative w-full max-w-md bg-white/80 dark:bg-white/[0.02] backdrop-blur-xl p-10 rounded-[2rem] border border-slate-200 dark:border-white/5 flex flex-col items-center justify-center mb-12 shadow-xl dark:shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all duration-300">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-48 md:h-48 bg-indigo-200 dark:bg-indigo-500/20 rounded-full blur-[50px] pointer-events-none transition-colors duration-300"></div>

                    <div className="relative z-10 text-7xl sm:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-slate-900 to-slate-500 dark:from-white dark:to-white/50 mb-2 drop-shadow-sm font-mono tracking-tighter transition-colors duration-300">
                        {score} <span className="text-4xl sm:text-5xl text-slate-400 dark:text-slate-600">/ {total}</span>
                    </div>
                    <div className="relative z-10 text-indigo-600 dark:text-indigo-400 font-bold tracking-[0.2em] uppercase text-xs sm:text-sm transition-colors duration-300">
                        {language === 'ko' ? '정밀도 점수' : 'Accuracy Score'}
                    </div>
                </div>

                {/* Incorrect Answers Note */}
                {incorrectAnswers.length > 0 && (
                    <div className="w-full max-w-2xl mb-12">
                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-6 flex items-center justify-center gap-3">
                            <span className="w-8 h-[1px] bg-slate-300 dark:bg-slate-700 transition-colors duration-300"></span>
                            {language === 'ko' ? '분석 오류 기록' : 'Error Log'}
                            <span className="w-8 h-[1px] bg-slate-300 dark:bg-slate-700 transition-colors duration-300"></span>
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {incorrectAnswers.map((country, idx) => (
                                <div key={idx} className="bg-white/80 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.05] p-5 rounded-2xl flex flex-col backdrop-blur-sm shadow-sm transition-colors duration-300">
                                    <span className="text-xs font-bold text-rose-500/80 mb-1 tracking-widest uppercase">
                                        Error At
                                    </span>
                                    <span className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-1 transition-colors duration-300">{country.ko}</span>
                                    <span className="text-slate-500 font-medium text-sm transition-colors duration-300">{country.en}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Restart Button */}
                <button
                    onClick={onRestart}
                    className="relative group px-10 py-4 bg-slate-900 dark:bg-white text-white dark:text-black hover:bg-slate-800 dark:hover:bg-slate-200 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 overflow-hidden shadow-lg dark:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                >
                    <span className="relative z-10">{language === 'ko' ? '새로운 세션 시작' : 'Initialize New Session'}</span>
                    <svg className="w-5 h-5 relative z-10 transform group-hover:rotate-180 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>

                    {/* Hover shimmer */}
                    <div className="absolute top-0 -inset-full h-full w-1/2 z-0 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/20 dark:to-black/10 opacity-0 group-hover:opacity-100 group-hover:animate-shimmer transition-opacity duration-300"></div>
                </button>
            </div>
        </div>
    );
}
