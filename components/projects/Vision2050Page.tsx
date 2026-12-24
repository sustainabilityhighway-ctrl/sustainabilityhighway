import React from 'react';
import { Globe, TrendingUp, Zap, Radio, TreeDeciduous, Recycle } from 'lucide-react';

const Vision2050Page: React.FC = () => {
    return (
        <div className="bg-[#041612] min-h-screen text-white pt-24 md:pt-32 pb-14 md:pb-20">
            {/* Header */}
            <div className="text-center max-w-4xl mx-auto px-4 md:px-6 mb-8 md:mb-16">
                <h1 className="text-5xl md:text-6xl font-black mb-6 font-heading">
                    Vision <span className="text-emerald-400">2050</span>
                </h1>
                <p className="text-lg md:text-xl text-white/70 leading-relaxed font-light">
                    What Saudi Arabia has announced for the period after Vision 2030. “Vision 2050” is our heading for this topic, not the name of an official government programme.
                </p>
            </div>

            {/* Main Content */}
            <section className="max-w-7xl mx-auto px-4 md:px-6 mb-14 md:mb-24">
                <div className="bg-[#0A201A] rounded-2xl md:rounded-3xl p-5 md:p-16 border border-white/5 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[100px]"></div>

                    <div className="flex flex-col gap-8 md:gap-12 text-center relative z-10">
                        <h2 className="text-4xl font-bold font-heading text-white">The Road to Net Zero</h2>
                        <p className="text-white/80 leading-relaxed text-lg max-w-3xl mx-auto">
                            In 2021 Saudi Arabia announced an aim to reach net-zero emissions by 2060 through its circular carbon economy approach. The target covers emissions produced within the Kingdom, not those from exported oil and gas used elsewhere.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
                            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-emerald-400/50 transition-colors">
                                <h3 className="text-3xl font-black text-emerald-400 mb-2">2060</h3>
                                <p className="text-white/70 font-medium">Net-Zero Target Year</p>
                                <p className="text-white/40 text-sm mt-3">Announced in October 2021.</p>
                            </div>
                            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-emerald-400/50 transition-colors">
                                <h3 className="text-3xl font-black text-emerald-400 mb-2">50%</h3>
                                <p className="text-white/70 font-medium">Renewable Power by 2030</p>
                                <p className="text-white/40 text-sm mt-3">A Saudi Green Initiative target.</p>
                            </div>
                            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-emerald-400/50 transition-colors">
                                <h3 className="text-3xl font-black text-emerald-400 mb-2">278 Mtpa</h3>
                                <p className="text-white/70 font-medium">Emissions Cut by 2030</p>
                                <p className="text-white/40 text-sm mt-3">A Saudi Green Initiative target.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Strategic Pillars */}
            <section className="max-w-7xl mx-auto px-4 md:px-6 mb-14 md:mb-24">
                <div className="text-center mb-8 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">Strategic Pillars</h2>
                    <div className="h-1 w-24 bg-emerald-400 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl flex items-start gap-6 group hover:bg-white/10 transition-all">
                        <div className="bg-emerald-400/10 p-4 rounded-xl group-hover:bg-emerald-400 group-hover:text-[#041612] transition-colors text-emerald-400">
                            <TreeDeciduous size={32} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">Ecosystem Restoration</h3>
                            <p className="text-white/60">
                                The Saudi Green Initiative has a long-term goal of planting 10 billion trees and aims to protect more than 30% of the Kingdom's land and sea.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl flex items-start gap-6 group hover:bg-white/10 transition-all">
                        <div className="bg-emerald-400/10 p-4 rounded-xl group-hover:bg-emerald-400 group-hover:text-[#041612] transition-colors text-emerald-400">
                            <Recycle size={32} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">Circular Innovation</h3>
                            <p className="text-white/60">
                                Circular design keeps products and materials in use for longer and reduces waste.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl flex items-start gap-6 group hover:bg-white/10 transition-all">
                        <div className="bg-emerald-400/10 p-4 rounded-xl group-hover:bg-emerald-400 group-hover:text-[#041612] transition-colors text-emerald-400">
                            <Zap size={32} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">Energy Transition</h3>
                            <p className="text-white/60">
                                The NEOM green hydrogen project is designed to produce up to 600 tonnes a day. Commercial operation is targeted for 2027.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl flex items-start gap-6 group hover:bg-white/10 transition-all">
                        <div className="bg-emerald-400/10 p-4 rounded-xl group-hover:bg-emerald-400 group-hover:text-[#041612] transition-colors text-emerald-400">
                            <TrendingUp size={32} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">Sustainable Economy</h3>
                            <p className="text-white/60">
                                Vision 2030 aims to diversify the economy and reduce its dependence on oil.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            {/* Video Section */}
            <section className="max-w-7xl mx-auto px-4 md:px-6 mb-14 md:mb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold font-heading text-white mb-4">NEOM & The Line</h2>
                            <p className="text-white/80 leading-relaxed text-lg">
                                The figures below are from NEOM's original plan for The Line, a 170 km linear city without cars. The project has since been scaled back and phased, and 2026 reports describe a first phase of about 2.4 km. Read our NEOM article for more.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-[#0A201A] p-6 rounded-xl border border-white/5">
                                <h3 className="text-2xl font-bold text-emerald-400 mb-1">95%</h3>
                                <p className="text-white/60 text-sm">Land for Nature (Goal)</p>
                            </div>
                            <div className="bg-[#0A201A] p-6 rounded-xl border border-white/5">
                                <h3 className="text-2xl font-bold text-emerald-400 mb-1">100%</h3>
                                <p className="text-white/60 text-sm">Renewable Energy (Goal)</p>
                            </div>
                            <div className="bg-[#0A201A] p-6 rounded-xl border border-white/5">
                                <h3 className="text-2xl font-bold text-emerald-400 mb-1">20min</h3>
                                <p className="text-white/60 text-sm">Transit (Original Plan)</p>
                            </div>
                            <div className="bg-[#0A201A] p-6 rounded-xl border border-white/5">
                                <h3 className="text-2xl font-bold text-emerald-400 mb-1">9M</h3>
                                <p className="text-white/60 text-sm">Residents (Original Plan)</p>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-4">
                            <div className="h-64 rounded-2xl overflow-hidden border border-white/10 group">
                                <img
                                    src="https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=800&auto=format&fit=crop"
                                    alt="Sustainable Future City"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                            <div className="h-40 rounded-2xl overflow-hidden border border-white/10 group">
                                <img
                                    src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop"
                                    alt="Solar panels (stock photo)"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                        </div>
                        <div className="space-y-4 pt-8">
                            <div className="h-40 rounded-2xl overflow-hidden border border-white/10 group">
                                <img
                                    src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=800&auto=format&fit=crop"
                                    alt="Wind Power"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                            <div className="h-64 rounded-2xl overflow-hidden border border-white/10 group">
                                <img
                                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop"
                                    alt="Modern Architecture"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Vision2050Page;
