import { css } from 'lit'

/**
 * Spread into every component's `static styles` array. Uses near-zero
 * durations instead of `animation: none` / `transition: none` so that
 * `animationend` / `transitionend` still fire — components that key
 * lifecycle logic off those events (e.g. gp-transition) keep working
 * when the user has reduced motion enabled.
 */
export const reducedMotionStyles = css`
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.001ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.001ms !important;
      scroll-behavior: auto !important;
    }
  }
`
