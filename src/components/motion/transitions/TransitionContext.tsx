"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";

interface TransitionState {
    isTransitioning: boolean;
    projectSlug: string | null;
    projectImage: string | null;
    imageRect: DOMRect | null;
}

interface TransitionContextValue extends TransitionState {
    startTransition: (slug: string, image: string, rect: DOMRect) => void;
    endTransition: () => void;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

export function TransitionProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<TransitionState>({
        isTransitioning: false,
        projectSlug: null,
        projectImage: null,
        imageRect: null,
    });

    const startTransition = useCallback((slug: string, image: string, rect: DOMRect) => {
        setState({
            isTransitioning: true,
            projectSlug: slug,
            projectImage: image,
            imageRect: rect,
        });
    }, []);

    const endTransition = useCallback(() => {
        setState({
            isTransitioning: false,
            projectSlug: null,
            projectImage: null,
            imageRect: null,
        });
    }, []);

    return (
        <TransitionContext.Provider value={{ ...state, startTransition, endTransition }}>
            {children}
        </TransitionContext.Provider>
    );
}

export function useTransitionContext() {
    const ctx = useContext(TransitionContext);
    if (!ctx) throw new Error("useTransitionContext must be used within TransitionProvider");
    return ctx;
}
