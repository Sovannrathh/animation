import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

/**
 * A 3D layered box with stacked animation effect.
 * Demonstrates isometric depth and perspective transforms.
 */
@customElement('layered-box')
export class LayeredBox extends LitElement {
  @property({ type: Boolean }) isHovering = false

  private handleMouseEnter() {
    this.isHovering = true
  }

  private handleMouseLeave() {
    this.isHovering = false
  }

  render() {
    return html`
      <div
        class="container ${this.isHovering ? 'hovering' : ''}"
        @mouseenter=${this.handleMouseEnter}
        @mouseleave=${this.handleMouseLeave}
      >
        <div class="stage">
          <div class="box-wrapper">
            <!-- Top face (light) -->
            <div class="layer layer-top"></div>

            <!-- Middle face (medium) -->
            <div class="layer layer-mid"></div>

            <!-- Bottom face (dark with gradient) -->
            <div class="layer layer-bottom"></div>
          </div>
        </div>
      </div>
    `
  }

  static styles = css`
    :host {
      display: block;
      perspective: 1200px;
    }

    .container {
      width: 240px;
      height: 240px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }

    .stage {
      width: 100%;
      height: 100%;
      position: relative;
      transform-style: preserve-3d;
      animation: float 3s ease-in-out infinite;
    }

    .container.hovering .stage {
      animation: floatHover 1.5s ease-out forwards;
    }

    .box-wrapper {
      width: 160px;
      height: 160px;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotateX(20deg) rotateZ(25deg);
      transform-style: preserve-3d;
      transition: transform 0.6s cubic-bezier(0.23, 1, 0.320, 1);
    }

    .container.hovering .box-wrapper {
      transform: translate(-50%, -50%) rotateX(25deg) rotateZ(35deg)
        scale(1.05);
    }

    .layer {
      position: absolute;
      width: 160px;
      height: 160px;
      border-radius: 24px;
      top: 0;
      left: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      color: rgba(255, 255, 255, 0.8);
      font-size: 13px;
      letter-spacing: 0.5px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1);
    }

    @media (prefers-color-scheme: dark) {
      .layer {
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
      }
    }

    /* Light top layer */
    .layer-top {
      background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%);
      color: #64748b;
      transform: translateZ(32px);
      z-index: 3;
    }

    @media (prefers-color-scheme: dark) {
      .layer-top {
        background: linear-gradient(135deg, #334155 0%, #1e293b 100%);
        color: #cbd5e1;
      }
    }

    /* Medium middle layer */
    .layer-mid {
      background: linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%);
      color: #4c1d95;
      transform: translateZ(16px) skewY(4deg);
      z-index: 2;
    }

    @media (prefers-color-scheme: dark) {
      .layer-mid {
        background: linear-gradient(135deg, #4c1d95 0%, #5b21b6 100%);
        color: #e9d5ff;
      }
    }

    /* Dark bottom layer with purple gradient */
    .layer-bottom {
      background: linear-gradient(
        135deg,
        #a855f7 0%,
        #7c3aed 50%,
        #6d28d9 100%
      );
      color: #fce7f3;
      transform: translateZ(0px) skewY(8deg);
      z-index: 1;
      box-shadow: 0 20px 48px rgba(168, 85, 247, 0.3);
    }

    @media (prefers-color-scheme: dark) {
      .layer-bottom {
        box-shadow: 0 20px 48px rgba(168, 85, 247, 0.6);
      }
    }

    @keyframes float {
      0%,
      100% {
        transform: translateY(0px) rotateY(0deg);
      }
      50% {
        transform: translateY(-12px) rotateY(180deg);
      }
    }

    @keyframes floatHover {
      0% {
        transform: translateY(0px) rotateY(0deg);
      }
      100% {
        transform: translateY(-20px) rotateY(360deg);
      }
    }

    /* Responsive */
    @media (max-width: 640px) {
      .box-wrapper {
        width: 120px;
        height: 120px;
      }

      .layer {
        width: 120px;
        height: 120px;
        border-radius: 16px;
        font-size: 11px;
      }

      .layer-top {
        transform: translateZ(24px);
      }

      .layer-mid {
        transform: translateZ(12px) skewY(4deg);
      }
    }
  `
}
