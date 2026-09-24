import { css } from 'lit'

/**
 * Shared theming tokens, spread into every component's `static styles`.
 *
 * IMPORTANT — two-tier pattern, do not "simplify":
 * Every public token (`--gp-*`) is documented but never given its own
 * `:host { --gp-x: ... }` declaration. Only the private `-default` variant
 * is declared here. Components read tokens as `var(--gp-x, var(--gp-x-default))`.
 *
 * Why: an own declaration on `:host` always wins over a value inherited
 * from a consumer's stylesheet (e.g. rexform.io setting `:root { --gp-accent: ... }`),
 * regardless of specificity. If `--gp-accent` itself were declared on `:host`
 * here, external theming would be silently defeated. Leaving the public
 * token undeclared means there's nothing here to shadow the inherited value,
 * so consumer overrides work unconditionally in both light and dark mode.
 *
 * Public token API (documented contract for consumers):
 *   --gp-accent        primary accent color (purple by default)
 *   --gp-accent-strong  deeper accent, used for gradient endpoints / glows
 *   --gp-surface        primary card/panel surface color
 *   --gp-surface-alt     secondary surface color (e.g. mid-layer tint)
 *   --gp-ink             primary dark foreground (text/eye color)
 *   --gp-ink-inverse      inverse foreground, used on dark accent surfaces
 */
export const themeTokens = css`
  :host {
    --gp-accent-default: #a855f7;
    --gp-accent-strong-default: #7c3aed;
    --gp-surface-default: #f5f7fa;
    --gp-surface-alt-default: #e0e7ff;
    --gp-ink-default: #2d3748;
    --gp-ink-inverse-default: #ffffff;
  }

  @media (prefers-color-scheme: dark) {
    :host {
      --gp-accent-default: #c084fc;
      --gp-accent-strong-default: #7c3aed;
      --gp-surface-default: #1e293b;
      --gp-surface-alt-default: #4c1d95;
      --gp-ink-default: #f1f5f9;
      --gp-ink-inverse-default: #2d3748;
    }
  }
`
