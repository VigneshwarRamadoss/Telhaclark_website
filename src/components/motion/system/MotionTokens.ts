export const MotionTokens = {
    timing: {
        fast: 0.3,
        medium: 0.5,
        slow: 0.8,
        long: 1.2,
    },
    ease: {
        architectural: [0.22, 1, 0.36, 1],
        linear: [0, 0, 1, 1],
        outExpo: [0.16, 1, 0.3, 1],
        textReveal: [0.25, 1, 0.5, 1], // Soft but precise
    },
    delay: {
        stagger: 0.1,
        ui: 0.2,
        text: 0.05, // Faster stagger for text
    },
    distance: {
        sm: 10,
        md: 20,
        lg: 50,
        xl: 100,
    },
    scale: {
        zoomIn: 1.12,
        zoomOut: 0.95,
        hover: 1.05,
        base: 1,
    },
    opacity: {
        ghost: 0.08,
        disabled: 0.3,
        muted: 0.6,
        full: 1,
    },
    spring: {
        hero: { damping: 18, stiffness: 55, mass: 0.9 },
        ui: { damping: 20, stiffness: 220, mass: 0.8 },
    },
} as const;
