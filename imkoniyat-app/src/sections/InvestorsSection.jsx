import { ArrowRight, TrendingUp, CheckCircle, Clock, Download, Eye } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import CountUp from '../components/CountUp';

export default function InvestorsSection() {
    const { ref, isVisible } = useInView({ threshold: 0.1 });

    return (
        <section ref={ref} id="investors" className="relative w-full py-32">
            {/* Background */}
            <div className="absolute inset-0">
                <img
                    src="/texture-wood.jpg"
                    alt="Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#0B0F17]/92" />
            </div>

            <div className="relative z-10 px-8 lg:px-20">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#C6A75E] mb-4">
                            For Investors
                        </p>
                        <h2
                            className={`title text-4xl md:text-5xl text-white mb-4 transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'
                                }`}
                        >
                            Invest with confidence
                        </h2>
                        <p
                            className={`text-white/50 max-w-2xl mx-auto transition-all duration-700 delay-100 ${isVisible ? 'opacity-100' : 'opacity-0'
                                }`}
                        >
                            Access vetted startups and manage your portfolio with professional tools
                        </p>
                    </div>

                    {/* Dashboard Card */}
                    <div
                        className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                            }`}
                    >
                        <div className="card p-0 overflow-hidden">
                            <div className="grid lg:grid-cols-[1fr,320px]">
                                {/* Left - Portfolio */}
                                <div className="p-8">
                                    {/* Tabs */}
                                    <div className="flex gap-1 mb-8">
                                        <button className="px-4 py-2 rounded-full text-sm bg-white/10 text-white">
                                            Portfolio
                                        </button>
                                        <button className="px-4 py-2 rounded-full text-sm text-white/40 hover:text-white/60 transition-colors">
                                            Analytics
                                        </button>
                                    </div>

                                    {/* Portfolio Value */}
                                    <div className="mb-8">
                                        <p className="text-sm text-white/40 mb-1">Portfolio Value</p>
                                        <div className="flex items-baseline gap-3">
                                            <CountUp end={42800} prefix="$" suffix="" className="text-4xl md:text-5xl font-bold text-white" duration={2500} />
                                            <span className="flex items-center gap-1 text-sm text-emerald-400">
                                                <TrendingUp className="w-4 h-4" />
                                                +12.5%
                                            </span>
                                        </div>
                                    </div>

                                    {/* Chart Area */}
                                    <div className="mb-8">
                                        <svg viewBox="0 0 600 200" className="w-full h-40" preserveAspectRatio="none">
                                            {/* Grid lines */}
                                            <line x1="0" y1="50" x2="600" y2="50" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                                            <line x1="0" y1="100" x2="600" y2="100" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                                            <line x1="0" y1="150" x2="600" y2="150" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

                                            {/* Gradient fill under the line */}
                                            <defs>
                                                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="0%" stopColor="#C6A75E" stopOpacity="0.15" />
                                                    <stop offset="100%" stopColor="#C6A75E" stopOpacity="0" />
                                                </linearGradient>
                                                <clipPath id="chartClip">
                                                    <rect
                                                        x="0" y="0" height="200"
                                                        style={{
                                                            width: isVisible ? '600px' : '0px',
                                                            transition: 'width 2s cubic-bezier(0.4, 0, 0.2, 1)',
                                                        }}
                                                    />
                                                </clipPath>
                                            </defs>
                                            <g clipPath="url(#chartClip)">
                                                <path
                                                    d="M0 160 Q50 155 100 145 T200 130 T300 110 T400 80 T500 60 T600 40 V200 H0 Z"
                                                    fill="url(#chartGradient)"
                                                    style={{
                                                        opacity: isVisible ? 1 : 0,
                                                        transition: 'opacity 1s ease 0.5s',
                                                    }}
                                                />
                                                {/* Line */}
                                                <path
                                                    d="M0 160 Q50 155 100 145 T200 130 T300 110 T400 80 T500 60 T600 40"
                                                    fill="none"
                                                    stroke="#C6A75E"
                                                    strokeWidth="2.5"
                                                    strokeDasharray="800"
                                                    strokeDashoffset={isVisible ? '0' : '800'}
                                                    style={{ transition: 'stroke-dashoffset 2s cubic-bezier(0.4, 0, 0.2, 1)' }}
                                                />
                                            </g>
                                            {/* Dot at end with pulse */}
                                            <circle
                                                cx="600" cy="40" r="4" fill="#C6A75E"
                                                style={{
                                                    opacity: isVisible ? 1 : 0,
                                                    transition: 'opacity 0.3s ease 1.8s',
                                                }}
                                            />
                                            <circle
                                                cx="600" cy="40" r="8" fill="none" stroke="#C6A75E" strokeWidth="1"
                                                style={{
                                                    opacity: isVisible ? 0.3 : 0,
                                                    transition: 'opacity 0.3s ease 1.8s',
                                                }}
                                            />
                                        </svg>
                                        {/* Month labels */}
                                        <div className="flex justify-between text-xs text-white/30 mt-2 px-1">
                                            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, i) => (
                                                <span
                                                    key={month}
                                                    style={{
                                                        opacity: isVisible ? 1 : 0,
                                                        transition: `opacity 0.3s ease ${0.3 + i * 0.15}s`,
                                                    }}
                                                >
                                                    {month}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Bottom Stats */}
                                    <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/5">
                                        <div>
                                            <p className="text-[10px] uppercase tracking-[0.15em] text-white/30 mb-1">Active Deals</p>
                                            <CountUp end={8} className="text-2xl font-bold text-white" duration={1500} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase tracking-[0.15em] text-white/30 mb-1">Total Invested</p>
                                            <CountUp end={38} prefix="$" suffix="K" className="text-2xl font-bold text-white" duration={2000} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase tracking-[0.15em] text-white/30 mb-1">Returns</p>
                                            <CountUp end={4.8} prefix="$" suffix="K" decimals={1} className="text-2xl font-bold text-white" duration={2000} />
                                        </div>
                                    </div>
                                </div>

                                {/* Right - Sidebar */}
                                <div className="border-l border-white/5 bg-white/[0.01]">
                                    {/* Escrow Milestones */}
                                    <div className="p-6 border-b border-white/5">
                                        <h3 className="text-white font-semibold text-sm mb-5" style={{ fontFamily: 'var(--font-serif)' }}>
                                            Escrow Milestones
                                        </h3>
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                                                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm text-white font-medium">Seed Round</p>
                                                    <p className="text-xs text-white/30">Jan 15</p>
                                                </div>
                                                <span className="text-sm text-white/60 font-medium">$50K</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                                                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm text-white font-medium">Product Launch</p>
                                                    <p className="text-xs text-white/30">Mar 20</p>
                                                </div>
                                                <span className="text-sm text-white/60 font-medium">$100K</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                                                    <Clock className="w-4 h-4 text-white/30" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm text-white font-medium">Series A</p>
                                                    <p className="text-xs text-white/30">Upcoming</p>
                                                </div>
                                                <span className="text-sm text-white/60 font-medium">$500K</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Quick Actions */}
                                    <div className="p-6">
                                        <h3 className="text-white font-semibold text-sm mb-5" style={{ fontFamily: 'var(--font-serif)' }}>
                                            Quick Actions
                                        </h3>
                                        <div className="space-y-2">
                                            <button className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.02] border border-white/5 text-sm text-white/70 hover:bg-white/[0.04] hover:border-white/10 transition-all">
                                                Browse New Deals
                                                <ArrowRight className="w-4 h-4 text-white/30" />
                                            </button>
                                            <button className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.02] border border-white/5 text-sm text-white/70 hover:bg-white/[0.04] hover:border-white/10 transition-all">
                                                Download Report
                                                <Download className="w-4 h-4 text-white/30" />
                                            </button>
                                            <button className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.02] border border-white/5 text-sm text-white/70 hover:bg-white/[0.04] hover:border-white/10 transition-all">
                                                Cap Table View
                                                <Eye className="w-4 h-4 text-white/30" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Start Investing CTA */}
                        <div className="text-center mt-10">
                            <button className="btn-primary">
                                <Eye className="w-4 h-4" />
                                Start Investing
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
