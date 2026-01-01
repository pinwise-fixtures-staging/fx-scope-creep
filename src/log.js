import { createRequire } from 'node:module';
const req = createRequire(import.meta.url);
export const green = req(['..', 'scripts', 'legacy', 'colors.cjs'].join('/'));
