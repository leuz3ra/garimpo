async function searchWiki(query) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query + ' filetype:png')}&format=json&origin=*`;
  const res = await fetch(url, { headers: { 'User-Agent': 'GarimpoApp/1.0 (contact@garimpo.tech)' } });
  const data = await res.json();
  const title = data.query?.search?.[0]?.title;
  if (!title) return null;
  const infoUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url&format=json&origin=*`;
  const infoRes = await fetch(infoUrl, { headers: { 'User-Agent': 'GarimpoApp/1.0 (contact@garimpo.tech)' } });
  const infoData = await infoRes.json();
  const pages = infoData.query?.pages;
  const pageId = Object.keys(pages)[0];
  return pages[pageId]?.imageinfo?.[0]?.url;
}

const testQueries = ['PlayStation 5', 'Nintendo Switch', 'Logitech G Pro', 'Razer mouse', 'Ryzen 7', 'GeForce RTX'];
for (const q of testQueries) {
  const img = await searchWiki(q);
  console.log(q, '=>', img);
}
