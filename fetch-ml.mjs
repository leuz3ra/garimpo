async function getMLImages() {
  const products = [
    { id: 'rtx-4070-super', q: 'RTX 4070 Super Galax' },
    { id: 'rx-7800-xt', q: 'RX 7800 XT Sapphire' },
    { id: 'ryzen-7-7800x3d', q: 'Ryzen 7 7800X3D' },
    { id: 'core-i9-14900k', q: 'Core i9 14900K' },
    { id: 'monitor-lg-oled', q: 'LG UltraGear OLED 27 240Hz' },
    { id: 'ssd-samsung-990-pro', q: 'Samsung 990 Pro 2TB' },
    { id: 'ram-tridentz-ddr5', q: 'G Skill Trident Z5 RGB DDR5' },
    { id: 'rtx-4090-founders', q: 'RTX 4090' },
    { id: 'mouse-logitech-superlight-2', q: 'Logitech G PRO X Superlight 2' },
    { id: 'mouse-razer-viper-v3-pro', q: 'Razer Viper V3 Pro' },
    { id: 'teclado-wooting-60he', q: 'Wooting 60HE' },
    { id: 'teclado-steelseries-apex-pro', q: 'SteelSeries Apex Pro TKL' },
    { id: 'teclado-redragon-kumara', q: 'Redragon Kumara K552 RGB' },
    { id: 'headset-hyperx-cloud-3-wireless', q: 'HyperX Cloud III Wireless' },
    { id: 'microfone-shure-sm7b', q: 'Shure SM7B' },
    { id: 'microfone-hyperx-quadcast-s', q: 'HyperX QuadCast S' },
    { id: 'ps5-slim-disc', q: 'PlayStation 5 Slim' },
    { id: 'steam-deck-oled', q: 'Steam Deck OLED' },
    { id: 'nintendo-switch-oled', q: 'Nintendo Switch OLED' },
    { id: 'echo-dot-5gen', q: 'Echo Dot 5 geracao relogio' },
    { id: 'funko-batman-dark-knight', q: 'Funko Pop Batman Dark Knight' },
    { id: 'lego-technic-lamborghini', q: 'LEGO Technic Lamborghini Huracan' }
  ];

  const results = {};
  for (const item of products) {
    try {
      const url = `https://api.mercadolibre.com/sites/MLB/search?q=${encodeURIComponent(item.q)}&limit=3`;
      const res = await fetch(url);
      const data = await res.json();
      const first = data.results?.[0];
      if (first) {
        // High quality image
        const img = first.thumbnail.replace('http://', 'https://').replace('-I.jpg', '-O.webp');
        results[item.id] = {
          title: first.title,
          image: img,
          thumb: first.thumbnail
        };
        console.log(`[OK] ${item.id}: ${first.title.slice(0, 35)} => ${img}`);
      } else {
        console.log(`[FAIL] ${item.id}`);
      }
    } catch (e) {
      console.log(`[ERROR] ${item.id}: ${e.message}`);
    }
  }
}

getMLImages();
