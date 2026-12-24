import React from 'react';

interface InfoPageProps {
    title: string;
    intro: string;
    updated?: string;
    children: React.ReactNode;
}

export default function InfoPage({ title, intro, updated, children }: InfoPageProps) {
    return (
        <main className="bg-[#041612] min-h-screen text-white pt-24 md:pt-36 pb-14 md:pb-20 px-6">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-black mb-6 font-heading">{title}</h1>
                <p className="text-lg text-white/70 leading-relaxed">{intro}</p>
                {updated && <p className="text-sm text-white/50 mt-4">Last updated: {updated}</p>}
                <div className="mt-12 space-y-10 text-white/80 leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_h2]:mb-3 [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ul]:my-3 [&_a]:text-[#4CAF50] [&_a]:underline">
                    {children}
                </div>
            </div>
        </main>
    );
}
