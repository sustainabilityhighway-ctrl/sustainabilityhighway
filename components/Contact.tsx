"use client";
import React, { useState } from 'react';
import { Mail, Send, Globe, HelpCircle } from 'lucide-react';
import { SITE, SOCIALS } from '../lib/site';

const Contact: React.FC = () => {
    const [formState, setFormState] = useState({
        name: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const body = `${formState.message}\n\n${formState.name}`;
        window.location.href = `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(formState.subject)}&body=${encodeURIComponent(body)}`;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormState({
            ...formState,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="bg-[#041612] min-h-screen text-white pt-24 md:pt-36 pb-14 md:pb-20">
            {/* Header */}
            <div className="text-center max-w-4xl mx-auto px-4 md:px-6 mb-8 md:mb-16">
                <span className="text-[#4CAF50] font-bold tracking-widest uppercase text-sm mb-4 block">Let's Connect</span>
                <h1 className="text-5xl md:text-6xl font-black mb-6 font-heading">
                    Get in <span className="text-[#C5A059]">Touch</span>
                </h1>
                <p className="text-lg md:text-xl text-white/70 leading-relaxed font-light">
                    Ask a question, report an error in an article or suggest a topic.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-6">
                <div className={SITE.contactEmail ? 'grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24' : 'max-w-3xl mx-auto'}>

                    {/* Contact Information */}
                    <div className="space-y-12">
                        {/* Info Cards */}
                        <div className="grid gap-8">
                            <div className="bg-[#0B2B24] p-8 rounded-2xl border border-white/5 hover:border-[#4CAF50]/50 transition-all duration-300 group">
                                <div className="bg-[#4CAF50]/10 w-12 h-12 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#4CAF50] transition-colors">
                                    <Mail className="text-[#4CAF50] w-6 h-6 group-hover:text-[#041612]" />
                                </div>
                                <h3 className="text-2xl font-bold mb-2 font-heading">{SITE.contactEmail ? 'Email' : 'Send Us a Message'}</h3>
                                <p className="text-white/60 mb-4">
                                    For questions, corrections, privacy requests or contributions, please {SITE.contactEmail ? 'email us' : 'send a private message to one of our pages'}.
                                </p>
                                {SITE.contactEmail ? (
                                    <a href={`mailto:${SITE.contactEmail}`} className="text-[#C5A059] font-bold text-sm sm:text-lg hover:underline break-all">{SITE.contactEmail}</a>
                                ) : (
                                    <div className="flex flex-wrap gap-x-6 gap-y-3 text-[#C5A059] font-bold text-lg">
                                        <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
                                        <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer" className="hover:underline">Facebook</a>
                                        <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* FAQ / Expectations */}
                        <div>
                            <h3 className="text-2xl font-bold mb-6 font-heading">Frequently Asked Questions</h3>
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="bg-white/5 p-2 rounded-lg h-10 w-10 flex items-center justify-center flex-shrink-0">
                                        <HelpCircle size={20} className="text-[#C5A059]" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold mb-1">Do you offer services?</h4>
                                        <p className="text-white/60 text-sm">No. We publish information and do not provide consultancy, construction or certification services.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="bg-white/5 p-2 rounded-lg h-10 w-10 flex items-center justify-center flex-shrink-0">
                                        <Globe size={20} className="text-[#C5A059]" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold mb-1">Can I contribute?</h4>
                                        <p className="text-white/60 text-sm">Yes. We welcome articles from people who work in sustainability, engineering and construction.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form: needs a mailbox to send to */}
                    {SITE.contactEmail && <div className="bg-[#0A1F18] p-5 md:p-12 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
                        <h2 className="text-3xl font-bold mb-4 font-heading">Write a Message</h2>
                        <p className="text-white/60 text-sm mb-8">This opens the message in your own email app, where you can check it and send it.</p>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <div className="space-y-2">
                                    <label htmlFor="contact-name" className="text-sm font-bold text-[#C5A059] uppercase tracking-wide">Your Name</label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        name="name"
                                        value={formState.name}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#4CAF50] transition-colors"
                                        autoComplete="name"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="contact-subject" className="text-sm font-bold text-[#C5A059] uppercase tracking-wide">Subject</label>
                                <select
                                    id="contact-subject"
                                    required
                                    name="subject"
                                    value={formState.subject}
                                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#4CAF50] transition-colors"
                                >
                                    <option value="" disabled className="bg-[#041612]">Select a topic</option>
                                    {['Question', 'Article correction', 'Privacy request', 'Contribution', 'Other'].map((topic) => (
                                        <option key={topic} value={topic} className="bg-[#041612]">{topic}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="contact-message" className="text-sm font-bold text-[#C5A059] uppercase tracking-wide">Message</label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    value={formState.message}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#4CAF50] transition-colors h-40 resize-none"
                                    placeholder="If you are reporting an error, please include the page address."
                                    required
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-[#4CAF50] hover:bg-[#45a049] text-white font-bold py-4 rounded-xl shadow-lg shadow-[#4CAF50]/20 flex items-center justify-center gap-2 transition-all duration-300 transform hover:-translate-y-1"
                            >
                                <Send size={20} />
                                <span>Open in Email App</span>
                            </button>
                        </form>
                    </div>}
                </div>
            </div>
        </div>
    );
};

export default Contact;
