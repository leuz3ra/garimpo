async function inspectCategory(cat) {
  try {
    const res = await fetch(`https://pngimg.com/images/electronics/${cat}`);
    if (!res.ok) {
      const res2 = await fetch(`https://pngimg.com/images/items/${cat}`);
      if (!res2.ok) return [];
      const html2 = await res2.text();
      return [...html2.matchAll(/src="(\/uploads\/[^"]+\.png)"/g)].map(m => 'https://pngimg.com' + m[1]);
    }
    const html = await res.text();
    return [...html.matchAll(/src="(\/uploads\/[^"]+\.png)"/g)].map(m => 'https://pngimg.com' + m[1]);
  } catch (e) {
    return [];
  }
}

for (const c of ['computer_mouse', 'keyboard', 'headphones', 'microphone', 'video_cards', 'cpu', 'monitor', 'gamepad']) {
  const imgs = await inspectCategory(c);
  console.log(c, imgs.length, imgs.slice(0, 3));
}
