import { LitElement, css, html } from 'lit'
import { customElement } from 'lit/decorators.js'

/**
 * A floating ghost animation with subtle hover interactions.
 * Ethereal and smooth motion.
 */
@customElement('ghost-animation')
export class GhostAnimation extends LitElement {
  render() {
    return html`
      <div class="container">
        <div class="ghost">
          <div class="head"></div>
          <div class="body"></div>
          <div class="bottom">
            <div class="wave"></div>
            <div class="wave"></div>
            <div class="wave"></div>
          </div>
          <!-- Eyes -->
          <div class="eyes">
            <div class="eye left"></div>
            <div class="eye right"></div>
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

    .ghost {
      position: relative;
      width: 120px;
      height: 160px;
      animation: float 4s ease-in-out infinite;
    }

    .head {
      position: absolute;
      width: 100%;
      height: 70px;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 240, 255, 0.9) 100%);
      border-radius: 50% 50% 0 0;
      top: 0;
      box-shadow:
        0 10px 30px rgba(0, 0, 0, 0.1),
        inset -2px -2px 8px rgba(0, 0, 0, 0.05);
    }

    @media (prefers-color-scheme: dark) {
      .head {
        background: linear-gradient(135deg, rgba(50, 50, 70, 0.95) 0%, rgba(40, 40, 60, 0.9) 100%);
        box-shadow:
          0 10px 30px rgba(0, 0, 0, 0.3),
          inset -2px -2px 8px rgba(0, 0, 0, 0.2);
      }
    }

    .body {
      position: absolute;
      width: 100%;
      height: 70px;
      background: linear-gradient(to bottom, rgba(255, 255, 255, 0.9) 0%, rgba(230, 230, 255, 0.85) 100%);
      top: 65px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }

    @media (prefers-color-scheme: dark) {
      .body {
        background: linear-gradient(to bottom, rgba(50, 50, 70, 0.9) 0%, rgba(35, 35, 55, 0.85) 100%);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
      }
    }

    .bottom {
      position: absolute;
      width: 100%;
      height: 35px;
      top: 135px;
      display: flex;
      justify-content: space-around;
      padding: 0 10px;
      box-sizing: border-box;
    }

    .wave {
      width: 22px;
      height: 35px;
      background: linear-gradient(to bottom, rgba(255, 255, 255, 0.85) 0%, rgba(220, 220, 245, 0.8) 100%);
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      animation: wave 2s ease-in-out infinite;
      box-shadow: -2px 4px 12px rgba(0, 0, 0, 0.1);
    }

    @media (prefers-color-scheme: dark) {
      .wave {
        background: linear-gradient(to bottom, rgba(50, 50, 70, 0.85) 0%, rgba(30, 30, 50, 0.8) 100%);
        box-shadow: -2px 4px 12px rgba(0, 0, 0, 0.25);
      }
    }

    .wave:nth-child(2) {
      animation-delay: 0.2s;
    }

    .wave:nth-child(3) {
      animation-delay: 0.4s;
    }

    .eyes {
      position: absolute;
      width: 60px;
      height: 30px;
      top: 25px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 10;
      display: flex;
      justify-content: space-around;
      align-items: center;
    }

    .eye {
      width: 16px;
      height: 18px;
      background: #2d3748;
      border-radius: 50%;
      position: relative;
      animation: blink 3s ease-in-out infinite;
    }

    @media (prefers-color-scheme: dark) {
      .eye {
        background: #f1f5f9;
      }
    }

    .eye::after {
      content: '';
      position: absolute;
      width: 5px;
      height: 5px;
      background: white;
      border-radius: 50%;
      top: 3px;
      left: 3px;
      opacity: 0.8;
    }

    @media (prefers-color-scheme: dark) {
      .eye::after {
        background: #2d3748;
      }
    }

    .eye.left {
      margin-right: 8px;
    }

    .eye.right {
      margin-left: 8px;
    }

    @keyframes float {
      0%,
      100% {
        transform: translateY(0px) rotateX(0deg);
        opacity: 1;
      }
      50% {
        transform: translateY(-20px) rotateX(5deg);
        opacity: 0.95;
      }
    }

    @keyframes wave {
      0%,
      100% {
        transform: rotate(-45deg) translateY(0px);
      }
      50% {
        transform: rotate(-45deg) translateY(4px);
      }
    }

    @keyframes blink {
      0%,
      90%,
      100% {
        scaleY(1);
      }
      95% {
        scaleY(0.1);
      }
    }

    /* Hover effect for container */
    :host(:hover) .ghost {
      animation: ghostGlow 1.5s ease-out forwards;
    }

    @keyframes ghostGlow {
      0% {
        filter: drop-shadow(0 0 0px rgba(168, 85, 247, 0));
        transform: scale(1);
      }
      50% {
        filter: drop-shadow(0 0 12px rgba(168, 85, 247, 0.6));
        transform: scale(1.08);
      }
      100% {
        filter: drop-shadow(0 0 8px rgba(168, 85, 247, 0.4));
        transform: scale(1);
      }
    }

    @media (max-width: 640px) {
      .ghost {
        width: 90px;
        height: 120px;
      }

      .head {
        height: 52px;
      }

      .body {
        height: 52px;
        top: 48px;
      }

      .bottom {
        height: 26px;
        top: 100px;
        padding: 0 8px;
      }

      .wave {
        width: 16px;
        height: 26px;
      }

      .eyes {
        width: 45px;
        height: 22px;
        top: 20px;
      }

      .eye {
        width: 12px;
        height: 14px;
      }
    }
  `
}

declare global {
  interface HTMLElementTagNameMap {
    'ghost-animation': GhostAnimation
  }
}
