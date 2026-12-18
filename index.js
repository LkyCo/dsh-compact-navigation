import { createRequire } from 'node:module';
import { join } from 'node:path';

// Linked bundles have no local dependencies. Use the running Desktop's own schema library.
const here = createRequire(import.meta.url);
const anchor = process.env.DSH_INSTALL_DIR || (process.resourcesPath && join(process.resourcesPath, 'app.asar', 'dsh'));
const z = (anchor ? createRequire(join(anchor, 'package.json')) : here)('@deepseek-ai/schemastery');
const options = here('./options.json');
export const Config = z.object(Object.fromEntries(Object.entries(options).map(([key, [value, min, max, step]]) =>
  [key, z.number().min(min).max(max).step(step).default(value).volatile()]
)));

export function apply(ctx) {
  ctx.inject(['settings'], child => {
    child.effect(() => child.settings.configure({ auto: false }, ctx.fiber));
  });
}
