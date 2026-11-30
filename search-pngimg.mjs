async function searchPngImg(q) {
  try {
    const res = await fetch(`https://pngimg.com/search/?text=${encodeURIComponent(q)}`, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    const html = await res.text();
    const imgs = [...html.matchAll(/src="(\/uploads\/[^"]+\.png)"/gi)].map(m => 'https://pngimg.com' + m[1]);
    console.log(q, '=>', imgs.slice(0, 3));
    return imgs;
  } catch (e) {
    console.log(q, 'ERR', e.message);
  }
}

for (const q of ['mouse', 'keyboard', 'headphone', 'microphone', 'video card', 'processor', 'monitor', 'controller', 'lego', 'speaker']) {
  await searchPngImg(q);
}
