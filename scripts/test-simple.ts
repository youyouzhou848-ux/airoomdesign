#!/usr/bin/env tsx
console.error("DEBUG: Script starting");
console.log("STDOUT: Script starting");

setTimeout(() => {
  console.error("DEBUG: After timeout");
  console.log("STDOUT: After timeout");
  process.exit(0);
}, 100);
