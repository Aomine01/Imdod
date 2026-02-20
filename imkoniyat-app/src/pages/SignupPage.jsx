import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function SignupPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    useState(() => {
        setTimeout(() => setIsVisible(true), 50);
    });

    const handleChange = (field) => (e) => {
        setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

    return (
        <div className="min-h-screen bg-[#0B0F17] flex items-center justify-center relative overflow-hidden px-4 py-12">
            {/* Background effects */}
            <div className="absolute inset-0">
                <div className="absolute top-1/3 -right-32 w-96 h-96 bg-[#C6A75E]/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/3 -left-32 w-96 h-96 bg-[#C6A75E]/3 rounded-full blur-[120px]" />
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />
            </div>

            <div
                className={`relative z-10 w-full max-w-md transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
            >
                {/* Logo */}
                <div className="text-center mb-10">
                    <Link to="/" className="inline-flex items-center gap-3 group mb-6">
                        <div className="w-10 h-10 rounded-lg bg-[#C6A75E] flex items-center justify-center text-[#0B0F17] font-bold text-base transition-transform group-hover:scale-105">
                            I
                        </div>
                        <span className="text-white font-semibold text-xl tracking-tight" style={{ fontFamily: 'var(--font-serif)' }}>
                            Imdod
                        </span>
                    </Link>
                    <h1 className="text-3xl font-semibold text-white mb-2" style={{ fontFamily: 'var(--font-serif)' }}>
                        Create your account
                    </h1>
                    <p className="text-white/40 text-sm">
                        Join Imdod and start investing today
                    </p>
                </div>

                {/* Glass Card */}
                <div className="glass p-8">
                    <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
                        {/* Full Name */}
                        <div>
                            <label className="block text-xs font-medium uppercase tracking-wider text-white/40 mb-2">
                                Full Name
                            </label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={handleChange('name')}
                                    placeholder="John Doe"
                                    className="w-full pl-11 pr-4 py-3.5 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#C6A75E]/50 focus:bg-white/[0.05] transition-all duration-300"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-xs font-medium uppercase tracking-wider text-white/40 mb-2">
                                Email Address
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange('email')}
                                    placeholder="you@company.com"
                                    className="w-full pl-11 pr-4 py-3.5 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#C6A75E]/50 focus:bg-white/[0.05] transition-all duration-300"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-xs font-medium uppercase tracking-wider text-white/40 mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={formData.password}
                                    onChange={handleChange('password')}
                                    placeholder="••••••••"
                                    className="w-full pl-11 pr-12 py-3.5 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#C6A75E]/50 focus:bg-white/[0.05] transition-all duration-300"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-xs font-medium uppercase tracking-wider text-white/40 mb-2">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={formData.confirmPassword}
                                    onChange={handleChange('confirmPassword')}
                                    placeholder="••••••••"
                                    className="w-full pl-11 pr-4 py-3.5 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#C6A75E]/50 focus:bg-white/[0.05] transition-all duration-300"
                                />
                            </div>
                        </div>

                        {/* Terms */}
                        <div className="flex items-start gap-3 pt-1">
                            <input
                                type="checkbox"
                                id="terms"
                                className="mt-1 w-4 h-4 rounded border-white/20 bg-white/5 accent-[#C6A75E]"
                            />
                            <label htmlFor="terms" className="text-xs text-white/40 leading-relaxed">
                                I agree to the{' '}
                                <a href="#" className="text-[#C6A75E]/70 hover:text-[#C6A75E] transition-colors">
                                    Terms of Service
                                </a>{' '}
                                and{' '}
                                <a href="#" className="text-[#C6A75E]/70 hover:text-[#C6A75E] transition-colors">
                                    Privacy Policy
                                </a>
                            </label>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full btn-primary justify-center !py-3.5 !text-sm mt-2 group"
                        >
                            Create Account
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-4 my-6">
                        <div className="flex-1 h-px bg-white/[0.06]" />
                        <span className="text-xs text-white/20 uppercase tracking-wider">or</span>
                        <div className="flex-1 h-px bg-white/[0.06]" />
                    </div>

                    {/* Social Signup */}
                    <button className="w-full flex items-center justify-center gap-3 py-3.5 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white/60 text-sm hover:bg-white/[0.06] hover:border-white/[0.12] hover:text-white transition-all duration-300">
                        <svg className="w-4 h-4" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                            <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        Continue with Google
                    </button>
                </div>

                {/* Sign In Link */}
                <p className="text-center mt-8 text-sm text-white/30">
                    Already have an account?{' '}
                    <Link to="/login" className="text-[#C6A75E] hover:text-[#D4B876] transition-colors font-medium">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}
