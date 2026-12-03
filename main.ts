'use strict';

const fs = require('node:fs');
const path = require('node:path');

try {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  fs.mkdirSync(outputDir, { recursive: true });
  fs.copyFileSync(path.join(botDir, 'POSTS.json'), path.join(outputDir, 'POSTS.json'));
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
