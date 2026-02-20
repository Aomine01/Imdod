import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, MessageSquare } from 'lucide-react';
import Navigation from '../components/Navigation';

export default function ContactPage() {
    const [isVisible, setIsVisible] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    useState(() => {
        setTimeout(() => setIsVisible(true), 50);
    });

    const handleChange = (field) => (e) => {
        setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    const contactInfo = [
        {
            icon: Mail,
            title: 'Email',
            value: 'hello@imdod.uz',
            href: 'mailto:hello@imdod.uz',
            description: 'We reply within 24 hours',
        },
        {
            icon: Phone,
            title: 'Phone',
            value: '+998 71 234 56 78',
            href: 'tel:+998712345678',
            description: 'Mon–Fri, 9:00–18:00',
        },
        {
            icon: MapPin,
            title: 'Office',
            value: 'Tashkent, Uzbekistan',
            href: null,
            description: 'Islam Karimov street, 15',
        },
    ];

    return (
        <div className="min-h-screen bg-[#0B0F17]">
            <Navigation />

            {/* Hero */}
            <section className="relative pt-32 pb-16 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-1/3 -right-32 w-96 h-96 bg-[#C6A75E]/5 rounded-full blur-[120px]" />
                    <div className="absolute bottom-1/3 -left-32 w-96 h-96 bg-[#C6A75E]/3 rounded-full blur-[120px]" />
                </div>
                <div className="relative z-10 px-8 lg:px-20">
                    <div className="max-w-3xl mx-auto text-center">
                        <p
                            className={`text-xs font-medium uppercase tracking-[0.15em] text-[#C6A75E] mb-6 transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                        >
                            Contact
                        </p>
                        <h1
                            className={`title text-5xl md:text-6xl text-white mb-6 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                        >
                            Get in touch
                        </h1>
                        <p
                            className={`text-lg text-white/50 max-w-xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                        >
                            Have a question or want to learn more? We'd love to hear from you.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Cards */}
            <section className="relative py-12">
                <div className="px-8 lg:px-20">
                    <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-4">
                        {contactInfo.map((item, i) => (
                            <div
                                key={item.title}
                                className={`card p-6 text-center group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                                style={{ transitionDelay: `${300 + i * 100}ms` }}
                            >
                                <div className="w-12 h-12 rounded-full bg-[#C6A75E]/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#C6A75E]/20 transition-colors">
                                    <item.icon className="w-5 h-5 text-[#C6A75E]" />
                                </div>
                                <h3 className="text-white font-medium mb-1">{item.title}</h3>
                                {item.href ? (
                                    <a href={item.href} className="text-[#C6A75E] text-sm hover:text-[#D4B876] transition-colors">
                                        {item.value}
                                    </a>
                                ) : (
                                    <p className="text-[#C6A75E] text-sm">{item.value}</p>
                                )}
                                <p className="text-white/30 text-xs mt-1">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section className="relative py-24">
                <div className="px-8 lg:px-20">
                    <div className="max-w-2xl mx-auto">
                        <div className="glass p-8 md:p-10">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-10 h-10 rounded-full bg-[#C6A75E]/10 flex items-center justify-center">
                                    <MessageSquare className="w-5 h-5 text-[#C6A75E]" />
                                </div>
                                <div>
                                    <h2 className="text-white font-semibold text-lg">Send us a message</h2>
                                    <p className="text-white/40 text-sm">We'll get back to you shortly</p>
                                </div>
                            </div>

                            {submitted ? (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
                                        <Send className="w-6 h-6 text-emerald-400" />
                                    </div>
                                    <h3 className="text-white font-semibold text-lg mb-2">Message sent!</h3>
                                    <p className="text-white/40 text-sm">We'll respond within 24 hours.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-xs font-medium uppercase tracking-wider text-white/40 mb-2">
                                                Your Name
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.name}
                                                onChange={handleChange('name')}
                                                placeholder="John Doe"
                                                className="w-full px-4 py-3.5 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#C6A75E]/50 focus:bg-white/[0.05] transition-all duration-300"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium uppercase tracking-wider text-white/40 mb-2">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                value={formData.email}
                                                onChange={handleChange('email')}
                                                placeholder="you@company.com"
                                                className="w-full px-4 py-3.5 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#C6A75E]/50 focus:bg-white/[0.05] transition-all duration-300"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium uppercase tracking-wider text-white/40 mb-2">
                                            Subject
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.subject}
                                            onChange={handleChange('subject')}
                                            placeholder="How can we help?"
                                            className="w-full px-4 py-3.5 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#C6A75E]/50 focus:bg-white/[0.05] transition-all duration-300"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium uppercase tracking-wider text-white/40 mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            value={formData.message}
                                            onChange={handleChange('message')}
                                            placeholder="Tell us more about your inquiry..."
                                            rows={5}
                                            className="w-full px-4 py-3.5 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#C6A75E]/50 focus:bg-white/[0.05] transition-all duration-300 resize-none"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full btn-primary justify-center !py-3.5 !text-sm group"
                                    >
                                        Send Message
                                        <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Response time */}
                        <div className="flex items-center justify-center gap-2 mt-6 text-white/30 text-xs">
                            <Clock className="w-3 h-3" />
                            <span>Average response time: under 24 hours</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
