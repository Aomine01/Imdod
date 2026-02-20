import { ArrowRight, TrendingUp, Zap, Shield, Users, ChartColumn, Check } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import CountUp from '../components/CountUp';

const scoreBreakdown = [
    { name: 'Team', weight: 30, score: 92, icon: Users },
    { name: 'Market', weight: 25, score: 88, icon: TrendingUp },
    { name: 'Technology', weight: 15, score: 85, icon: Zap },
    { name: 'Traction', weight: 15, score: 78, icon: ChartColumn },
    { name: 'Governance', weight: 15, score: 82, icon: Shield },
];

const howItWorks = [
    { step: 1, title: 'Apply', desc: 'Submit your startup profile' },
    { step: 2, title: 'Get Scored', desc: 'AI + expert evaluation' },
    { step: 3, title: 'Raise', desc: 'Connect with investors' },
];

const whatYouGet = [
    'Investability Score',
    'Investor Matching',
    'Due Diligence Tools',
    'Cap Table Management',
    'Document Vault',
    'E-IMZO Signing',
];

export default function FoundersSection() {
    const { ref, isVisible } = useInView({ threshold: 0.1 });

    const totalScore = Math.round(
        scoreBreakdown.reduce((acc, item) => acc + (item.score * item.weight) / 100, 0)
    );

    return (
        <section ref={ref} id="founders" className="relative w-full py-32">
            {/* Background */}
            <div className="absolute inset-0">
                <img
                    src="/building-facade.jpg"
                    alt="Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#0B0F17]/85" />
            </div>

            <div className="relative z-10 px-8 lg:px-20">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#C6A75E] mb-4">
                            For Founders
                        </p>
                        <h2
                            className={`title text-4xl md:text-5xl text-white mb-4 transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'
                                }`}
                        >
                            Raise with confidence
                        </h2>
                        <p
                            className={`text-white/60 max-w-xl mx-auto transition-all duration-700 delay-100 ${isVisible ? 'opacity-100' : 'opacity-0'
                                }`}
                        >
                            Get your Investability Score and connect with verified investors
                        </p>
                    </div>

                    {/* Split Layout */}
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Left - Sample Report Card */}
                        <div
                            className={`glass p-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                                }`}
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <p className="text-white/50 text-sm">Investability Score</p>
                                    <p className="text-white">Sample Report</p>
                                </div>
                                <div className="text-right">
                                    <CountUp end={totalScore} className="text-5xl font-bold text-[#C6A75E]" duration={2500} />
                                    <span className="text-white/40">/1000</span>
                                </div>
                            </div>

                            {/* Score Breakdown Bars */}
                            <div className="space-y-4">
                                {scoreBreakdown.map((item, index) => (
                                    <div key={item.name}>
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-3">
                                                <item.icon className="w-4 h-4 text-white/40" />
                                                <span className="text-white text-sm">{item.name}</span>
                                                <span className="text-white/40 text-xs">({item.weight}%)</span>
                                            </div>
                                            <CountUp end={item.score} className="text-[#C6A75E] font-medium" duration={2000} />
                                        </div>
                                        <div className="h-1 rounded-full bg-white/10">
                                            <div
                                                className="h-full rounded-full bg-[#C6A75E] transition-all duration-1000"
                                                style={{
                                                    width: isVisible ? `${item.score}%` : '0%',
                                                    transitionDelay: `${400 + index * 100}ms`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Grade & Percentile Footer */}
                            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                                <div>
                                    <p className="text-white/50 text-sm">Grade</p>
                                    <p className="text-2xl font-bold text-[#C6A75E]">A+</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-white/50 text-sm">Percentile</p>
                                    <p className="text-white">Top 15%</p>
                                </div>
                            </div>
                        </div>

                        {/* Right - How it Works + What You Get */}
                        <div
                            className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                                }`}
                        >
                            {/* How it works */}
                            <h3 className="text-xl font-medium text-white mb-6">How it works</h3>
                            <div className="space-y-6 mb-10">
                                {howItWorks.map((item) => (
                                    <div key={item.step} className="flex gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[#C6A75E]/20 flex items-center justify-center flex-shrink-0">
                                            <span className="text-[#C6A75E] font-medium">{item.step}</span>
                                        </div>
                                        <div>
                                            <h4 className="text-white font-medium">{item.title}</h4>
                                            <p className="text-white/50 text-sm">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* What you get */}
                            <div className="mb-8">
                                <h4 className="text-white font-medium mb-4">What you get</h4>
                                <div className="grid grid-cols-2 gap-3">
                                    {whatYouGet.map((item) => (
                                        <div key={item} className="flex items-center gap-2">
                                            <Check className="w-4 h-4 text-[#C6A75E] flex-shrink-0" />
                                            <span className="text-white/70 text-sm">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* CTA */}
                            <button className="btn-primary w-full flex items-center justify-center gap-2">
                                Apply as Founder
                                <ArrowRight className="w-4 h-4" />
                            </button>
                            <p className="text-white/40 text-xs text-center mt-3">
                                Free application. No commitment.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
