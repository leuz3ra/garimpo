const res = await fetch('https://pngimg.com/image/5856');
console.log('Status 5856:', res.status);
const html = await res.text();
console.log('HTML snippet:', html.slice(0, 300));
const pngs = [...html.matchAll(/\/uploads\/[^\s"']+\.png/g)].map(m => m[0]);
console.log('Found PNGs in page:', pngs);
