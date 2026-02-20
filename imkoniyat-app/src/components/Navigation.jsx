import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navigation() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { label: 'Marketplace', href: '#marketplace' },
        { label: 'Corporate', href: '#corporate' },
        { label: 'Founders', href: '#founders' },
        { label: 'Investors', href: '#investors' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? 'bg-[#0B0F17]/90 backdrop-blur-xl border-b border-white/5'
                : 'bg-transparent'
                }`}
        >
            <div className="px-8 lg:px-20">
                <div className="max-w-7xl mx-auto flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-9 h-9 rounded-lg bg-[#C6A75E] flex items-center justify-center text-[#0B0F17] font-bold text-sm">
                            I
                        </div>
                        <span className="text-white font-semibold text-lg tracking-tight">
                            Imdod
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-white/50 hover:text-white text-sm transition-colors duration-300"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="hidden md:flex items-center gap-4">

                        <Link to="/login" className="btn-secondary !py-2 !px-5 !text-sm">
                            Sign In
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-white p-2"
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileOpen && (
                    <div className="md:hidden pb-6 border-t border-white/5">
                        <div className="flex flex-col gap-4 pt-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className="text-white/60 hover:text-white text-sm transition-colors"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    {link.label}
                                </a>
                            ))}
                            <Link to="/login" className="btn-secondary !py-2 !px-5 !text-sm w-fit" onClick={() => setMobileOpen(false)}>
                                Sign In
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
