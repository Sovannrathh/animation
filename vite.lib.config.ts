import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url))

// Library build — produces an importable ES module bundle (dist-lib/)
// separate from the demo app, for consumption by an external frontend
// (e.g. rexform.io). Run via `npm run build:lib`.
export default defineConfig({
  publicDir: false,
  build: {
    outDir: 'dist-lib',
    emptyOutDir: true,
    lib: {
      entry: {
        index: r('./src/index.ts'),
        'components/ghost-animation': r('./src/components/ghost-animation.ts'),
        'components/layered-box': r('./src/components/layered-box.ts'),
        'components/gp-transition': r('./src/components/gp-transition.ts'),
      },
      formats: ['es'],
    },
    rollupOptions: {
      // Consumers supply Lit themselves (peerDependency) — don't bundle it.
      external: [/^lit/],
    },
  },
})
