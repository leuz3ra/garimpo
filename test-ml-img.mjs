import fs from 'fs';
const html = await (await fetch('https://lista.mercadolivre.com.br/mouse-logitech-superlight-2', {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  }
})).text();

const allImages = [...html.matchAll(/https:\/\/[^"'\s]+\.(?:webp|jpg|png)/gi)].map(m => m[0]);
console.log('Found images:', allImages.slice(0, 10));
