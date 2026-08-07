import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import viteLogo from './assets/vite.svg'
import './components/layered-box'
import './components/ghost-animation'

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

  render() {
    return html`
      <section id="hero">
        <div class="content">
          <h1>Motion Design Sandbox</h1>
          <p>Layered 3D animation showcase</p>

          <!-- Main Animated Piece -->
          <div class="showcase">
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
      transition: all 0.3s ease;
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
