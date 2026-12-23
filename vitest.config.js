import { defineConfig } from 'vitest/config';

// Adapter files import core by relative path (`../../../bg3-hud-core/...`), which
// resolves on disk when the two repos are checked out side by side, as CI and local
// development do. A running Foundry server has the same layout under `modules/`.
export default defineConfig({
    test: {
        // Only collect our Vitest-authored suites. scripts/notice/resolveNotice.test.js
        // predates this harness and uses node:test directly (run it with `node --test`),
        // so it is intentionally excluded here to avoid double-registration.
        include: ['scripts/features/__tests__/**/*.test.js']
    }
});
