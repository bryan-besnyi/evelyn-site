// Zen-appropriate timing constants for professional, calm animations

export const DURATION = {
  fast: 0.4,      // Micro-interactions (hover states)
  normal: 0.8,    // Standard transitions
  slow: 1.0,      // Major reveals
  slower: 1.2,    // Contemplative elements (quotes)
} as const;

// Smooth deceleration easing curve
export const EASE = [0.25, 0.1, 0.25, 1.0] as const;

// Stagger delay between items
export const STAGGER = 0.15;

// Fade-up distance in pixels
export const DISTANCE = {
  small: 20,
  normal: 30,
  large: 40,
} as const;

// Viewport trigger settings
export const VIEWPORT = {
  once: true,
  amount: 0.2,
} as const;

// Hero background breathing animation
export const BREATHING = {
  scale: [1, 1.03, 1] as number[],
  duration: 20,
};
