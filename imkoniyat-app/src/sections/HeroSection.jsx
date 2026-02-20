import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setTimeout(() => setIsVisible(true), 100);
    }, []);

    return (
        <section id="hero" className="relative min-h-screen w-full overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0">
                <img
                    src="/hero-city-dusk.jpg"
                    alt="Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#0B0F17]/80" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex min-h-screen items-center">
                <div className="w-full px-8 lg:px-20 py-32">
                    <div className="max-w-7xl mx-auto">
                        <div className="max-w-2xl">
                            {/* Left - Text Content */}
                            <div>
                                <p
                                    className={`text-xs font-medium uppercase tracking-[0.15em] text-[#C6A75E] mb-6 transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'
                                        }`}
                                >
                                    Uzbekistan's Investment Platform
                                </p>
                                <h1
                                    className={`title text-5xl md:text-6xl lg:text-7xl text-white mb-6 transition-all duration-700 delay-100 ${isVisible
                                        ? 'opacity-100 translate-y-0'
                                        : 'opacity-0 translate-y-8'
                                        }`}
                                >
                                    Invest in the next generation
                                </h1>
                                <p
                                    className={`text-lg text-white/60 mb-10 max-w-md transition-all duration-700 delay-200 ${isVisible
                                        ? 'opacity-100 translate-y-0'
                                        : 'opacity-0 translate-y-8'
                                        }`}
                                >
                                    Democratized capital, corporate challenges, and secure
                                    on-platform liquidity.
                                </p>
                                <div
                                    className={`flex gap-4 transition-all duration-700 delay-300 ${isVisible
                                        ? 'opacity-100 translate-y-0'
                                        : 'opacity-0 translate-y-8'
                                        }`}
                                >
                                    <button className="btn-primary flex items-center gap-2">
                                        Explore Deals
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                    <button className="btn-secondary">Apply as Founder</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
