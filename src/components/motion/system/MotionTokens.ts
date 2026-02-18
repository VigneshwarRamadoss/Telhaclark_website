export const MotionTokens = {
    // Timings
    timing: {
        short: 0.3,
        medium: 0.6,
        long: 1.2,
        extraLong: 1.8,
    },
    // Easings
    ease: {
        architectural: [0.22, 1, 0.36, 1], // The "Swiss" ease
        linear: "linear",
    },
    // Delays
    delay: {
        stagger: 0.1,
        initial: 0.2,
    },
    // Distances
    distance: {
        sm: 20,
        md: 50,
        lg: 100,
    }
} as const;
