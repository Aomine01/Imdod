import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const platformLinks = ['Marketplace', 'Corporate Wall', 'For Founders', 'For Investors'];
const companyLinks = [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Careers', href: '#' },
];

export default function FooterSection() {
    return (
        <footer className="relative w-full">
            {/* CTA Section */}
            <div className="relative py-24 text-center">
                <div className="absolute inset-0 bg-[#0A0E16]" />
                <div className="relative z-10 px-8 lg:px-20">
                    <div className="max-w-2xl mx-auto">
                        <h2 className="title text-4xl md:text-5xl text-white mb-4">
                            Ready to build the future?
                        </h2>
                        <p className="text-white/50 mb-10">
                            Join Uzbekistan's premier investment platform
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-6 py-3.5 rounded-full bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#C6A75E]/50 transition-colors"
                            />
                            <button className="btn-primary !rounded-full whitespace-nowrap">
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Content */}
            <div className="relative border-t border-white/5 bg-[#0A0E16]">
                {/* Large watermark text */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <p className="absolute bottom-8 left-0 right-0 text-center text-[12vw] font-bold text-white/[0.02] tracking-widest select-none leading-none" style={{ fontFamily: 'var(--font-serif)' }}>
                        IMDOD
                    </p>
                </div>

                <div className="relative z-10 px-8 lg:px-20 py-16">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                            {/* Brand */}
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-9 h-9 rounded-full border border-[#C6A75E]/30 flex items-center justify-center text-[#C6A75E] font-bold text-sm">
                                        I
                                    </div>
                                    <span className="text-white font-semibold text-lg" style={{ fontFamily: 'var(--font-serif)' }}>
                                        Imdod
                                    </span>
                                </div>
                                <p className="text-sm text-white/40 leading-relaxed mb-6">
                                    Uzbekistan's national investment and innovation platform.
                                </p>
                                {/* Social Icons */}
                                <div className="flex items-center gap-3">
                                    {/* LinkedIn */}
                                    <a href="#" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-[#C6A75E] hover:border-[#C6A75E]/30 transition-all">
                                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                        </svg>
                                    </a>
                                    {/* Twitter/X */}
                                    <a href="#" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-[#C6A75E] hover:border-[#C6A75E]/30 transition-all">
                                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                        </svg>
                                    </a>
                                    {/* Telegram */}
                                    <a href="#" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-[#C6A75E] hover:border-[#C6A75E]/30 transition-all">
                                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                                        </svg>
                                    </a>
                                </div>
                            </div>

                            {/* Platform */}
                            <div>
                                <h4 className="text-white font-semibold text-sm mb-5" style={{ fontFamily: 'var(--font-serif)' }}>
                                    Platform
                                </h4>
                                <ul className="space-y-3">
                                    {platformLinks.map((link) => (
                                        <li key={link}>
                                            <a href="#" className="text-sm text-white/40 hover:text-[#C6A75E] transition-colors">
                                                {link}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Company */}
                            <div>
                                <h4 className="text-white font-semibold text-sm mb-5" style={{ fontFamily: 'var(--font-serif)' }}>
                                    Company
                                </h4>
                                <ul className="space-y-3">
                                    {companyLinks.map((link) => (
                                        <li key={link.label}>
                                            {link.href.startsWith('/') ? (
                                                <Link to={link.href} className="text-sm text-white/40 hover:text-[#C6A75E] transition-colors">
                                                    {link.label}
                                                </Link>
                                            ) : (
                                                <a href={link.href} className="text-sm text-white/40 hover:text-[#C6A75E] transition-colors">
                                                    {link.label}
                                                </a>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Contact */}
                            <div>
                                <h4 className="text-white font-semibold text-sm mb-5" style={{ fontFamily: 'var(--font-serif)' }}>
                                    Contact
                                </h4>
                                <ul className="space-y-3">
                                    <li>
                                        <a href="mailto:hello@imdod.uz" className="flex items-center gap-2 text-sm text-white/40 hover:text-[#C6A75E] transition-colors">
                                            <Mail className="w-4 h-4" />
                                            hello@imdod.uz
                                        </a>
                                    </li>
                                    <li>
                                        <a href="tel:+998712345678" className="flex items-center gap-2 text-sm text-white/40 hover:text-[#C6A75E] transition-colors">
                                            <Phone className="w-4 h-4" />
                                            +998 71 234 56 78
                                        </a>
                                    </li>
                                    <li>
                                        <span className="flex items-center gap-2 text-sm text-white/40">
                                            <MapPin className="w-4 h-4" />
                                            Tashkent, Uzbekistan
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Bottom Bar */}
                        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                            <div className="flex items-center gap-2 text-xs text-white/30">
                                <span>© 2025 Imdod</span>
                                <span>·</span>
                                <a href="#" className="hover:text-white/50 transition-colors">Privacy</a>
                                <a href="#" className="hover:text-white/50 transition-colors">Terms</a>
                            </div>
                            <p className="text-xs text-white/20 tracking-[0.2em] uppercase">
                                The end — or a new beginning...
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
