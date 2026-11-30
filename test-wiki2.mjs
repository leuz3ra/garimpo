async function getWikiImages() {
  const items = [
    'PlayStation 5',
    'Nintendo Switch OLED',
    'Steam Deck',
    'GeForce RTX 4090',
    'Radeon RX',
    'AMD Ryzen',
    'Computer mouse',
    'Mechanical keyboard',
    'Gaming headset',
    'Microphone Shure',
    'Amazon Echo',
    'Lego Technic'
  ];

  for (const item of items) {
    try {
      const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(item)}&gsrnamespace=6&prop=imageinfo&iiprop=url|mime&format=json&origin=*`;
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      const data = await res.json();
      const pages = Object.values(data.query?.pages || {});
      const first = pages.find(p => p.imageinfo?.[0]?.url && !p.imageinfo[0].url.endsWith('.svg'));
      if (first) {
        console.log(item, '=>', first.imageinfo[0].url);
      } else {
        console.log(item, '=> NOT FOUND');
      }
    } catch (e) {
      console.log(item, '=> ERR', e.message);
    }
  }
}

getWikiImages();
