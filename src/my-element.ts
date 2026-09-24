import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import viteLogo from './assets/vite.svg'
import './components/layered-box'
import './components/ghost-animation'
import './components/gp-transition'
import { ReducedMotionController } from './controllers/reduced-motion-controller'

/**
 * Motion Design Sandbox - animated component showcase.
 *
 * @slot - This element has a slot
 */
@customElement('my-element')
export class MyElement extends LitElement {
  /**
   * Current animation preset.
   */
  @property({ type: Number })
  preset = 1

  private handlePresetChange(newPreset: number) {
    this.preset = newPreset
  }

  @property({ type: Boolean }) infoOpen = false

  private toggleInfo() {
    this.infoOpen = !this.infoOpen
  }

  // Particle system fields
  private canvas: HTMLCanvasElement | null = null
  private ctx: CanvasRenderingContext2D | null = null
  private particles: Array<{ x: number; y: number; vx: number; vy: number; life: number; size: number; color: string }> = []
  private animationId = 0
  private lastTime = 0
  private dpr = 1
  private resizeBound = () => {}
  private loopBound = (t: number) => this.loop(t)
  private colors = ['#a855f7', '#e879f9', '#60a5fa', '#34d399', '#f97316']
  private maxParticles = 300
  private motion = new ReducedMotionController(this)

  firstUpdated() {
    this.setupCanvas()
  }

  private setupCanvas() {
    this.canvas = this.renderRoot.querySelector('.particle-canvas') as HTMLCanvasElement | null
    if (!this.canvas) return
    this.ctx = this.canvas.getContext('2d')
    this.resizeBound = this.resize.bind(this)
    window.addEventListener('resize', this.resizeBound)
    this.resize()
    this.lastTime = performance.now()
    this.animationId = requestAnimationFrame(this.loopBound)
  }

  private resize() {
    if (!this.canvas || !this.ctx) return
    this.dpr = window.devicePixelRatio || 1
    const rect = this.canvas.getBoundingClientRect()
    this.canvas.width = Math.max(1, Math.floor(rect.width * this.dpr))
    this.canvas.height = Math.max(1, Math.floor(rect.height * this.dpr))
    this.canvas.style.width = `${rect.width}px`
    this.canvas.style.height = `${rect.height}px`
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
  }

  private spawnParticle(x: number, y: number, intensity = 1, spread = 1) {
    if (this.motion.prefersReducedMotion) return
    if (this.particles.length > this.maxParticles) this.particles.splice(0, 20)
    const speed = 40 + Math.random() * 120
    const angle = (Math.PI * 2) * Math.random()
    const vx = Math.cos(angle) * speed * (0.3 + Math.random() * 0.7) * spread
    const vy = Math.sin(angle) * speed * (0.3 + Math.random() * 0.7) * spread
    const size = 4 + Math.random() * 8 * intensity
    const life = 0.6 + Math.random() * 0.9
    const color = this.colors[Math.floor(Math.random() * this.colors.length)]
    this.particles.push({ x, y, vx, vy, life, size, color })
  }

  private handlePointerMove(e: PointerEvent) {
    const container = e.currentTarget as Element
    const rect = container.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    // spawn a small trail
    this.spawnParticle(x, y, Math.min(1.6, (e.pressure || 0.6) + 0.2), 0.8)
  }

  private handlePointerDown(e: PointerEvent) {
    const container = e.currentTarget as Element
    const rect = container.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    // burst
    for (let i = 0; i < 18; i++) this.spawnParticle(x, y, 1.2, 1 + Math.random() * 0.8)
  }

  private updateParticles(dt: number) {
    const gravity = 300
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i]
      p.vy += gravity * dt
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.life -= dt
      p.size *= 0.995
      if (p.life <= 0 || p.size < 0.2) this.particles.splice(i, 1)
    }
  }

  private draw() {
    if (!this.ctx || !this.canvas) return
    const ctx = this.ctx
    const w = this.canvas.width / this.dpr
    const h = this.canvas.height / this.dpr
    ctx.clearRect(0, 0, w, h)
    ctx.globalCompositeOperation = 'lighter'
    for (const p of this.particles) {
      const alpha = Math.max(0, Math.min(1, p.life))
      ctx.beginPath()
      ctx.fillStyle = p.color
      ctx.globalAlpha = alpha * 0.9
      ctx.arc(p.x, p.y, Math.max(0.5, p.size), 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  }

  private loop(t: number) {
    const dt = Math.min(50, t - this.lastTime) / 1000
    this.lastTime = t
    this.updateParticles(dt)
    this.draw()
    this.animationId = requestAnimationFrame(this.loopBound)
  }

  disconnectedCallback() {
    super.disconnectedCallback()
    if (this.animationId) cancelAnimationFrame(this.animationId)
    window.removeEventListener('resize', this.resizeBound)
  }

  render() {
    return html`
      <section id="hero">
        <div class="content">
          <h1>Motion Design Sandbox</h1>
          <p>Layered 3D animation showcase</p>

          <!-- Main Animated Piece -->
          <div
            class="showcase"
            @pointermove=${(e: PointerEvent) => this.handlePointerMove(e)}
            @pointerdown=${(e: PointerEvent) => this.handlePointerDown(e)}
          >
            <canvas class="particle-canvas"></canvas>
            ${this.preset === 1 ? html`<layered-box></layered-box>` : html`<ghost-animation></ghost-animation>`}
          </div>

          <p class="hint">${this.preset === 1 ? 'Hover over the box to see the interaction' : 'A private ghost floats by'}</p>

          <!-- Presets -->
          <div class="presets">
            <button
              class="preset-btn ${this.preset === 1 ? 'active' : ''}"
              @click=${() => this.handlePresetChange(1)}
            >
              Layered Box
            </button>
            <button
              class="preset-btn ${this.preset === 2 ? 'active' : ''}"
              @click=${() => this.handlePresetChange(2)}
            >
              Ghost
            </button>
            <button
              class="preset-btn ${this.preset === 3 ? 'active' : ''}"
              @click=${() => this.handlePresetChange(3)}
            >
              Coming Soon
            </button>
          </div>

          <!-- gp-transition demo -->
          <button class="preset-btn info-toggle" @click=${this.toggleInfo}>
            ${this.infoOpen ? 'Hide' : 'Show'} component info
          </button>
          <gp-transition .open=${this.infoOpen}>
            <div class="info-panel">
              Framework-agnostic Lit custom elements — drop straight into a Vue/Nuxt frontend.
            </div>
          </gp-transition>
        </div>
      </section>

      <footer>
        <p>Built with <img src=${viteLogo} alt="" class="footer-logo" /> + Lit</p>
      </footer>
    `
  }


  static styles = css`
    :host {
      --text: #1e293b;
      --text-light: #64748b;
      --bg: #ffffff;
      --border: #e2e8f0;
      --accent: #a855f7;
      --accent-light: #e9d5ff;

      font-family: system-ui, 'Segoe UI', Roboto, sans-serif;
      color: var(--text);
      background: var(--bg);
      display: block;
      width: 100%;
      min-height: 100svh;
    }

    @media (prefers-color-scheme: dark) {
      :host {
        --text: #f1f5f9;
        --text-light: #cbd5e1;
        --bg: #0f172a;
        --border: #1e293b;
        --accent: #c084fc;
        --accent-light: #5b21b6;
      }
    }

    #hero {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100svh;
      padding: 40px 20px;
    }

    .content {
      max-width: 480px;
      text-align: center;
    }

    h1 {
      font-size: 48px;
      font-weight: 700;
      margin: 0 0 8px;
      letter-spacing: -1.2px;
      line-height: 1.2;
    }

    .content > p {
      font-size: 18px;
      color: var(--text-light);
      margin: 0 0 48px;
      font-weight: 500;
    }

    .showcase {
      margin: 48px 0;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 300px;
      position: relative;
      overflow: hidden;
    }

    .particle-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 10;
      mix-blend-mode: screen;
    }

    .hint {
      font-size: 13px;
      color: var(--text-light);
      margin: 24px 0 40px;
      letter-spacing: 0.3px;
      opacity: 0.8;
    }

    .presets {
      display: flex;
      gap: 12px;
      justify-content: center;
      flex-wrap: wrap;
    }

    .preset-btn {
      padding: 10px 20px;
      border-radius: 8px;
      border: 2px solid var(--border);
      background: transparent;
      color: var(--text);
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: border-color 0.3s ease, color 0.3s ease, background-color 0.3s ease;
      letter-spacing: 0.3px;
    }

    .preset-btn:hover {
      border-color: var(--accent);
      color: var(--accent);
    }

    .preset-btn.active {
      background: var(--accent);
      color: white;
      border-color: var(--accent);
    }

    .info-toggle {
      margin-top: 16px;
    }

    .info-panel {
      margin-top: 16px;
      padding: 14px 18px;
      border-radius: 8px;
      border: 2px solid var(--border);
      color: var(--text-light);
      font-size: 13px;
      text-align: left;
    }

    footer {
      position: fixed;
      bottom: 20px;
      right: 20px;
      font-size: 13px;
      color: var(--text-light);
      display: flex;
      align-items: center;
      gap: 6px;
    }

    footer p {
      margin: 0;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .footer-logo {
      width: 16px;
      height: 16px;
      opacity: 0.7;
    }

    @media (max-width: 640px) {
      h1 {
        font-size: 36px;
      }

      .content > p {
        font-size: 16px;
      }

      footer {
        bottom: 16px;
        right: 16px;
        font-size: 12px;
      }
    }
  `
}

declare global {
  interface HTMLElementTagNameMap {
    'my-element': MyElement
  }
}
