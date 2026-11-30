async function findTransparentCommons(q) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q + ' transparent')}&gsrnamespace=6&prop=imageinfo&iiprop=url&format=json&origin=*`;
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  const data = await res.json();
  const pages = Object.values(data.query?.pages || {});
  return pages.map(p => p.imageinfo?.[0]?.url).filter(Boolean);
}

const list = [
  'Nintendo Switch',
  'Steam Deck',
  'Xbox Series X',
  'Playstation 5',
  'GeForce RTX',
  'Radeon RX',
  'Ryzen',
  'Core i9',
  'Computer mouse gaming',
  'Logitech mouse',
  'Mechanical keyboard gaming',
  'Headset gaming',
  'Shure microphone',
  'Smart speaker',
  'Funko Pop',
  'Lego Technic'
];

for (const item of list) {
  const imgs = await findTransparentCommons(item);
  console.log(item, '=>', imgs[0] || 'NONE');
}
