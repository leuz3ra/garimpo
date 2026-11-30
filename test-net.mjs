import fs from 'fs';
import path from 'path';

console.log('Node fetch test');
try {
  const res = await fetch('https://raw.githubusercontent.com/gist/octocat/6cad326836d38bd3a7ae/raw/README.md');
  console.log('Status:', res.status);
} catch (e) {
  console.error('Error:', e.message);
}
