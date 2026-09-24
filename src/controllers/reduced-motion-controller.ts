import type { ReactiveController, ReactiveControllerHost } from 'lit'

/**
 * Tracks `prefers-reduced-motion` for hosts that drive animation from JS
 * (e.g. a canvas rAF loop), where a CSS media query alone can't reach in.
 */
export class ReducedMotionController implements ReactiveController {
  private host: ReactiveControllerHost
  private query: MediaQueryList
  private onChange = () => {
    this.prefersReducedMotion = this.query.matches
    this.host.requestUpdate()
  }

  prefersReducedMotion = false

  constructor(host: ReactiveControllerHost) {
    this.host = host
    host.addController(this)
    this.query = window.matchMedia('(prefers-reduced-motion: reduce)')
    this.prefersReducedMotion = this.query.matches
  }

  hostConnected() {
    this.prefersReducedMotion = this.query.matches
    this.query.addEventListener('change', this.onChange)
  }

  hostDisconnected() {
    this.query.removeEventListener('change', this.onChange)
  }
}
