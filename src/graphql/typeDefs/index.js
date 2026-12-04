import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { readFileSync } = require('node:fs');
const { fileURLToPath } = require('node:url');
const { dirname, join } = require('node:path');
const here = dirname(fileURLToPath(import.meta.url));
export const typeDefs = readFileSync(join(here, 'schema.graphql'), 'utf8');
