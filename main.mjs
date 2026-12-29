// Reverse the lines of a file, byte-wise: LF split, CR kept, empty stays empty.
import fs from 'node:fs';
import path from 'node:path';

function reverseLines(buf) {
  if (buf.length === 0) return Buffer.alloc(0);
  const lines = [];
  let start = 0;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 0x0a) {
      lines.push(buf.subarray(start, i));
      start = i + 1;
    }
  }
  if (start < buf.length) lines.push(buf.subarray(start));
  lines.reverse();
  const parts = [];
  for (const line of lines) { parts.push(line, Buffer.from('\n')); }
  return Buffer.concat(parts);
}

const arg = process.argv[2];
if (arg) {
  process.stdout.write(reverseLines(fs.readFileSync(arg)));
} else if (fs.existsSync('/input')) {
  const files = fs.readdirSync('/input').filter(f => f.endsWith('.in'));
  for (const f of files) {
    const out = reverseLines(fs.readFileSync(path.join('/input', f)));
    fs.mkdirSync('/output', { recursive: true });
    fs.writeFileSync(path.join('/output', f.replace(/\.in$/, '.out')), out);
  }
}
