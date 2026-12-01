/**
 * Motion for React (framer-motion successor) variant definitions.
 * Designed with restrained, tactile microinteractions.
 * Strictly respects prefers-reduced-motion.
 */

export const tactileButton = {
  initial: { scale: 1, y: 0 },
  hover: {
    y: -1.5,
    transition: { type: 'spring', stiffness: 450, damping: 25 },
  },
  tap: {
    scale: 0.98,
    y: 0,
    transition: { type: 'spring', stiffness: 600, damping: 30 },
  },
}

export const tactilePill = {
  initial: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: { type: 'spring', stiffness: 500, damping: 28 },
  },
  tap: {
    scale: 0.97,
    transition: { type: 'spring', stiffness: 600, damping: 30 },
  },
}

export const subtleFade = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: 'easeOut' } },
}

export const navIndicatorSpring = {
  type: 'spring',
  stiffness: 400,
  damping: 32,
}
