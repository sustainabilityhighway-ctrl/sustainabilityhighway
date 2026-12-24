import React from 'react';
import { BookOpen, Leaf, Zap, Droplets, CheckCircle, Shield, TrendingUp, Users, Globe, MessageSquare, Compass, Hammer, Award, Star, Heart, Map, Activity, Building, PieChart, ArrowRight, Layout } from 'lucide-react';
import Link from 'next/link';
import FAQ from './FAQ';

interface HomeBodyProps {
    initialBlogs?: any[];
}

const HomeBody: React.FC<HomeBodyProps> = ({ initialBlogs = [] }) => {
    // Determine which blogs to show
    const displayBlogs = initialBlogs.length > 0 ? initialBlogs : [
        {
            slug: 'leed-certification-saudi-arabia-complete-guide',
            image_url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&auto=format&fit=crop&q=60',
            topic_tags: 'Thought Leadership',
            title: 'Navigating the Future of Green Building in Saudi Arabia',
            excerpt: 'As Vision 2030 accelerates, the demand for sustainable infrastructure is skyrocketing. Learn how new regulations are shaping the market.'
        },
        {
            slug: 'mostadam-rating-system-guide',
            image_url: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=600&auto=format&fit=crop&q=60',
            topic_tags: 'Technical Guide',
            title: 'Mostadam vs. LEED: Which Rating System is Right for You?',
            excerpt: 'A comprehensive comparison of credit categories, costs, and local applicability to help you make an informed decision.'
        },
        {
            slug: 'wind-load-analysis',
            image_url: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?w=600&auto=format&fit=crop&q=60',
            topic_tags: 'Structural Engineering',
            title: 'Wind Load Analysis',
            excerpt: 'How engineers assess wind forces on buildings, bridges and energy infrastructure.'
        }
    ];

    return (
        <div className="bg-[#041612] text-white">

            {/* SECTION 1: LEED KSA Info (Information Scraped/Adapted) */}
            <section className="py-14 md:py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

                    {/* Text Content */}
                    <div className="order-2 lg:order-1 space-y-8 animate-in slide-in-from-left duration-1000">
                        <div className="flex items-center gap-4">
                            <span className="h-1 w-20 bg-[#C5A059]"></span>
                            <h2 className="text-[#C5A059] font-bold uppercase tracking-widest text-sm">Our Mission</h2>
                        </div>
                        <h3 className="text-4xl md:text-5xl font-bold leading-tight font-heading">
                            Making Green Building <br />
                            <span className="text-white/50">Standards Clearer</span>
                        </h3>
                        <p className="text-white/70 text-lg leading-relaxed">
                            Sustainability Highway is an information website. We explain how green building rating systems work, what they require and how they apply in Saudi Arabia.
                        </p>
                        <p className="text-white/70 text-lg leading-relaxed">
                            We do not sell consultancy or certification services. Our articles list their sources so that you can check the details for yourself.
                        </p>

                        <div className="grid grid-cols-2 gap-6 pt-4">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="text-[#4CAF50] w-6 h-6" />
                                <span className="font-semibold">LEED Certification</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="text-[#4CAF50] w-6 h-6" />
                                <span className="font-semibold">Mostadam Rating</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="text-[#4CAF50] w-6 h-6" />
                                <span className="font-semibold">Envision Framework</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="text-[#4CAF50] w-6 h-6" />
                                <span className="font-semibold">WELL Standard</span>
                            </div>
                        </div>
                    </div>

                    {/* Image Content */}
                    <div className="order-1 lg:order-2 relative group">
                        <div className="absolute inset-0 bg-[#C5A059] rounded-2xl transform translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500 -z-10 opacity-20"></div>
                        <img
                            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=60"
                            alt="Office interior (stock photo)"
                            className="rounded-2xl shadow-2xl w-full h-60 md:h-[500px] object-cover filter brightness-90 group-hover:brightness-100 transition-all duration-500"
                        />
                    </div>
                </div>
            </section>

            {/* SECTION 2: Green Construction & Vision 2030 (Based on Search) */}
            <section className="py-14 md:py-24 bg-[#08201A] relative">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-8 md:mb-16">
                        <h2 className="text-[#4CAF50] font-bold uppercase tracking-widest text-sm mb-4">Vision 2030</h2>
                        <h3 className="text-4xl md:text-5xl font-bold mb-6 font-heading">The Future of Green Construction</h3>
                        <p className="text-white/60 text-lg">
                            Saudi Arabia's Vision 2030 includes environmental goals that affect how buildings and infrastructure are planned, designed and operated.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                        {/* Card 1: Renewable Energy */}
                        <div className="icon-card bg-[#041612] p-8 rounded-xl border border-white/5 hover:border-[#4CAF50]/50 transition-colors group">
                            <div className="bg-[#4CAF50]/10 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#4CAF50]/20 transition-colors">
                                <Zap className="text-[#4CAF50] w-8 h-8" />
                            </div>
                            <h4 className="text-xl font-bold mb-4 font-heading">Renewable Energy</h4>
                            <p className="text-white/60 leading-relaxed">
                                The Saudi Green Initiative sets a target of 50% renewable power by 2030. Buildings can contribute through lower demand and on-site solar.
                            </p>
                        </div>

                        {/* Card 2: Water Conservation */}
                        <div className="icon-card bg-[#041612] p-8 rounded-xl border border-white/5 hover:border-[#4CAF50]/50 transition-colors group">
                            <div className="bg-[#4CAF50]/10 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#4CAF50]/20 transition-colors">
                                <Droplets className="text-[#4CAF50] w-8 h-8" />
                            </div>
                            <h4 className="text-xl font-bold mb-4 font-heading">Water Stewardship</h4>
                            <p className="text-white/60 leading-relaxed">
                                Efficient fixtures, water reuse and low-water irrigation help address water scarcity. Indoor and outdoor water performance are both mandatory credits in Mostadam.
                            </p>
                        </div>

                        {/* Card 3: Sustainable Materials */}
                        <div className="icon-card bg-[#041612] p-8 rounded-xl border border-white/5 hover:border-[#4CAF50]/50 transition-colors group">
                            <div className="bg-[#4CAF50]/10 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#4CAF50]/20 transition-colors">
                                <Leaf className="text-[#4CAF50] w-8 h-8" />
                            </div>
                            <h4 className="text-xl font-bold mb-4 font-heading">Eco-Friendly Materials</h4>
                            <p className="text-white/60 leading-relaxed">
                                Recycled content, low-emission products and construction waste sorting can reduce landfill and improve indoor air quality.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION: The Benefits (Why) */}
            <section className="py-14 md:py-24 bg-[#061A16] relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-8 md:mb-16">
                        <span className="text-[#C5A059] font-bold uppercase tracking-widest text-sm">Why It Matters</span>
                        <h2 className="text-3xl md:text-5xl font-bold mt-4 text-white font-heading">
                            Benefits Beyond <span className="gold-text">Compliance</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                        {/* Benefit 1 */}
                        <div className="icon-card bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-[#C5A059]/50 transition-all duration-300 group">
                            <div className="bg-[#C5A059]/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#C5A059]/20 transition-colors">
                                <TrendingUp className="text-[#C5A059] w-7 h-7" />
                            </div>
                            <h4 className="text-xl font-bold mb-3 font-heading">Lower Running Costs</h4>
                            <p className="text-white/60 leading-relaxed">
                                Efficient buildings use less energy and water. How much they save depends on the design, local tariffs and how the building is operated.
                            </p>
                        </div>

                        {/* Benefit 2 */}
                        <div className="icon-card bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-[#C5A059]/50 transition-all duration-300 group">
                            <div className="bg-[#C5A059]/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#C5A059]/20 transition-colors">
                                <Users className="text-[#C5A059] w-7 h-7" />
                            </div>
                            <h4 className="text-xl font-bold mb-3 font-heading">Health & Comfort</h4>
                            <p className="text-white/60 leading-relaxed">
                                Rating systems reward good ventilation, daylight and thermal comfort, which support the health and comfort of occupants.
                            </p>
                        </div>

                        {/* Benefit 3 */}
                        <div className="icon-card bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-[#C5A059]/50 transition-all duration-300 group">
                            <div className="bg-[#C5A059]/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#C5A059]/20 transition-colors">
                                <Globe className="text-[#C5A059] w-7 h-7" />
                            </div>
                            <h4 className="text-xl font-bold mb-3 font-heading">Lower Impact</h4>
                            <p className="text-white/60 leading-relaxed">
                                Lower energy demand and careful material choices can reduce a building's carbon emissions over its life.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION: Expertise / Services */}
            <section className="py-14 md:py-24 bg-[#08201A] relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-8 md:mb-16">
                        <span className="text-[#4CAF50] font-bold uppercase tracking-widest text-sm">Topics</span>
                        <h2 className="text-3xl md:text-5xl font-bold mt-4 text-white font-heading">
                            What We <span className="text-[#4CAF50]">Cover</span>
                        </h2>
                        <p className="text-white/60 mt-4 max-w-2xl mx-auto text-lg">
                            Guides to the main rating systems and technical topics behind sustainable buildings and infrastructure.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                        {/* Service 1 */}
                        <div className="icon-card bg-[#041612] p-8 rounded-xl border border-white/5 hover:border-[#4CAF50]/50 transition-all duration-300 group hover:-translate-y-2">
                            <div className="bg-[#4CAF50]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#4CAF50]/20 transition-colors">
                                <Award className="text-[#4CAF50] w-6 h-6" />
                            </div>
                            <h4 className="text-xl font-bold mb-3 font-heading text-white">LEED Certification</h4>
                            <p className="text-white/60 text-sm leading-relaxed">
                                How LEED points, prerequisites, documentation and reviews work, with a focus on projects in Saudi Arabia.
                            </p>
                        </div>

                        {/* Service 2 */}
                        <div className="icon-card bg-[#041612] p-8 rounded-xl border border-white/5 hover:border-[#C5A059]/50 transition-all duration-300 group hover:-translate-y-2">
                            <div className="bg-[#C5A059]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#C5A059]/20 transition-colors">
                                <Star className="text-[#C5A059] w-6 h-6" />
                            </div>
                            <h4 className="text-xl font-bold mb-3 font-heading text-white">Mostadam Rating</h4>
                            <p className="text-white/60 text-sm leading-relaxed">
                                How Saudi Arabia's own rating system works, including its categories, Keystone credits and rating levels.
                            </p>
                        </div>

                        {/* Service 3 */}
                        <div className="icon-card bg-[#041612] p-8 rounded-xl border border-white/5 hover:border-[#4CAF50]/50 transition-all duration-300 group hover:-translate-y-2">
                            <div className="bg-[#4CAF50]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#4CAF50]/20 transition-colors">
                                <Heart className="text-[#4CAF50] w-6 h-6" />
                            </div>
                            <h4 className="text-xl font-bold mb-3 font-heading text-white">WELL Building</h4>
                            <p className="text-white/60 text-sm leading-relaxed">
                                The ten concepts of the WELL Building Standard, which focuses on the health of building occupants.
                            </p>
                        </div>

                        {/* Service 4 */}
                        <div className="icon-card bg-[#041612] p-8 rounded-xl border border-white/5 hover:border-[#4CAF50]/50 transition-all duration-300 group hover:-translate-y-2">
                            <div className="bg-[#4CAF50]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#4CAF50]/20 transition-colors">
                                <Map className="text-[#4CAF50] w-6 h-6" />
                            </div>
                            <h4 className="text-xl font-bold mb-3 font-heading text-white">Envision Framework</h4>
                            <p className="text-white/60 text-sm leading-relaxed">
                                A rating framework for infrastructure such as roads, airports, pipelines and public spaces.
                            </p>
                        </div>

                        {/* Service 5 */}
                        <div className="icon-card bg-[#041612] p-8 rounded-xl border border-white/5 hover:border-[#C5A059]/50 transition-all duration-300 group hover:-translate-y-2">
                            <div className="bg-[#C5A059]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#C5A059]/20 transition-colors">
                                <Zap className="text-[#C5A059] w-6 h-6" />
                            </div>
                            <h4 className="text-xl font-bold mb-3 font-heading text-white">Energy Modeling</h4>
                            <p className="text-white/60 text-sm leading-relaxed">
                                How simulation is used to estimate a building's energy use and compare design options.
                            </p>
                        </div>

                        {/* Service 6 */}
                        <div className="icon-card bg-[#041612] p-8 rounded-xl border border-white/5 hover:border-[#4CAF50]/50 transition-all duration-300 group hover:-translate-y-2">
                            <div className="bg-[#4CAF50]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#4CAF50]/20 transition-colors">
                                <CheckCircle className="text-[#4CAF50] w-6 h-6" />
                            </div>
                            <h4 className="text-xl font-bold mb-3 font-heading text-white">Commissioning (Cx)</h4>
                            <p className="text-white/60 text-sm leading-relaxed">
                                How building systems are checked against the owner's project requirements.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 3: Visual Feature (Green Construction) */}
            <section className="py-14 md:py-24">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                    {/* Image Content */}
                    <div className="relative group">
                        <div className="absolute inset-0 bg-[#4CAF50] rounded-2xl transform -translate-x-4 translate-y-4 group-hover:-translate-x-2 group-hover:translate-y-2 transition-transform duration-500 -z-10 opacity-20"></div>
                        <img
                            src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&auto=format&fit=crop&q=60"
                            alt="Modern building facade (stock photo)"
                            className="rounded-2xl shadow-2xl w-full h-60 md:h-[500px] object-cover filter brightness-90 group-hover:brightness-100 transition-all duration-500"
                        />
                    </div>

                    {/* Text Content */}
                    <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <span className="h-1 w-20 bg-[#4CAF50]"></span>
                            <h2 className="text-[#4CAF50] font-bold uppercase tracking-widest text-sm">Implementation</h2>
                        </div>
                        <h3 className="text-4xl md:text-5xl font-bold leading-tight font-heading">
                            Green Building <br />
                            <span className="text-white/50">In Action</span>
                        </h3>
                        <p className="text-white/70 text-lg leading-relaxed">
                            Saudi Arabia has several well-known LEED-certified places, including KAUST, KAPSARC and the King Abdullah Financial District. Our LEED guide explains how the rating works and what those certifications cover.
                        </p>
                        <div className="p-6 bg-[#C5A059]/10 border-l-4 border-[#C5A059] rounded-r-lg">
                            <p className="text-[#C5A059] text-lg">
                                Saudi Arabia has announced an aim to reach net-zero emissions by 2060.
                            </p>
                        </div>
                        <Link href="/leed-guide" className="inline-flex items-center gap-2 text-[#4CAF50] font-bold uppercase tracking-widest hover:text-white transition-colors mt-4 py-2">
                            Read Guidelines <BookOpen className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* SECTION: Stats / Impact */}
            <section className="py-14 md:py-20 bg-[#061A16] border-y border-white/5 relative">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="text-center mb-12">
                        <span className="text-[#4CAF50] font-bold uppercase tracking-widest text-sm">Saudi Green Initiative</span>
                        <h2 className="text-3xl md:text-5xl font-bold mt-4 text-white font-heading">
                            National <span className="gold-text">Targets</span>
                        </h2>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
                        <div className="space-y-2 group">
                            <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform">
                                <Globe className="w-10 h-10 text-[#4CAF50]" />
                            </div>
                            <h3 className="text-4xl lg:text-5xl font-bold text-white">50%</h3>
                            <p className="text-white/50 uppercase tracking-widest text-xs font-bold">Renewable power by 2030</p>
                        </div>
                        <div className="space-y-2 group">
                            <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform">
                                <Leaf className="w-10 h-10 text-[#4CAF50]" />
                            </div>
                            <h3 className="text-4xl lg:text-5xl font-bold text-white">10 Bn</h3>
                            <p className="text-white/50 uppercase tracking-widest text-xs font-bold">Trees, long-term goal</p>
                        </div>
                        <div className="space-y-2 group">
                            <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform">
                                <Zap className="w-10 h-10 text-[#C5A059]" />
                            </div>
                            <h3 className="text-4xl lg:text-5xl font-bold text-white">278</h3>
                            <p className="text-white/50 uppercase tracking-widest text-xs font-bold">Mtpa emissions cut by 2030</p>
                        </div>
                        <div className="space-y-2 group">
                            <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform">
                                <Shield className="w-10 h-10 text-[#C5A059]" />
                            </div>
                            <h3 className="text-4xl lg:text-5xl font-bold text-white">30%</h3>
                            <p className="text-white/50 uppercase tracking-widest text-xs font-bold">Land and sea protected</p>
                        </div>
                    </div>
                    <p className="text-center text-white/60 text-sm mt-10">These are targets, not results. Source: <a href="https://www.sgi.gov.sa/about-sgi/" target="_blank" rel="noopener noreferrer" className="underline text-[#4CAF50]">Saudi Green Initiative</a></p>
                </div>
            </section>

            {/* SECTION: Our Process (How) */}
            <section className="py-14 md:py-24 bg-[#041612] border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row gap-4 md:items-end justify-between mb-8 md:mb-16">
                        <div>
                            <span className="text-[#4CAF50] font-bold uppercase tracking-widest text-sm">How It Works</span>
                            <h2 className="text-3xl md:text-5xl font-bold mt-4 font-heading">
                                The Path to <span className="text-[#4CAF50]">Certification</span>
                            </h2>
                        </div>
                        <p className="text-white/60 max-w-md pb-2">
                            The typical stages a project team goes through when it pursues a green building certification.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {/* Step 1 */}
                        <div className="relative group">
                            <div className="absolute top-8 left-8 right-0 h-0.5 bg-white/10 hidden md:block"></div>
                            <div className="relative z-10 bg-[#041612] pr-4 inline-block">
                                <div className="w-16 h-16 rounded-full bg-[#4CAF50]/10 border border-[#4CAF50]/20 flex items-center justify-center mb-6 group-hover:bg-[#4CAF50]/20 transition-all shadow-[0_0_15px_rgba(76,175,80,0.1)]">
                                    <MessageSquare className="text-[#4CAF50] w-7 h-7" />
                                </div>
                            </div>
                            <span className="block text-5xl font-bold text-white/5 absolute top-0 right-4 select-none">01</span>
                            <h4 className="text-xl font-bold mb-2 font-heading">Choose a System</h4>
                            <p className="text-white/60 text-sm leading-relaxed">
                                The team reviews the brief and compares rating systems such as LEED, Mostadam and WELL.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="relative group">
                            <div className="absolute top-8 left-8 right-0 h-0.5 bg-white/10 hidden md:block"></div>
                            <div className="relative z-10 bg-[#041612] pr-4 inline-block">
                                <div className="w-16 h-16 rounded-full bg-[#4CAF50]/10 border border-[#4CAF50]/20 flex items-center justify-center mb-6 group-hover:bg-[#4CAF50]/20 transition-all shadow-[0_0_15px_rgba(76,175,80,0.1)]">
                                    <Compass className="text-[#4CAF50] w-7 h-7" />
                                </div>
                            </div>
                            <span className="block text-5xl font-bold text-white/5 absolute top-0 right-4 select-none">02</span>
                            <h4 className="text-xl font-bold mb-2 font-heading">Strategy</h4>
                            <p className="text-white/60 text-sm leading-relaxed">
                                The team registers the project, sets a target rating and decides which credits to pursue.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="relative group">
                            <div className="absolute top-8 left-8 right-0 h-0.5 bg-white/10 hidden md:block"></div>
                            <div className="relative z-10 bg-[#041612] pr-4 inline-block">
                                <div className="w-16 h-16 rounded-full bg-[#4CAF50]/10 border border-[#4CAF50]/20 flex items-center justify-center mb-6 group-hover:bg-[#4CAF50]/20 transition-all shadow-[0_0_15px_rgba(76,175,80,0.1)]">
                                    <Hammer className="text-[#4CAF50] w-7 h-7" />
                                </div>
                            </div>
                            <span className="block text-5xl font-bold text-white/5 absolute top-0 right-4 select-none">03</span>
                            <h4 className="text-xl font-bold mb-2 font-heading">Implementation</h4>
                            <p className="text-white/60 text-sm leading-relaxed">
                                Designers and contractors build the requirements into the project and collect evidence as they go.
                            </p>
                        </div>

                        {/* Step 4 */}
                        <div className="relative group">
                            <div className="relative z-10 bg-[#041612] pr-4 inline-block">
                                <div className="w-16 h-16 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/20 flex items-center justify-center mb-6 group-hover:bg-[#C5A059]/20 transition-all shadow-[0_0_15px_rgba(197,160,89,0.1)]">
                                    <Award className="text-[#C5A059] w-7 h-7" />
                                </div>
                            </div>
                            <span className="block text-5xl font-bold text-white/5 absolute top-0 right-4 select-none">04</span>
                            <h4 className="text-xl font-bold mb-2 font-heading">Certification</h4>
                            <p className="text-white/60 text-sm leading-relaxed">
                                The certifying body reviews the evidence, asks for clarifications and decides the final rating.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION: Insights / News */}
            <section className="py-14 md:py-24 bg-[#05100E] relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <span className="text-[#C5A059] font-bold uppercase tracking-widest text-sm">Latest Updates</span>
                            <h2 className="text-3xl md:text-5xl font-bold mt-4 text-white font-heading">
                                Sustainability <span className="gold-text">Insights</span>
                            </h2>
                        </div>
                        <Link href="/insights" className="hidden md:flex items-center gap-2 text-white/70 hover:text-[#C5A059] transition-colors">
                            View All <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                        {displayBlogs.map((blog, index) => (
                            <Link key={blog.slug || index} href={`/blogs/${blog.slug}`} className="group cursor-pointer">
                                <div className="h-48 overflow-hidden rounded-xl mb-4 md:mb-6 relative">
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10"></div>
                                    <img src={blog.image_url || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&auto=format&fit=crop&q=60'} alt={blog.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                                </div>
                                <span className="text-[#4CAF50] text-xs font-bold uppercase tracking-widest">{(Array.isArray(blog.topic_tags) ? blog.topic_tags[0] : blog.topic_tags) || 'Latest Insight'}</span>
                                <h4 className="text-xl font-bold mt-2 mb-3 group-hover:text-[#C5A059] transition-colors line-clamp-3 md:line-clamp-2">{blog.title}</h4>
                                <p className="text-white/60 text-sm line-clamp-3">
                                    {blog.excerpt || blog.meta_description}
                                </p>
                                <div className="inline-flex items-center gap-2 text-[#4CAF50] text-sm font-bold mt-4 hover:underline">Read Article</div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <FAQ />

            {/* SECTION: Video Feature (SGI) */}
            <section className="py-14 md:py-24 bg-[#030e0b] relative overflow-hidden border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6 text-center mb-12 relative z-10">
                    <span className="text-[#C5A059] font-bold uppercase tracking-widest text-sm">Vision 2030</span>
                    <h2 className="text-3xl md:text-5xl font-bold mt-4 text-white font-heading">
                        The Saudi <span className="text-[#4CAF50]">Green Initiative</span>
                    </h2>
                    <p className="text-white/60 mt-4 max-w-2xl mx-auto text-lg">
                        The Saudi Green Initiative brings together national programmes on emissions, tree planting and protected areas.
                        <br /><br />
                        Through the <span className="text-[#4CAF50] font-bold">Circular Carbon Economy (CCE)</span> approach, Saudi Arabia plans to reduce, reuse, recycle and remove carbon emissions.
                    </p>
                </div>

                <div className="max-w-5xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Image 1: Renewable Energy */}
                        <div className="relative h-40 md:h-64 rounded-2xl overflow-hidden group">
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10"></div>
                            <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&auto=format&fit=crop&q=60" alt="Solar Energy" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute bottom-4 left-4 z-20">
                                <span className="text-[#C5A059] text-xs font-bold uppercase tracking-widest bg-black/80 px-2 py-1 rounded">Energy</span>
                            </div>
                        </div>

                        {/* Image 2: Greening the Desert */}
                        <div className="relative h-40 md:h-64 rounded-2xl overflow-hidden group">
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10"></div>
                            <img src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=600&auto=format&fit=crop&q=60" alt="Nature" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute bottom-4 left-4 z-20">
                                <span className="text-[#4CAF50] text-xs font-bold uppercase tracking-widest bg-black/80 px-2 py-1 rounded">Nature</span>
                            </div>
                        </div>

                        {/* Image 3: Future Cities */}
                        <div className="relative h-40 md:h-64 rounded-2xl overflow-hidden group">
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10"></div>
                            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=60" alt="Green City" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute bottom-4 left-4 z-20">
                                <span className="text-[#C5A059] text-xs font-bold uppercase tracking-widest bg-black/80 px-2 py-1 rounded">Future</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default HomeBody;
