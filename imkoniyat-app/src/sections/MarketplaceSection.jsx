import { useState } from 'react';
import { ArrowRight, MapPin, Users, Clock } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import CountUp from '../components/CountUp';

const startupsData = [
    {
        id: 1,
        name: 'GreenRoute Logistics',
        tagline: 'AI-powered supply chain optimization',
        category: 'Logistics',
        location: 'Tashkent',
        stage: 'Series A',
        raised: 1200000,
        target: 1500000,
        investors: 42,
        daysLeft: 14,
        score: 837,
    },
    {
        id: 2,
        name: 'MediConnect UZ',
        tagline: 'Digital health platform',
        category: 'Health',
        location: 'Samarkand',
        stage: 'Seed',
        raised: 450000,
        target: 1000000,
        investors: 28,
        daysLeft: 21,
        score: 792,
    },
    {
        id: 3,
        name: 'AgroTech Solutions',
        tagline: 'Smart farming technology',
        category: 'AgriTech',
        location: 'Fergana',
        stage: 'Pre-Seed',
        raised: 160000,
        target: 500000,
        investors: 15,
        daysLeft: 30,
        score: 756,
    },
    {
        id: 4,
        name: 'FinPay',
        tagline: 'Payment infrastructure for SMEs',
        category: 'FinTech',
        location: 'Tashkent',
        stage: 'Series A',
        raised: 2300000,
        target: 2500000,
        investors: 67,
        daysLeft: 5,
        score: 891,
    },
];

const categories = ['All', 'AgriTech', 'FinTech', 'Health', 'Logistics'];

function formatCurrency(value) {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
    return `$${value}`;
}

export default function MarketplaceSection() {
    const [category, setCategory] = useState('All');
    const { ref, isVisible } = useInView({ threshold: 0.1 });

    const filteredStartups =
        category === 'All'
            ? startupsData
            : startupsData.filter((s) => s.category === category);

    return (
        <section ref={ref} id="marketplace" className="relative w-full py-32">
            {/* Background */}
            <div className="absolute inset-0">
                <img
                    src="/office-architecture.jpg"
                    alt="Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#0B0F17]/85" />
            </div>

            <div className="relative z-10 px-8 lg:px-20">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                        <div>
                            <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#C6A75E] mb-4">
                                Marketplace
                            </p>
                            <h2
                                className={`title text-4xl md:text-5xl text-white mb-4 transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'
                                    }`}
                            >
                                Discover vetted startups
                            </h2>
                        </div>
                        <button
                            className={`btn-secondary flex items-center gap-2 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100' : 'opacity-0'
                                }`}
                        >
                            View All
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Category Filters */}
                    <div
                        className={`flex flex-wrap gap-2 mb-10 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100' : 'opacity-0'
                            }`}
                    >
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setCategory(cat)}
                                className={`px-4 py-2 rounded-full text-sm transition-all ${category === cat
                                    ? 'bg-white/10 text-white'
                                    : 'text-white/50 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Startup Grid */}
                    <div className="grid md:grid-cols-2 gap-4">
                        {filteredStartups.map((startup, index) => (
                            <div
                                key={startup.id}
                                className={`card p-6 cursor-pointer group transition-all duration-700 ${isVisible
                                    ? 'opacity-100 translate-y-0'
                                    : 'opacity-0 translate-y-8'
                                    }`}
                                style={{ transitionDelay: `${300 + index * 100}ms` }}
                            >
                                {/* Top Row */}
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <span className="px-3 py-1 rounded-full text-xs bg-white/5 text-white/70 border border-white/10">
                                            {startup.stage}
                                        </span>
                                        <span className="flex items-center gap-1 text-xs text-white/40">
                                            <MapPin className="w-3 h-3" />
                                            {startup.location}
                                        </span>
                                    </div>
                                    <CountUp end={startup.score} className="text-2xl font-bold text-[#C6A75E]" duration={2000} />
                                </div>

                                {/* Company Info */}
                                <h3 className="title text-xl text-white mb-1 group-hover:text-[#C6A75E] transition-colors">
                                    {startup.name}
                                </h3>
                                <p className="text-sm text-white/40 mb-6">{startup.tagline}</p>

                                {/* Progress */}
                                <div className="mb-4">
                                    <div className="flex justify-between text-xs mb-2">
                                        <span className="text-white/60">
                                            {formatCurrency(startup.raised)} raised
                                        </span>
                                        <span className="text-white/40">
                                            of {formatCurrency(startup.target)}
                                        </span>
                                    </div>
                                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-[#C6A75E] rounded-full transition-all duration-[1500ms] ease-out"
                                            style={{
                                                width: isVisible ? `${Math.min(
                                                    (startup.raised / startup.target) * 100,
                                                    100
                                                )}%` : '0%',
                                                transitionDelay: `${500 + index * 150}ms`,
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="flex items-center gap-4 text-xs text-white/40">
                                    <span className="flex items-center gap-1">
                                        <Users className="w-3 h-3" />
                                        <CountUp end={startup.investors} className="" duration={1500} /> investors
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Clock className="w-3 h-3" />
                                        <CountUp end={startup.daysLeft} className="" duration={1500} /> days left
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
