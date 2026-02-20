import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Target, Users, Globe, Shield, Lightbulb, TrendingUp, ArrowRight } from 'lucide-react';
import Navigation from '../components/Navigation';

const values = [
    {
        icon: Target,
        title: 'Mission-Driven',
        description: 'Empowering Uzbekistan\'s innovative entrepreneurs with access to capital and growth tools.',
    },
    {
        icon: Shield,
        title: 'Trust & Transparency',
        description: 'Every startup is vetted. Every transaction is secured. Every investor is verified.',
    },
    {
        icon: Lightbulb,
        title: 'Innovation First',
        description: 'We leverage AI scoring, smart escrow, and blockchain-grade security for modern investing.',
    },
    {
        icon: Globe,
        title: 'Local Impact, Global Vision',
        description: 'Building Uzbekistan\'s startup ecosystem while connecting to international markets.',
    },
];

const stats = [
    { value: '150+', label: 'Startups Funded' },
    { value: '$12M+', label: 'Capital Deployed' },
    { value: '2,500+', label: 'Active Investors' },
    { value: '95%', label: 'Satisfaction Rate' },
];

const team = [
    { name: 'Hikmatov Hojikabir', role: 'Founder', initial: 'H' },
    { name: "G'aniyev Sharofiddin", role: 'Co-Founder & CTO', initial: 'S' },
    { name: 'Shamsiddinov Zayniddin', role: 'CEO', initial: 'Z' },
    { name: 'Alimatov Muhammadali', role: 'CFO', initial: 'M' },
];

export default function AboutPage() {
    const [isVisible, setIsVisible] = useState(false);

    useState(() => {
        setTimeout(() => setIsVisible(true), 50);
    });

    return (
        <div className="min-h-screen bg-[#0B0F17]">
            <Navigation />

            {/* Hero */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#C6A75E]/5 rounded-full blur-[120px]" />
                    <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#C6A75E]/3 rounded-full blur-[120px]" />
                </div>
                <div className="relative z-10 px-8 lg:px-20">
                    <div className="max-w-4xl mx-auto text-center">
                        <p
                            className={`text-xs font-medium uppercase tracking-[0.15em] text-[#C6A75E] mb-6 transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                        >
                            About Imdod
                        </p>
                        <h1
                            className={`title text-5xl md:text-6xl text-white mb-6 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                        >
                            Building the future of investing in Uzbekistan
                        </h1>
                        <p
                            className={`text-lg text-white/50 max-w-2xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                        >
                            Imdod is the nation's premier investment platform, connecting visionary founders with forward-thinking investors through technology and trust.
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="relative py-16 border-y border-white/5">
                <div className="px-8 lg:px-20">
                    <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, i) => (
                            <div
                                key={stat.label}
                                className={`text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                                style={{ transitionDelay: `${300 + i * 100}ms` }}
                            >
                                <p className="text-3xl md:text-4xl font-bold text-[#C6A75E] mb-1">{stat.value}</p>
                                <p className="text-sm text-white/40">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="relative py-24">
                <div className="px-8 lg:px-20">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#C6A75E] mb-4">Our Values</p>
                            <h2 className="title text-4xl md:text-5xl text-white">What drives us</h2>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {values.map((value, i) => (
                                <div
                                    key={value.title}
                                    className="card p-6 group"
                                >
                                    <div className="w-12 h-12 rounded-full bg-[#C6A75E]/10 flex items-center justify-center mb-5 group-hover:bg-[#C6A75E]/20 transition-colors">
                                        <value.icon className="w-5 h-5 text-[#C6A75E]" />
                                    </div>
                                    <h3 className="text-white font-semibold mb-2 group-hover:text-[#C6A75E] transition-colors">
                                        {value.title}
                                    </h3>
                                    <p className="text-sm text-white/40 leading-relaxed">{value.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="relative py-24 border-t border-white/5">
                <div className="px-8 lg:px-20">
                    <div className="max-w-4xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#C6A75E] mb-4">Our Story</p>
                                <h2 className="title text-3xl md:text-4xl text-white mb-6">From idea to impact</h2>
                                <div className="space-y-4 text-white/50 text-sm leading-relaxed">
                                    <p>
                                        Imdod was founded with a simple belief: that Uzbekistan's brightest entrepreneurs deserve access to the same caliber of investment tools available in global startup ecosystems.
                                    </p>
                                    <p>
                                        Our platform combines AI-powered startup scoring, secure escrow mechanisms, and a curated marketplace to create an investment experience that's transparent, efficient, and accessible.
                                    </p>
                                    <p>
                                        Today, we serve thousands of investors and hundreds of startups across Central Asia, with a vision to become the region's leading investment platform.
                                    </p>
                                </div>
                            </div>
                            <div className="glass p-8">
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[#C6A75E]/20 flex items-center justify-center flex-shrink-0">
                                            <span className="text-[#C6A75E] font-bold text-sm">1</span>
                                        </div>
                                        <div>
                                            <p className="text-white font-medium text-sm">2022 — Founded</p>
                                            <p className="text-white/40 text-xs">Idea conceived in Tashkent</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[#C6A75E]/20 flex items-center justify-center flex-shrink-0">
                                            <span className="text-[#C6A75E] font-bold text-sm">2</span>
                                        </div>
                                        <div>
                                            <p className="text-white font-medium text-sm">2023 — Platform Launch</p>
                                            <p className="text-white/40 text-xs">First 50 startups onboarded</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[#C6A75E]/20 flex items-center justify-center flex-shrink-0">
                                            <span className="text-[#C6A75E] font-bold text-sm">3</span>
                                        </div>
                                        <div>
                                            <p className="text-white font-medium text-sm">2024 — Growth Phase</p>
                                            <p className="text-white/40 text-xs">$12M+ deployed across sectors</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[#C6A75E] flex items-center justify-center flex-shrink-0">
                                            <TrendingUp className="w-4 h-4 text-[#0B0F17]" />
                                        </div>
                                        <div>
                                            <p className="text-white font-medium text-sm">2025 — The Future</p>
                                            <p className="text-white/40 text-xs">Expanding across Central Asia</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="relative py-24 border-t border-white/5">
                <div className="px-8 lg:px-20">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#C6A75E] mb-4">Our Team</p>
                            <h2 className="title text-4xl md:text-5xl text-white">The people behind Imdod</h2>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
                            {team.map((member) => (
                                <div key={member.name} className="text-center group">
                                    <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4 group-hover:border-[#C6A75E]/30 transition-colors">
                                        <span className="text-2xl font-bold text-[#C6A75E]">{member.initial}</span>
                                    </div>
                                    <h3 className="text-white text-sm font-medium">{member.name}</h3>
                                    <p className="text-white/40 text-xs mt-1">{member.role}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="relative py-24 border-t border-white/5 bg-[#0A0E16]">
                <div className="px-8 lg:px-20 text-center">
                    <h2 className="title text-3xl md:text-4xl text-white mb-4">Ready to join us?</h2>
                    <p className="text-white/50 mb-8 max-w-md mx-auto">Whether you're a founder or an investor, Imdod is here for you.</p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <Link to="/signup" className="btn-primary flex items-center gap-2 justify-center">
                            Get Started <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link to="/contact" className="btn-secondary">Contact Us</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
