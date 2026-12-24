"use client";
import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { COOKIE_SETTINGS_EVENT } from './CookieSettingsButton';

type Choice = 'accepted' | 'declined';

const STORAGE_KEY = 'sh-ad-consent';
const GOOGLE_CMP_WAIT_MS = 2500;
/** Pages without article content must not request ads. */
const NO_AD_PATHS = ['/admin', '/login', '/contact'];

declare global {
    interface Window {
        adsbygoogle?: any;
        __tcfapi?: unknown;
        googlefc?: { showRevocationMessage?: () => void };
    }
}

function readChoice(): Choice | null {
    try {
        const value = window.localStorage.getItem(STORAGE_KEY);
        return value === 'accepted' || value === 'declined' ? value : null;
    } catch {
        return null;
    }
}

function setAdRequestsPaused(paused: boolean) {
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.pauseAdRequests = paused ? 1 : 0;
}

/**
 * The root layout pauses ad requests before the AdSense script loads. This component resumes
 * them only after consent. Where Google's certified consent message (Privacy & messaging) is
 * active it exposes __tcfapi, and we step aside so visitors never see two banners.
 */
export default function AdConsent() {
    const pathname = usePathname() || '/';
    const adsAllowedHere = !NO_AD_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!adsAllowedHere) {
            setAdRequestsPaused(true);
            setOpen(false);
            return;
        }
        const choice = readChoice();
        setAdRequestsPaused(choice !== 'accepted');
        if (choice) return;

        const timer = window.setTimeout(() => {
            if (window.__tcfapi) setAdRequestsPaused(false);
            else setOpen(true);
        }, GOOGLE_CMP_WAIT_MS);
        return () => window.clearTimeout(timer);
    }, [adsAllowedHere, pathname]);

    useEffect(() => {
        const reopen = () => {
            if (window.__tcfapi && window.googlefc?.showRevocationMessage) window.googlefc.showRevocationMessage();
            else setOpen(true);
        };
        window.addEventListener(COOKIE_SETTINGS_EVENT, reopen);
        return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, reopen);
    }, []);

    const choose = useCallback((choice: Choice) => {
        try {
            window.localStorage.setItem(STORAGE_KEY, choice);
        } catch {
            // Storage is blocked: the choice applies to this page view only.
        }
        setAdRequestsPaused(choice !== 'accepted' || !adsAllowedHere);
        setOpen(false);
    }, [adsAllowedHere]);

    if (!open) return null;

    const buttonClass = 'flex-1 md:flex-none px-5 py-3 rounded-lg border border-white/40 font-bold text-sm text-white hover:bg-white/10 transition-colors';

    return (
        <div role="dialog" aria-label="Advertising cookies" className="fixed bottom-0 inset-x-0 z-[60] bg-[#0B2B24] border-t border-white/20 p-5 shadow-2xl max-md:p-4">
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center gap-4">
                <p className="text-sm text-white/90 flex-1">
                    We would like to show ads from Google, which uses cookies to serve and personalise them. If you decline, we will not request ads. You can change your choice at any time. <Link href="/privacy-policy" className="underline text-[#7BC67E]">Privacy policy</Link>
                </p>
                <div className="flex gap-3">
                    <button type="button" className={buttonClass} onClick={() => choose('declined')}>Decline</button>
                    <button type="button" className={buttonClass} onClick={() => choose('accepted')}>Accept</button>
                </div>
            </div>
        </div>
    );
}
