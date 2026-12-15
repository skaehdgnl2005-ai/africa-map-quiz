import { useState, useEffect } from 'react';
import AfricaMap from './AfricaMap';
import countriesData from '../data/countries.json';
import { geoCentroid, geoArea } from 'd3-geo';

// Pre-filter invalid entries
const africaCountries = countriesData.filter(c => c.iso && c.id && c.en);

export default function QuizScreen({ config, onEnd }) {
    const language = config?.language || 'ko';
    const totalQuestions = config?.questionCount || 5;

    const [currentQuestion, setCurrentQuestion] = useState(1);
    const [score, setScore] = useState(0);
    const [targetCountry, setTargetCountry] = useState(null);
    const [options, setOptions] = useState([]);
    const [isAnswering, setIsAnswering] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [incorrectAnswers, setIncorrectAnswers] = useState([]);

    const [geoData, setGeoData] = useState(null);
    const [targetCentroid, setTargetCentroid] = useState([20, 0]); // Default Africa center
    const [targetZoom, setTargetZoom] = useState(2);


    // Load Africa-only GeoJSON from local public folder (same domain, no CORS)
    useEffect(() => {
        fetch('/africa-geo.json')
            .then(res => res.json())
            .then(data => setGeoData(data))
            .catch(err => console.error("Failed to load Africa GeoJSON", err));
    }, []);

    // Generate a new question
    const generateQuestion = () => {
        // Pick random target
        const targetIdx = Math.floor(Math.random() * africaCountries.length);
        const target = africaCountries[targetIdx];

        // Pick 4 distractors
        const remaining = africaCountries.filter(c => c.iso !== target.iso);
        const distractors = [];
        for (let i = 0; i < 4; i++) {
            const dIdx = Math.floor(Math.random() * remaining.length);
            distractors.push(remaining.splice(dIdx, 1)[0]);
        }

        const allOptions = [target, ...distractors].sort(() => Math.random() - 0.5);

        setTargetCountry(target);
        setOptions(allOptions);
        setIsAnswering(false);
        setSelectedOption(null);

        // Calculate centroid and zoom for targeting
        if (geoData) {
            const feature = geoData.features.find(f => f.properties["ISO3166-1-Alpha-3"] === target.iso);
            if (feature) {
                setTargetCentroid(geoCentroid(feature));
                const area = geoArea(feature);
                // Reduce the base zoom multiplier so large countries don't over-zoom (e.g., from 0.5 to 0.2)
                setTargetZoom(Math.min(6, Math.max(1.2, 0.2 / (area || 0.01))));
            } else {
                setTargetCentroid([20, 0]);
                setTargetZoom(1.5);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    };

    // Initial load
    useEffect(() => {
        if (geoData && !targetCountry) generateQuestion();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [geoData]);

    const handleSelect = (option) => {
        if (isAnswering) return;

        setIsAnswering(true);
        setSelectedOption(option.iso);

        const isCorrect = option.iso === targetCountry.iso;
        if (isCorrect) {
            setScore(s => s + 1);
        } else {
            setIncorrectAnswers(prev => [...prev, targetCountry]);
        }

        // Wait and proceed
        setTimeout(() => {
            if (currentQuestion < totalQuestions) {
                setCurrentQuestion(q => q + 1);
                generateQuestion();
            } else {
                onEnd(score + (isCorrect ? 1 : 0), [...incorrectAnswers, ...(isCorrect ? [] : [targetCountry])]);
            }
        }, 2000); // Wait 2s to show correct/incorrect states
    };

    if (!geoData || !targetCountry) {
        return <div className="flex-1 flex items-center justify-center bg-slate-50 dark:bg-[#0A0A0A] transition-colors duration-300">
            <div className="w-12 h-12 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
        </div>;
    }

    return (
        <div className="fixed inset-0 z-40 flex flex-col bg-slate-50 dark:bg-[#0A0A0A] transition-colors duration-300">
            <div className="w-full h-full flex flex-col font-sans">
                {/* Header */}
                <header className="flex items-center justify-between pl-4 pr-16 sm:pl-6 sm:pr-20 lg:pl-12 lg:pr-24 py-3 sm:py-5 border-b border-slate-200 dark:border-white/5 bg-white/80 dark:bg-[#0A0A0A]/80 backdrop-blur-md z-30 shrink-0 transition-colors duration-300">
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse hidden sm:block"></span>
                            <div className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                                {language === 'ko' ? '진행도' : 'Progress'}
                            </div>
                        </div>
                        <div className="text-xl font-bold font-mono text-slate-900 dark:text-white tracking-tight">
                            {String(currentQuestion).padStart(2, '0')}<span className="text-slate-400 dark:text-slate-600">/{String(totalQuestions).padStart(2, '0')}</span>
                        </div>
                    </div>

                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block text-slate-600 dark:text-slate-300 font-medium text-sm tracking-wide">
                        {language === 'ko' ? '하이라이트된 국가를 식별하세요' : 'Identify the highlighted country'}
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest hidden sm:block">
                            {language === 'ko' ? '정밀도 점수' : 'Accuracy Score'}
                        </div>
                        <div className="text-indigo-600 dark:text-indigo-400 font-mono font-bold text-2xl drop-shadow-[0_0_8px_rgba(79,70,229,0.2)] dark:drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]">
                            {String(score).padStart(2, '0')}
                        </div>
                    </div>
                </header>

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col lg:flex-row relative overflow-hidden min-h-0">
                    {/* Map Area */}
                    <div className="w-full h-[38vh] sm:h-[45vh] lg:h-auto lg:w-3/5 xl:w-2/3 bg-slate-100 dark:bg-[#050505] relative flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/5 z-0 transition-colors duration-300 shrink-0">
                        {/* Map Grid Background */}
                        <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:48px_48px] transition-colors duration-300"></div>

                        <div className="relative z-10 w-full h-full">
                            <AfricaMap
                                targetId={targetCountry.id}
                                targetIso={targetCountry.iso}
                                geoData={geoData}
                                center={targetCentroid}
                                zoom={targetZoom}
                                onMoveEnd={({ coordinates, zoom }) => {
                                    setTargetCentroid(coordinates);
                                    setTargetZoom(zoom);
                                }}
                            />
                        </div>

                        {/* Zoom Controls Overlay */}
                        <div className="absolute bottom-6 right-6 flex flex-col gap-2 z-20">
                            <button
                                onClick={() => setTargetZoom(z => Math.min(z * 1.5, 12))}
                                className="w-10 h-10 bg-white/80 dark:bg-white/5 backdrop-blur-md rounded-xl border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-white/10 hover:border-slate-300 dark:hover:border-white/20 shadow-sm transition-all active:scale-95"
                                aria-label="Zoom In"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                            </button>
                            <button
                                onClick={() => setTargetZoom(z => Math.max(z / 1.5, 1))}
                                className="w-10 h-10 bg-white/80 dark:bg-white/5 backdrop-blur-md rounded-xl border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-white/10 hover:border-slate-300 dark:hover:border-white/20 shadow-sm transition-all active:scale-95"
                                aria-label="Zoom Out"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"></path></svg>
                            </button>
                        </div>
                    </div>

                    {/* Options Pane */}
                    <div className="w-full lg:w-2/5 xl:w-1/3 bg-white dark:bg-[#0A0A0A] p-3 sm:p-6 lg:p-12 flex flex-col justify-center relative z-20 overflow-y-auto transition-colors duration-300 min-h-0 flex-1">
                        <div className="max-w-md w-full mx-auto">
                            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-500 uppercase tracking-[0.2em] mb-2 sm:mb-4 lg:mb-8 flex items-center gap-3">
                                <span className="w-4 h-[1px] bg-slate-300 dark:bg-slate-700"></span>
                                {language === 'ko' ? '후보 옵션' : 'Candidate Options'}
                            </h3>

                            <div className="space-y-2 sm:space-y-3">
                                {options.map((option, idx) => {
                                    const isSelected = selectedOption === option.iso;
                                    const isCorrectTarget = option.iso === targetCountry.iso;

                                    let btnClass = "border-slate-200 dark:border-white/5 bg-white dark:bg-transparent text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/20 hover:bg-slate-50 dark:hover:bg-white/[0.02]";
                                    let indexClass = "bg-slate-100 dark:bg-white/5 text-slate-500 group-hover:bg-slate-200 dark:group-hover:bg-white/10 group-hover:text-slate-700 dark:group-hover:text-slate-300";

                                    if (isAnswering) {
                                        if (isCorrectTarget) {
                                            btnClass = "border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-white shadow-sm dark:shadow-[0_0_20px_rgba(99,102,241,0.15)]";
                                            indexClass = "bg-indigo-500 text-white";
                                        } else if (isSelected && !isCorrectTarget) {
                                            btnClass = "border-rose-300 dark:border-rose-500/50 bg-rose-50 dark:bg-rose-500/5 text-rose-600 dark:text-rose-300 animate-shake";
                                            indexClass = "bg-rose-500 text-white dark:bg-rose-500/20 dark:text-rose-400";
                                        } else {
                                            btnClass = "border-transparent bg-transparent text-slate-400 dark:text-slate-600 opacity-60 dark:opacity-40";
                                            indexClass = "bg-transparent text-slate-400 dark:text-slate-700";
                                        }
                                    }

                                    return (
                                        <button
                                            key={option.iso}
                                            disabled={isAnswering}
                                            onClick={() => handleSelect(option)}
                                            className={`group w-full p-2.5 sm:p-4 rounded-xl border flex items-center justify-between text-left transition-all duration-300 ${btnClass}`}
                                        >
                                            <span className="flex items-center gap-4">
                                                <span className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center text-xs font-mono transition-colors ${indexClass}`}>
                                                    {String.fromCharCode(65 + idx)}
                                                </span>
                                                <span className="font-semibold text-sm sm:text-base lg:text-lg">
                                                    {language === 'ko' ? option.ko : option.en}
                                                </span>
                                            </span>

                                            {isAnswering && isCorrectTarget && (
                                                <svg className="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                                </svg>
                                            )}
                                            {isAnswering && isSelected && !isCorrectTarget && (
                                                <svg className="w-5 h-5 text-rose-500 dark:text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
