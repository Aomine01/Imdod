import { ArrowRight, Clock, LockOpen, Lock, Building2 } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import CountUp from '../components/CountUp';

const challengesData = [
    {
        id: 1,
        title: 'Supply Chain Forecasting',
        description: 'AI-powered demand forecasting for retail network',
        category: 'Logistics',
        prize: '$50,000',
        type: 'public',
        deadline: '14 days',
        applicants: 23,
    },
    {
        id: 2,
        title: 'ESG Data Automation',
        description: 'Automated sustainability reporting platform',
        category: 'Sustainability',
        prize: '$75,000',
        type: 'anonymous',
        deadline: '21 days',
        applicants: 12,
    },
    {
        id: 3,
        title: 'Digital Payment Integration',
        description: 'Payment solution for unbanked populations',
        category: 'FinTech',
        prize: '$100,000',
        type: 'public',
        deadline: '30 days',
        applicants: 45,
    },
];

export default function CorporateSection() {
    const { ref, isVisible } = useInView({ threshold: 0.1 });

    return (
        <section ref={ref} id="corporate" className="relative w-full py-32">
            {/* Background */}
            <div className="absolute inset-0">
                <img
                    src="/architectural-texture.jpg"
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
                            Corporate Wall
                        </p>
                        <h2
                            className={`title text-4xl md:text-5xl text-white mb-4 transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'
                                }`}
                        >
                            Solve enterprise challenges
                        </h2>
                        <p
                            className={`text-white/60 max-w-xl mx-auto transition-all duration-700 delay-100 ${isVisible ? 'opacity-100' : 'opacity-0'
                                }`}
                        >
                            Compete for pilots, procurement contracts, and strategic partnerships
                        </p>
                    </div>

                    {/* Challenge Cards - Horizontal Row Layout */}
                    <div className="space-y-4 max-w-4xl mx-auto">
                        {challengesData.map((challenge, index) => (
                            <div
                                key={challenge.id}
                                className={`card p-6 cursor-pointer group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                                    }`}
                                style={{ transitionDelay: `${200 + index * 100}ms` }}
                            >
                                <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
                                    {/* Left - Info */}
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            {challenge.type === 'anonymous' ? (
                                                <span className="px-2 py-0.5 rounded-full bg-white/5 text-white/50 text-xs flex items-center gap-1">
                                                    <Lock className="w-3 h-3" />
                                                    Anonymous
                                                </span>
                                            ) : (
                                                <span className="px-2 py-0.5 rounded-full bg-white/5 text-white/50 text-xs flex items-center gap-1">
                                                    <LockOpen className="w-3 h-3" />
                                                    Public
                                                </span>
                                            )}
                                            <span className="px-2 py-0.5 rounded-full bg-white/5 text-white/50 text-xs">
                                                {challenge.category}
                                            </span>
                                        </div>
                                        <h3 className="text-lg font-medium text-white group-hover:text-[#C6A75E] transition-colors">
                                            {challenge.title}
                                        </h3>
                                        <p className="text-white/50 text-sm">{challenge.description}</p>
                                    </div>

                                    {/* Center - Stats */}
                                    <div className="flex items-center gap-8 lg:px-8 lg:border-x lg:border-white/10">
                                        <div className="text-center">
                                            <p className="text-2xl font-bold text-[#C6A75E]">{challenge.prize}</p>
                                            <p className="text-xs text-white/40 uppercase">Prize</p>
                                        </div>
                                        <div className="text-center">
                                            <CountUp end={challenge.applicants} className="text-xl font-medium text-white" duration={1500} />
                                            <p className="text-xs text-white/40 uppercase">Applicants</p>
                                        </div>
                                    </div>

                                    {/* Right - Deadline + View */}
                                    <div className="flex items-center gap-4">
                                        <span className="text-white/40 text-sm flex items-center gap-1">
                                            <Clock className="w-4 h-4" />
                                            {challenge.deadline}
                                        </span>
                                        <button className="btn-secondary text-sm py-2 px-4">View</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTAs */}
                    <div
                        className={`flex justify-center gap-4 mt-12 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'
                            }`}
                    >
                        <button className="btn-primary flex items-center gap-2">
                            <Building2 className="w-4 h-4" />
                            Post Challenge
                        </button>
                        <button className="btn-secondary flex items-center gap-2">
                            Browse All
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
