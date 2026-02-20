import { useState } from 'react';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';
import Navigation from '../components/Navigation';
import { Link } from 'react-router-dom';

const faqCategories = [
    {
        name: 'General',
        faqs: [
            {
                question: 'What is Imdod?',
                answer: 'Imdod is Uzbekistan\'s premier investment platform, connecting innovative startups with accredited investors. We provide AI-powered startup scoring, secure escrow mechanisms, and a curated marketplace for a transparent and efficient investment experience.',
            },
            {
                question: 'Who can use Imdod?',
                answer: 'Imdod is designed for both founders seeking investment and investors looking for vetted startup opportunities. Founders can apply to list their startups, while investors can browse, evaluate, and invest in curated deals.',
            },
            {
                question: 'Is Imdod regulated?',
                answer: 'Yes, Imdod operates in compliance with Uzbekistan\'s financial regulations and securities laws. All transactions are conducted through secure, regulated channels with full transparency.',
            },
        ],
    },
    {
        name: 'For Investors',
        faqs: [
            {
                question: 'How do I start investing?',
                answer: 'Create an account, complete the investor verification process, and browse our marketplace. You can filter startups by category, funding stage, and Investability Score to find opportunities that match your criteria.',
            },
            {
                question: 'What is the minimum investment?',
                answer: 'The minimum investment varies by deal, typically starting from $500 for early-stage startups. Each deal page shows the minimum ticket size and available allocation.',
            },
            {
                question: 'How does the Investability Score work?',
                answer: 'Our proprietary scoring system evaluates startups across five dimensions: Team (30%), Market (25%), Technology (15%), Traction (15%), and Governance (15%). Scores range from 0 to 1000, with AI analysis combined with expert evaluation.',
            },
            {
                question: 'How is my investment protected?',
                answer: 'All investments are held in secure escrow until predefined milestones are met. Funds are released progressively as startups achieve agreed-upon targets, minimizing risk for investors.',
            },
        ],
    },
    {
        name: 'For Founders',
        faqs: [
            {
                question: 'How do I apply to raise on Imdod?',
                answer: 'Click "Apply as Founder" and submit your startup profile, including your pitch deck, financials, and team information. Our team reviews every application within 5 business days.',
            },
            {
                question: 'What does the scoring process involve?',
                answer: 'After your application is approved, our AI system analyzes your startup across five key dimensions. This is supplemented by expert reviewers who validate the AI assessment. You\'ll receive a detailed Investability Report.',
            },
            {
                question: 'What are the fees?',
                answer: 'Imdod charges a success fee only — a small percentage is taken from the funds raised upon successful completion of a funding round. There are no upfront listing fees or monthly charges.',
            },
        ],
    },
    {
        name: 'Security',
        faqs: [
            {
                question: 'How is my data protected?',
                answer: 'We use bank-grade encryption (AES-256) for all data at rest and in transit. Our platform undergoes regular security audits, and we comply with international data protection standards.',
            },
            {
                question: 'What is E-IMZO signing?',
                answer: 'E-IMZO is Uzbekistan\'s electronic digital signature system. We integrate with E-IMZO for legally binding document signing, ensuring all investment agreements are authentic and enforceable.',
            },
        ],
    },
];

export default function FAQPage() {
    const [isVisible, setIsVisible] = useState(false);
    const [openItems, setOpenItems] = useState({});
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('General');

    useState(() => {
        setTimeout(() => setIsVisible(true), 50);
    });

    const toggleItem = (categoryIndex, faqIndex) => {
        const key = `${categoryIndex}-${faqIndex}`;
        setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const currentCategory = faqCategories.find((c) => c.name === activeCategory);

    const filteredFaqs = searchQuery.trim()
        ? faqCategories.flatMap((cat, catIdx) =>
            cat.faqs
                .map((faq, faqIdx) => ({ ...faq, catIdx, faqIdx, category: cat.name }))
                .filter(
                    (faq) =>
                        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
                )
        )
        : null;

    return (
        <div className="min-h-screen bg-[#0B0F17]">
            <Navigation />

            {/* Hero */}
            <section className="relative pt-32 pb-16 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#C6A75E]/5 rounded-full blur-[120px]" />
                </div>
                <div className="relative z-10 px-8 lg:px-20">
                    <div className="max-w-3xl mx-auto text-center">
                        <p
                            className={`text-xs font-medium uppercase tracking-[0.15em] text-[#C6A75E] mb-6 transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                        >
                            FAQ
                        </p>
                        <h1
                            className={`title text-5xl md:text-6xl text-white mb-6 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                        >
                            Frequently asked questions
                        </h1>
                        <p
                            className={`text-lg text-white/50 max-w-xl mx-auto mb-10 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                        >
                            Everything you need to know about Imdod
                        </p>

                        {/* Search */}
                        <div
                            className={`max-w-md mx-auto relative transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                        >
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search questions..."
                                className="w-full pl-11 pr-4 py-3.5 bg-white/[0.03] border border-white/[0.08] rounded-full text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#C6A75E]/50 focus:bg-white/[0.05] transition-all duration-300"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Content */}
            <section className="relative py-12 pb-32">
                <div className="px-8 lg:px-20">
                    <div className="max-w-3xl mx-auto">
                        {/* Category Tabs */}
                        {!searchQuery && (
                            <div className="flex flex-wrap gap-2 mb-10 justify-center">
                                {faqCategories.map((cat) => (
                                    <button
                                        key={cat.name}
                                        onClick={() => setActiveCategory(cat.name)}
                                        className={`px-4 py-2 rounded-full text-sm transition-all ${activeCategory === cat.name
                                            ? 'bg-white/10 text-white'
                                            : 'text-white/50 hover:text-white hover:bg-white/5'
                                            }`}
                                    >
                                        {cat.name}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Search Results */}
                        {filteredFaqs ? (
                            <div className="space-y-3">
                                {filteredFaqs.length === 0 ? (
                                    <div className="text-center py-16">
                                        <HelpCircle className="w-12 h-12 text-white/10 mx-auto mb-4" />
                                        <p className="text-white/40">No results found for "{searchQuery}"</p>
                                        <p className="text-white/20 text-sm mt-2">Try a different search term or browse by category</p>
                                    </div>
                                ) : (
                                    filteredFaqs.map((faq) => {
                                        const key = `${faq.catIdx}-${faq.faqIdx}`;
                                        return (
                                            <div key={key} className="card overflow-hidden">
                                                <button
                                                    onClick={() => toggleItem(faq.catIdx, faq.faqIdx)}
                                                    className="w-full flex items-center justify-between p-5 text-left"
                                                >
                                                    <div>
                                                        <span className="text-xs text-[#C6A75E] uppercase tracking-wider">{faq.category}</span>
                                                        <p className="text-white font-medium text-sm mt-1">{faq.question}</p>
                                                    </div>
                                                    <ChevronDown
                                                        className={`w-4 h-4 text-white/30 flex-shrink-0 ml-4 transition-transform duration-300 ${openItems[key] ? 'rotate-180' : ''}`}
                                                    />
                                                </button>
                                                <div
                                                    className={`overflow-hidden transition-all duration-300 ${openItems[key] ? 'max-h-96' : 'max-h-0'
                                                        }`}
                                                >
                                                    <p className="px-5 pb-5 text-sm text-white/50 leading-relaxed">{faq.answer}</p>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        ) : (
                            /* Category FAQs */
                            <div className="space-y-3">
                                {currentCategory?.faqs.map((faq, faqIdx) => {
                                    const catIdx = faqCategories.findIndex((c) => c.name === activeCategory);
                                    const key = `${catIdx}-${faqIdx}`;
                                    return (
                                        <div
                                            key={key}
                                            className={`card overflow-hidden transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                                            style={{ transitionDelay: `${400 + faqIdx * 80}ms` }}
                                        >
                                            <button
                                                onClick={() => toggleItem(catIdx, faqIdx)}
                                                className="w-full flex items-center justify-between p-5 text-left"
                                            >
                                                <p className="text-white font-medium text-sm pr-4">{faq.question}</p>
                                                <ChevronDown
                                                    className={`w-4 h-4 text-white/30 flex-shrink-0 transition-transform duration-300 ${openItems[key] ? 'rotate-180' : ''}`}
                                                />
                                            </button>
                                            <div
                                                className={`overflow-hidden transition-all duration-300 ${openItems[key] ? 'max-h-96' : 'max-h-0'
                                                    }`}
                                            >
                                                <p className="px-5 pb-5 text-sm text-white/50 leading-relaxed">{faq.answer}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}

                        {/* Still have questions */}
                        <div className="text-center mt-16 pt-16 border-t border-white/5">
                            <HelpCircle className="w-10 h-10 text-white/10 mx-auto mb-4" />
                            <h3 className="text-white font-semibold mb-2">Still have questions?</h3>
                            <p className="text-white/40 text-sm mb-6">Can't find the answer you're looking for? Contact our team.</p>
                            <Link to="/contact" className="btn-primary">Contact Support</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
