import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { reducedMotionStyles } from '../styles/motion'

/**
 * Generic enter/exit transition wrapper for slotted content — dropdowns,
 * toasts, panels. Solves two things plain CSS can't do alone:
 *   - animating an element in from `display: none` (there's normally no
 *     "from" state to transition out of)
 *   - animating an element out before it leaves layout/the a11y tree
 * via `@starting-style` + `transition-behavior: allow-discrete`. Falls back
 * to a `visibility`-based transition (element stays in layout while closed)
 * on engines without support — see the `@supports not (...)` block below.
 *
 * Re-dispatches `gp-transition-start` / `gp-transition-end` as composed,
 * bubbling CustomEvents so non-Lit consumers (e.g. Vue templates) can hook
 * into the actual animation lifecycle.
 */
@customElement('gp-transition')
export class GpTransition extends LitElement {
  @property({ type: Boolean, reflect: true }) open = false

  static styles = [
    reducedMotionStyles,
    css`
      :host {
        display: contents;
      }

      .panel {
        display: none;
        opacity: 0;
        transform: translateY(-8px) scale(0.98);
        transition:
          opacity 0.2s ease,
          transform 0.2s ease,
          display 0.2s allow-discrete;
      }

      .panel.open {
        display: block;
        opacity: 1;
        transform: translateY(0) scale(1);
      }

      @starting-style {
        .panel.open {
          opacity: 0;
          transform: translateY(-8px) scale(0.98);
        }
      }

      /* Fallback for engines without @starting-style / allow-discrete:
         keep the element in layout (hidden via visibility) instead of
         toggling display, so opacity/transform can still animate. */
      @supports not (transition-behavior: allow-discrete) {
        .panel {
          display: block;
          visibility: hidden;
          pointer-events: none;
          transition:
            opacity 0.2s ease,
            transform 0.2s ease,
            visibility 0.2s;
        }

        .panel.open {
          visibility: visible;
          pointer-events: auto;
        }
      }
    `,
  ]

  private forwardTransitionEvent(kind: 'start' | 'end') {
    return (e: TransitionEvent) => {
      if (e.target !== e.currentTarget) return
      this.dispatchEvent(
        new CustomEvent(`gp-transition-${kind}`, {
          bubbles: true,
          composed: true,
          detail: { open: this.open },
        }),
      )
    }
  }

  render() {
    return html`
      <div
        class="panel ${this.open ? 'open' : ''}"
        @transitionstart=${this.forwardTransitionEvent('start')}
        @transitionend=${this.forwardTransitionEvent('end')}
      >
        <slot></slot>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'gp-transition': GpTransition
  }
}
