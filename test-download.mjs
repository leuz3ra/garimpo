import fs from 'fs';

async function testUrl(url) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    console.log(url.slice(0, 50), '=> status:', res.status, 'type:', res.headers.get('content-type'), 'len:', res.headers.get('content-length'));
    if (res.ok) {
      const buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync('./public/products/ps5.png', buf);
      console.log('Saved ps5.png, size:', buf.length);
    }
  } catch (e) {
    console.error(e.message);
  }
}

testUrl('https://upload.wikimedia.org/wikipedia/commons/1/1b/PlayStation_5_and_DualSense_with_transparent_background.png');
