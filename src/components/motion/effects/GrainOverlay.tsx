"use client";

export default function GrainOverlay() {
    return <div
        className="grain-overlay pointer-events-none fixed inset-0 z-[100]"
        style={{ opacity: 'var(--grain-opacity, 0.15)' }}
        aria-hidden="true"
    />;
}
