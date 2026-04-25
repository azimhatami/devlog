#!/usr/bin/env node

/**
 * devlog — entry point
 *
 * For now, this just prints a hello message and the args it received.
 * In the next step (TODO.md → Step 2) we'll plug in a real CLI parser.
 */

const args: string[] = process.argv.slice(2);

console.log('devlog v0.1.0');
console.log('args received:', args);

if (args.length === 0) {
  console.log('\nNo command given. Try: devlog add "hello world"');
}
