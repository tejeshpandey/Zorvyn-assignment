import type { Variants } from 'framer-motion';

// ===== Duration & Easing Tokens =====

export const duration = {
    fast: 0.15,
    normal: 0.25,
    slow: 0.4,
} as const;

export const easing = {
    default: [0.25, 0.1, 0.25, 1.0] as const,   // ease-out
    smooth: [0.4, 0.0, 0.2, 1.0] as const,       // material ease
    spring: { type: 'spring' as const, stiffness: 300, damping: 24 },
};

// ===== Page / Section Transition =====

export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: duration.normal, ease: easing.smooth },
    },
    exit: {
        opacity: 0,
        y: -8,
        transition: { duration: duration.fast },
    },
};

// ===== Staggered Children (for card grids, lists) =====

export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.06,
            delayChildren: 0.04,
        },
    },
};

export const staggerItem: Variants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: duration.normal, ease: easing.smooth },
    },
};

// ===== Modal =====

export const modalOverlay: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: duration.fast } },
    exit: { opacity: 0, transition: { duration: duration.fast } },
};

export const modalContent: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: 8 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: duration.normal, ease: easing.smooth },
    },
    exit: {
        opacity: 0,
        scale: 0.97,
        y: 4,
        transition: { duration: duration.fast },
    },
};

// ===== Card Hover (use with whileHover on motion.div) =====

export const cardHover = {
    y: -2,
    boxShadow: '0 8px 25px -5px rgba(0, 0, 0, 0.08)',
    transition: { duration: duration.fast, ease: easing.default },
};

// ===== Button Press =====

export const buttonTap = {
    scale: 0.97,
};
