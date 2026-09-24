/**
 * Public entry point for the component library build (`npm run build:lib`).
 * Importing this module registers all custom elements below.
 *
 * `my-element` (the demo shell) is intentionally NOT exported here — it's
 * the sandbox showcase page, not a reusable primitive.
 *
 * Vue/Nuxt consumers: configure `vue.compilerOptions.isCustomElement` (Nuxt)
 * or `app.config.compilerOptions.isCustomElement` (Vue) to recognize
 * `ghost-animation` / `layered-box` / `gp-transition` as native custom
 * elements. These attach shadow DOM and expect a real browser DOM, so on a
 * server-rendered page wrap usage in `<ClientOnly>` (or equivalent) rather
 * than relying on SSR output for them.
 */
export { GhostAnimation } from './components/ghost-animation'
export { LayeredBox } from './components/layered-box'
export { GpTransition } from './components/gp-transition'
