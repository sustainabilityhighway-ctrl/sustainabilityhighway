"use client";
import React from 'react';

export const COOKIE_SETTINGS_EVENT = 'sh:cookie-settings';

export default function CookieSettingsButton({ className, children }: { className?: string; children: React.ReactNode }) {
    return (
        <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))}>
            {children}
        </button>
    );
}
