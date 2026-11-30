// ============================================================
// GARIMPO — Catálogo Base Curado de Hardware e Periféricos Reais
// ============================================================
import type { Product, PriceHistoryPoint } from '../types';

function generateHistory(basePrice: number, days: 180 | 90 | 30): PriceHistoryPoint[] {
  const points: PriceHistoryPoint[] = [];
  const now = Date.now();
  const marketplaces = ['amazon', 'mercadolivre', 'kabum'] as const;
  for (let i = days; i >= 0; i -= Math.ceil(days / 30)) {
    const date = new Date(now - i * 86400000).toISOString().split('T')[0];
    const variation = (Math.random() - 0.4) * 0.12;
    points.push({
      date,
      price: Math.round(basePrice * (1 + variation)),
      marketplace: marketplaces[i % 3],
    });
  }
  return points;
}

export const CATALOG: Product[] = [
  // ── Hardware & PC Gamer ──────────────────────────────────
  {
    id: 'rtx-4070-super',
    name: 'NVIDIA GeForce RTX 4070 Super 12GB GDDR6X Galax 1-Click OC',
    shortName: 'RTX 4070 Super 12GB',
    brand: 'NVIDIA / Galax',
    category: 'hardware',
    image: '',
    rating: 4.8,
    reviewCount: 1247,
    aiScore: 92,
    tags: ['GPU', 'NVIDIA', 'RTX', 'Ray Tracing', 'DLSS 3'],
    isHot: true,
    badge: '🔥 Oferta Relâmpago',
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 3899, pricePix: 3704, priceInstallment: 389.9, installments: 10, freeShipping: true, deliveryDays: 3, url: 'https://www.amazon.com.br/s?k=RTX+4070+Super', available: true, discount: 18 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 3749, pricePix: 3561, priceInstallment: 374.9, installments: 10, freeShipping: true, deliveryDays: 2, url: 'https://lista.mercadolivre.com.br/rtx-4070-super', available: true, discount: 22 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 3999, pricePix: 3799, priceInstallment: 333.25, installments: 12, freeShipping: false, deliveryDays: 5, url: 'https://www.kabum.com.br/busca/rtx-4070-super', available: true, discount: 15 },
    ],
    specs: [
      { label: 'Memória', value: '12GB GDDR6X' },
      { label: 'TDP', value: '220W' },
      { label: 'CUDA Cores', value: '7168' },
      { label: 'Clock Boost', value: '2.48 GHz' },
      { label: 'Barramento', value: '192-bit' },
      { label: 'Conectores', value: '3x DisplayPort 1.4a + HDMI 2.1' },
      { label: 'Ray Tracing', value: '3ª Geração' },
      { label: 'Tensor Cores', value: '4ª Geração' },
    ],
    priceHistory: generateHistory(3900, 180),
  },
  {
    id: 'rx-7800-xt',
    name: 'AMD Radeon RX 7800 XT 16GB GDDR6 Sapphire Pulse Dual Fan',
    shortName: 'RX 7800 XT 16GB',
    brand: 'AMD / Sapphire',
    category: 'hardware',
    image: '',
    rating: 4.6,
    reviewCount: 892,
    aiScore: 87,
    tags: ['GPU', 'AMD', 'RDNA3', 'FSR 3'],
    isHot: false,
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 3299, pricePix: 3134, priceInstallment: 329.9, installments: 10, freeShipping: true, deliveryDays: 4, url: 'https://www.amazon.com.br/s?k=RX+7800+XT', available: true, discount: 12 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 3199, pricePix: 3039, priceInstallment: 319.9, installments: 10, freeShipping: true, deliveryDays: 3, url: 'https://lista.mercadolivre.com.br/rx-7800-xt', available: true, discount: 15 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 3149, pricePix: 2991, priceInstallment: 262.42, installments: 12, freeShipping: true, deliveryDays: 4, url: 'https://www.kabum.com.br/busca/rx-7800-xt', available: true, discount: 20 },
    ],
    specs: [
      { label: 'Memória', value: '16GB GDDR6' },
      { label: 'TDP', value: '263W' },
      { label: 'Stream Processors', value: '3840' },
      { label: 'Clock Game', value: '2.124 GHz' },
      { label: 'Barramento', value: '256-bit' },
      { label: 'API', value: 'DirectX 12 Ultimate' },
    ],
    priceHistory: generateHistory(3200, 180),
  },
  {
    id: 'ryzen-7-7800x3d',
    name: 'AMD Ryzen 7 7800X3D 8-Core 16-Thread AM5 5.0GHz 104MB Cache',
    shortName: 'Ryzen 7 7800X3D',
    brand: 'AMD',
    category: 'hardware',
    image: '',
    rating: 4.9,
    reviewCount: 2341,
    aiScore: 98,
    tags: ['CPU', 'AMD', 'AM5', '3D V-Cache', 'Gaming'],
    isHot: true,
    isBestPrice: true,
    badge: '👑 Melhor Custo-Benefício',
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 2199, pricePix: 2089, priceInstallment: 219.9, installments: 10, freeShipping: true, deliveryDays: 2, url: 'https://www.amazon.com.br/s?k=Ryzen+7+7800X3D', available: true, discount: 25 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 2149, pricePix: 2041, priceInstallment: 214.9, installments: 10, freeShipping: true, deliveryDays: 1, url: 'https://lista.mercadolivre.com.br/ryzen-7-7800x3d', available: true, discount: 28 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 2299, pricePix: 2184, priceInstallment: 191.58, installments: 12, freeShipping: true, deliveryDays: 3, url: 'https://www.kabum.com.br/busca/ryzen-7-7800x3d', available: true, discount: 20 },
    ],
    specs: [
      { label: 'Núcleos/Threads', value: '8C / 16T' },
      { label: 'Clock Base', value: '4.5 GHz' },
      { label: 'Clock Boost', value: '5.0 GHz' },
      { label: 'Cache Total', value: '104MB (96MB 3D V-Cache)' },
      { label: 'Socket', value: 'AM5' },
      { label: 'TDP', value: '120W' },
    ],
    priceHistory: generateHistory(2200, 180),
  },
  {
    id: 'core-i9-14900k',
    name: 'Intel Core i9-14900K 24-Core 32-Thread LGA1700 6.0GHz Turbo',
    shortName: 'Core i9-14900K',
    brand: 'Intel',
    category: 'hardware',
    image: '',
    rating: 4.7,
    reviewCount: 1856,
    aiScore: 88,
    tags: ['CPU', 'Intel', 'LGA1700', 'Turbo Boost'],
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 3299, pricePix: 3134, priceInstallment: 329.9, installments: 10, freeShipping: true, deliveryDays: 3, url: 'https://www.amazon.com.br/s?k=i9+14900k', available: true, discount: 10 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 3199, pricePix: 3039, priceInstallment: 319.9, installments: 10, freeShipping: false, deliveryDays: 4, url: 'https://lista.mercadolivre.com.br/i9-14900k', available: true, discount: 12 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 3099, pricePix: 2944, priceInstallment: 258.25, installments: 12, freeShipping: true, deliveryDays: 5, url: 'https://www.kabum.com.br/busca/i9-14900k', available: true, discount: 15 },
    ],
    specs: [
      { label: 'Núcleos', value: '24 (8P + 16E)' },
      { label: 'Threads', value: '32' },
      { label: 'Turbo Max', value: '6.0 GHz' },
      { label: 'Cache L3', value: '36MB' },
      { label: 'Socket', value: 'LGA1700' },
      { label: 'TDP', value: '125W (253W MTP)' },
    ],
    priceHistory: generateHistory(3300, 180),
  },
  {
    id: 'monitor-lg-oled',
    name: 'Monitor LG UltraGear OLED 27" 240Hz 0.03ms QHD G-Sync / FreeSync',
    shortName: 'LG OLED 27" 240Hz',
    brand: 'LG',
    category: 'hardware',
    image: '',
    rating: 4.9,
    reviewCount: 743,
    aiScore: 96,
    tags: ['Monitor', 'OLED', '240Hz', 'QHD', 'G-Sync'],
    isHot: true,
    badge: '⚡ Mais Rápido',
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 4799, pricePix: 4559, priceInstallment: 479.9, installments: 10, freeShipping: true, deliveryDays: 5, url: 'https://www.amazon.com.br/s?k=LG+OLED+27+240hz', available: true, discount: 20 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 4699, pricePix: 4464, priceInstallment: 469.9, installments: 10, freeShipping: true, deliveryDays: 4, url: 'https://lista.mercadolivre.com.br/monitor-lg-oled-27', available: true, discount: 22 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 4599, pricePix: 4369, priceInstallment: 383.25, installments: 12, freeShipping: true, deliveryDays: 7, url: 'https://www.kabum.com.br/busca/monitor-lg-oled-27', available: true, discount: 25 },
    ],
    specs: [
      { label: 'Painel', value: 'OLED WQHD (2560x1440)' },
      { label: 'Taxa de Atualização', value: '240Hz' },
      { label: 'Tempo de Resposta', value: '0.03ms (GtG)' },
      { label: 'Cobertura sRGB', value: '99%' },
    ],
    priceHistory: generateHistory(4800, 180),
  },
  {
    id: 'ssd-samsung-990-pro',
    name: 'SSD Samsung 990 Pro 2TB NVMe PCIe 4.0 M.2 7450MB/s Heatsink',
    shortName: 'Samsung 990 Pro 2TB',
    brand: 'Samsung',
    category: 'hardware',
    image: '',
    rating: 4.8,
    reviewCount: 3214,
    aiScore: 94,
    tags: ['SSD', 'NVMe', 'PCIe4', 'Samsung', 'M.2'],
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 799, pricePix: 759, priceInstallment: 79.9, installments: 10, freeShipping: true, deliveryDays: 2, url: 'https://www.amazon.com.br/s?k=Samsung+990+Pro+2TB', available: true, discount: 30 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 779, pricePix: 740, priceInstallment: 77.9, installments: 10, freeShipping: true, deliveryDays: 3, url: 'https://lista.mercadolivre.com.br/samsung-990-pro-2tb', available: true, discount: 32 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 749, pricePix: 711, priceInstallment: 62.42, installments: 12, freeShipping: false, deliveryDays: 4, url: 'https://www.kabum.com.br/busca/samsung-990-pro-2tb', available: true, discount: 35 },
    ],
    specs: [
      { label: 'Capacidade', value: '2TB' },
      { label: 'Interface', value: 'PCIe 4.0 NVMe M.2' },
      { label: 'Leitura Seq.', value: '7450 MB/s' },
      { label: 'Escrita Seq.', value: '6900 MB/s' },
    ],
    priceHistory: generateHistory(800, 180),
  },
  {
    id: 'ram-tridentz-ddr5',
    name: 'Memória G.Skill Trident Z5 RGB DDR5 32GB (2x16GB) 6400MHz CL32',
    shortName: 'G.Skill DDR5 32GB 6400MHz',
    brand: 'G.Skill',
    category: 'hardware',
    image: '',
    rating: 4.7,
    reviewCount: 1092,
    aiScore: 89,
    tags: ['RAM', 'DDR5', 'RGB', 'G.Skill', 'XMP'],
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 699, pricePix: 664, priceInstallment: 69.9, installments: 10, freeShipping: true, deliveryDays: 3, url: 'https://www.amazon.com.br/s?k=G.Skill+DDR5+32GB+6400', available: true, discount: 15 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 679, pricePix: 645, priceInstallment: 67.9, installments: 10, freeShipping: false, deliveryDays: 4, url: 'https://lista.mercadolivre.com.br/gskill-ddr5-32gb', available: true, discount: 18 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 649, pricePix: 616, priceInstallment: 54.08, installments: 12, freeShipping: true, deliveryDays: 5, url: 'https://www.kabum.com.br/busca/gskill-ddr5-32gb', available: true, discount: 22 },
    ],
    specs: [
      { label: 'Capacidade', value: '32GB (2x16GB)' },
      { label: 'Padrão', value: 'DDR5' },
      { label: 'Velocidade', value: '6400 MHz' },
      { label: 'Latência', value: 'CL32' },
    ],
    priceHistory: generateHistory(700, 180),
  },
  {
    id: 'rtx-4090-founders',
    name: 'NVIDIA GeForce RTX 4090 24GB GDDR6X Founders Edition 450W',
    shortName: 'RTX 4090 24GB FE',
    brand: 'NVIDIA',
    category: 'hardware',
    image: '',
    rating: 4.9,
    reviewCount: 2187,
    aiScore: 99,
    tags: ['GPU', 'NVIDIA', 'RTX', '4K', 'Flagship'],
    isHot: true,
    badge: '🏆 Flagship Absoluto',
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 12999, pricePix: 12349, priceInstallment: 1299.9, installments: 10, freeShipping: true, deliveryDays: 5, url: 'https://www.amazon.com.br/s?k=RTX+4090', available: true, discount: 5 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 12499, pricePix: 11874, priceInstallment: 1249.9, installments: 10, freeShipping: true, deliveryDays: 4, url: 'https://lista.mercadolivre.com.br/rtx-4090', available: true, discount: 8 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 13499, pricePix: 12824, priceInstallment: 1124.92, installments: 12, freeShipping: false, deliveryDays: 7, url: 'https://www.kabum.com.br/busca/rtx-4090', available: true, discount: 3 },
    ],
    specs: [
      { label: 'Memória', value: '24GB GDDR6X' },
      { label: 'TDP', value: '450W' },
      { label: 'CUDA Cores', value: '16384' },
      { label: 'Clock Boost', value: '2.52 GHz' },
    ],
    priceHistory: generateHistory(13000, 180),
  },

  // ── Periféricos Gamer Reais & Famosos ────────────────────
  {
    id: 'mouse-logitech-superlight-2',
    name: 'Mouse Gamer Sem Fio Logitech G PRO X Superlight 2 Lightspeed 32000 DPI 60g',
    shortName: 'Logitech G PRO X Superlight 2',
    brand: 'Logitech G',
    category: 'perifericos',
    image: '',
    rating: 4.9,
    reviewCount: 5214,
    aiScore: 97,
    tags: ['Mouse', 'Logitech', 'Superlight', 'Wireless', 'eSports', 'FPS'],
    isHot: true,
    isBestPrice: true,
    badge: '⚡ Top 1 FPS eSports',
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 799, pricePix: 759, priceInstallment: 79.9, installments: 10, freeShipping: true, deliveryDays: 2, url: 'https://www.amazon.com.br/s?k=Logitech+G+PRO+X+Superlight+2', available: true, discount: 18 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 779, pricePix: 740, priceInstallment: 77.9, installments: 10, freeShipping: true, deliveryDays: 1, url: 'https://lista.mercadolivre.com.br/logitech-g-pro-x-superlight-2', available: true, discount: 20 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 749, pricePix: 711, priceInstallment: 62.42, installments: 12, freeShipping: true, deliveryDays: 3, url: 'https://www.kabum.com.br/busca/logitech-g-pro-x-superlight-2', available: true, discount: 24 },
    ],
    specs: [
      { label: 'Peso', value: '60g Ultra-leve' },
      { label: 'Sensor', value: 'HERO 2 32.000 DPI' },
      { label: 'Switches', value: 'LIGHTFORCE Óptico-Mecânico Híbrido' },
      { label: 'Taxa de Sondagem', value: 'Até 4000Hz (atualizável)' },
      { label: 'Bateria', value: '95 Horas Contínuas' },
      { label: 'Pés', value: 'PTFE Sem Aditivos' },
      { label: 'Conexão', value: 'LIGHTSPEED Wireless 2.4GHz + USB-C' },
    ],
    priceHistory: generateHistory(760, 180),
  },
  {
    id: 'mouse-razer-viper-v3-pro',
    name: 'Mouse Gamer Sem Fio Razer Viper V3 Pro Ultra-Leve 54g 35.000 DPI 8000Hz',
    shortName: 'Razer Viper V3 Pro Wireless',
    brand: 'Razer',
    category: 'perifericos',
    image: '',
    rating: 4.8,
    reviewCount: 3120,
    aiScore: 96,
    tags: ['Mouse', 'Razer', 'Viper', 'Wireless', '8000Hz', 'Pro'],
    isHot: true,
    badge: '🏆 8000Hz Polling Rate',
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 999, pricePix: 949, priceInstallment: 99.9, installments: 10, freeShipping: true, deliveryDays: 3, url: 'https://www.amazon.com.br/s?k=Razer+Viper+V3+Pro', available: true, discount: 12 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 949, pricePix: 901, priceInstallment: 94.9, installments: 10, freeShipping: true, deliveryDays: 2, url: 'https://lista.mercadolivre.com.br/razer-viper-v3-pro', available: true, discount: 15 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 899, pricePix: 854, priceInstallment: 74.92, installments: 12, freeShipping: true, deliveryDays: 4, url: 'https://www.kabum.com.br/busca/razer-viper-v3-pro', available: true, discount: 20 },
    ],
    specs: [
      { label: 'Peso', value: '54g Simétrico' },
      { label: 'Sensor', value: 'Focus Pro 35K Gen-2' },
      { label: 'Polling Rate', value: 'Até 8000Hz Nativo com Dongle HyperPolling' },
      { label: 'Switches', value: 'Optical Gen-3 90 milhões de cliques' },
      { label: 'Bateria', value: 'Até 95h (a 1000Hz)' },
    ],
    priceHistory: generateHistory(920, 180),
  },
  {
    id: 'teclado-wooting-60he',
    name: 'Teclado Mecânico Gamer Wooting 60HE+ Lekker Rapid Trigger Hall Effect',
    shortName: 'Wooting 60HE+ Hall Effect',
    brand: 'Wooting',
    category: 'perifericos',
    image: '',
    rating: 4.9,
    reviewCount: 2845,
    aiScore: 99,
    tags: ['Teclado', 'Wooting', 'Hall Effect', 'Rapid Trigger', 'eSports'],
    isHot: true,
    badge: '👑 O Melhor Teclado Gamer',
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 1299, pricePix: 1234, priceInstallment: 129.9, installments: 10, freeShipping: true, deliveryDays: 5, url: 'https://www.amazon.com.br/s?k=Wooting+60HE', available: true, discount: 10 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 1249, pricePix: 1186, priceInstallment: 124.9, installments: 10, freeShipping: true, deliveryDays: 3, url: 'https://lista.mercadolivre.com.br/wooting-60he', available: true, discount: 14 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 1199, pricePix: 1139, priceInstallment: 99.92, installments: 12, freeShipping: false, deliveryDays: 7, url: 'https://www.kabum.com.br/busca/wooting-60he', available: true, discount: 18 },
    ],
    specs: [
      { label: 'Switches', value: 'Lekker Magnéticos Analógicos Hall Effect' },
      { label: 'Atuação', value: 'Ajustável de 0.1mm a 4.0mm' },
      { label: 'Rapid Trigger', value: 'Sim (sensibilidade de 0.1mm)' },
      { label: 'Formato', value: '60% Compacto ANSI' },
      { label: 'RGB', value: 'Iluminação Individual por Tecla' },
    ],
    priceHistory: generateHistory(1240, 180),
  },
  {
    id: 'teclado-steelseries-apex-pro',
    name: 'Teclado Mecânico Gamer SteelSeries Apex Pro TKL OmniPoint 2.0 OLED',
    shortName: 'SteelSeries Apex Pro TKL',
    brand: 'SteelSeries',
    category: 'perifericos',
    image: '',
    rating: 4.8,
    reviewCount: 3412,
    aiScore: 94,
    tags: ['Teclado', 'SteelSeries', 'OmniPoint', 'TKL', 'OLED'],
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 1399, pricePix: 1329, priceInstallment: 139.9, installments: 10, freeShipping: true, deliveryDays: 4, url: 'https://www.amazon.com.br/s?k=SteelSeries+Apex+Pro+TKL', available: true, discount: 12 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 1349, pricePix: 1281, priceInstallment: 134.9, installments: 10, freeShipping: true, deliveryDays: 3, url: 'https://lista.mercadolivre.com.br/steelseries-apex-pro-tkl', available: true, discount: 15 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 1299, pricePix: 1234, priceInstallment: 108.25, installments: 12, freeShipping: true, deliveryDays: 5, url: 'https://www.kabum.com.br/busca/steelseries-apex-pro-tkl', available: true, discount: 18 },
    ],
    specs: [
      { label: 'Switches', value: 'OmniPoint 2.0 Ajustáveis' },
      { label: 'Display', value: 'OLED Smart Display Integrado' },
      { label: 'Chassis', value: 'Alumínio de Grau Aeronáutico' },
      { label: 'Formato', value: 'TKL (Tenkeyless)' },
    ],
    priceHistory: generateHistory(1330, 180),
  },
  {
    id: 'teclado-redragon-kumara',
    name: 'Teclado Mecânico Gamer Redragon Kumara K552 RGB Switch Brown ABNT2',
    shortName: 'Redragon Kumara K552 RGB',
    brand: 'Redragon',
    category: 'perifericos',
    image: '',
    rating: 4.7,
    reviewCount: 14210,
    aiScore: 91,
    tags: ['Teclado', 'Redragon', 'Mecânico', 'ABNT2', 'RGB'],
    badge: '⭐ Campeão de Vendas Brasil',
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 249, pricePix: 236, priceInstallment: 24.9, installments: 10, freeShipping: true, deliveryDays: 2, url: 'https://www.amazon.com.br/s?k=Redragon+Kumara+K552+RGB', available: true, discount: 20 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 239, pricePix: 227, priceInstallment: 23.9, installments: 10, freeShipping: true, deliveryDays: 1, url: 'https://lista.mercadolivre.com.br/redragon-kumara-k552', available: true, discount: 25 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 219, pricePix: 208, priceInstallment: 18.25, installments: 12, freeShipping: false, deliveryDays: 3, url: 'https://www.kabum.com.br/busca/redragon-kumara-k552', available: true, discount: 30 },
    ],
    specs: [
      { label: 'Padrão', value: 'ABNT2 Brasileiro com Ç' },
      { label: 'Switches', value: 'Outemu Brown Tátil Silencioso' },
      { label: 'Iluminação', value: 'RGB Chroma com múltiplos modos' },
      { label: 'Construção', value: 'Chassi Reforçado em Metal e ABS' },
    ],
    priceHistory: generateHistory(230, 180),
  },
  {
    id: 'headset-hyperx-cloud-3-wireless',
    name: 'Headset Gamer Sem Fio HyperX Cloud III Wireless 120h Bateria Drivers 53mm',
    shortName: 'HyperX Cloud III Wireless',
    brand: 'HyperX',
    category: 'perifericos',
    image: '',
    rating: 4.8,
    reviewCount: 6812,
    aiScore: 95,
    tags: ['Headset', 'HyperX', 'Wireless', '120h Bateria', 'Gaming'],
    isHot: true,
    badge: '🔋 120 Horas de Bateria',
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 799, pricePix: 759, priceInstallment: 79.9, installments: 10, freeShipping: true, deliveryDays: 3, url: 'https://www.amazon.com.br/s?k=HyperX+Cloud+III+Wireless', available: true, discount: 20 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 769, pricePix: 730, priceInstallment: 76.9, installments: 10, freeShipping: true, deliveryDays: 2, url: 'https://lista.mercadolivre.com.br/hyperx-cloud-iii-wireless', available: true, discount: 23 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 729, pricePix: 692, priceInstallment: 60.75, installments: 12, freeShipping: true, deliveryDays: 4, url: 'https://www.kabum.com.br/busca/hyperx-cloud-iii-wireless', available: true, discount: 28 },
    ],
    specs: [
      { label: 'Bateria', value: 'Até 120 Horas Contínuas' },
      { label: 'Drivers', value: '53mm Angulados Neodímio' },
      { label: 'Áudio Espacial', value: 'DTS Headphone:X Spatial Audio' },
      { label: 'Microfone', value: '10mm com LED Mudo e Pop Filter' },
      { label: 'Conforto', value: 'Espuma Viscoelástica Memory Foam' },
    ],
    priceHistory: generateHistory(750, 180),
  },
  {
    id: 'microfone-shure-sm7b',
    name: 'Microfone Dinâmico Vocal Shure SM7B Cardióide Estúdio Podcast Streaming',
    shortName: 'Shure SM7B Profissional',
    brand: 'Shure',
    category: 'perifericos',
    image: '',
    rating: 4.9,
    reviewCount: 3890,
    aiScore: 93,
    tags: ['Microfone', 'Shure', 'SM7B', 'Streaming', 'Podcast', 'Vocal'],
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 2999, pricePix: 2849, priceInstallment: 299.9, installments: 10, freeShipping: true, deliveryDays: 4, url: 'https://www.amazon.com.br/s?k=Shure+SM7B', available: true, discount: 10 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 2899, pricePix: 2754, priceInstallment: 289.9, installments: 10, freeShipping: true, deliveryDays: 3, url: 'https://lista.mercadolivre.com.br/shure-sm7b', available: true, discount: 14 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 2799, pricePix: 2659, priceInstallment: 233.25, installments: 12, freeShipping: false, deliveryDays: 6, url: 'https://www.kabum.com.br/busca/shure-sm7b', available: true, discount: 18 },
    ],
    specs: [
      { label: 'Padrão Polar', value: 'Cardióide Uniforme' },
      { label: 'Resposta de Frequência', value: '50Hz a 20.000Hz' },
      { label: 'Blindagem', value: 'Eletromagnética contra ruídos de PC' },
      { label: 'Conexão', value: 'XLR de 3 pinos balanceado' },
    ],
    priceHistory: generateHistory(2850, 180),
  },
  {
    id: 'microfone-hyperx-quadcast-s',
    name: 'Microfone Condensador Gamer HyperX QuadCast S RGB USB com Shock Mount',
    shortName: 'HyperX QuadCast S RGB',
    brand: 'HyperX',
    category: 'perifericos',
    image: '',
    rating: 4.8,
    reviewCount: 8432,
    aiScore: 92,
    tags: ['Microfone', 'HyperX', 'QuadCast', 'RGB', 'USB', 'Streaming'],
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 799, pricePix: 759, priceInstallment: 79.9, installments: 10, freeShipping: true, deliveryDays: 3, url: 'https://www.amazon.com.br/s?k=HyperX+QuadCast+S', available: true, discount: 18 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 769, pricePix: 730, priceInstallment: 76.9, installments: 10, freeShipping: true, deliveryDays: 2, url: 'https://lista.mercadolivre.com.br/hyperx-quadcast-s', available: true, discount: 20 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 729, pricePix: 692, priceInstallment: 60.75, installments: 12, freeShipping: true, deliveryDays: 4, url: 'https://www.kabum.com.br/busca/hyperx-quadcast-s', available: true, discount: 25 },
    ],
    specs: [
      { label: 'Padrões Polares', value: 'Estéreo, Omnidirecional, Cardióide, Bidirecional' },
      { label: 'Iluminação', value: 'RGB Dinâmico Personalizável via NGENUITY' },
      { label: 'Acessórios', value: 'Shock Mount Antivibração + Pop Filter Interno' },
      { label: 'Controle', value: 'Sensor Tap-to-Mute com Indicador LED' },
    ],
    priceHistory: generateHistory(750, 180),
  },

  // ── Consoles & Games ────────────────────────────────────
  {
    id: 'ps5-slim-disc',
    name: 'Sony PlayStation 5 Slim com Leitor de Disco 1TB + Controle DualSense',
    shortName: 'PS5 Slim com Leitor 1TB',
    brand: 'Sony',
    category: 'consoles',
    image: '',
    rating: 4.9,
    reviewCount: 15823,
    aiScore: 95,
    tags: ['PS5', 'Console', 'Sony', 'PlayStation', 'Slim'],
    isHot: true,
    badge: '🕹️ Console Mais Vendido',
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 3799, pricePix: 3609, priceInstallment: 379.9, installments: 10, freeShipping: true, deliveryDays: 3, url: 'https://www.amazon.com.br/s?k=PS5+Slim', available: true, discount: 5 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 3699, pricePix: 3514, priceInstallment: 369.9, installments: 10, freeShipping: true, deliveryDays: 2, url: 'https://lista.mercadolivre.com.br/ps5-slim', available: true, discount: 8 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 3999, pricePix: 3799, priceInstallment: 333.25, installments: 12, freeShipping: true, deliveryDays: 5, url: 'https://www.kabum.com.br/busca/ps5-slim', available: true, discount: 3 },
    ],
    specs: [
      { label: 'CPU', value: 'AMD Zen 2 8-Core 3.5GHz' },
      { label: 'GPU', value: 'AMD RDNA2 10.3 TFLOPS' },
      { label: 'SSD', value: '1TB NVMe Ultrarrápido' },
      { label: 'Leitor', value: 'Ultra HD Blu-ray 4K' },
    ],
    priceHistory: generateHistory(3800, 180),
  },
  {
    id: 'steam-deck-oled',
    name: 'Valve Steam Deck OLED 1TB 7.4" HDR 90Hz 1200p PC Gamer Portátil',
    shortName: 'Steam Deck OLED 1TB',
    brand: 'Valve',
    category: 'consoles',
    image: '',
    rating: 4.8,
    reviewCount: 8921,
    aiScore: 94,
    tags: ['Steam Deck', 'Valve', 'PC Portátil', 'OLED', 'Linux'],
    isHot: true,
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 4299, pricePix: 4084, priceInstallment: 429.9, installments: 10, freeShipping: true, deliveryDays: 7, url: 'https://www.amazon.com.br/s?k=Steam+Deck+OLED', available: true, discount: 10 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 4199, pricePix: 3989, priceInstallment: 419.9, installments: 10, freeShipping: true, deliveryDays: 5, url: 'https://lista.mercadolivre.com.br/steam-deck-oled', available: true, discount: 12 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 4399, pricePix: 4179, priceInstallment: 366.58, installments: 12, freeShipping: false, deliveryDays: 10, url: 'https://www.kabum.com.br/busca/steam-deck-oled', available: true, discount: 8 },
    ],
    specs: [
      { label: 'Tela', value: '7.4" OLED HDR 90Hz (1280x800)' },
      { label: 'Armazenamento', value: '1TB NVMe SSD' },
      { label: 'Bateria', value: '50Whr (3 a 12 horas)' },
      { label: 'Wi-Fi', value: 'Wi-Fi 6E Tri-band' },
    ],
    priceHistory: generateHistory(4300, 180),
  },
  {
    id: 'nintendo-switch-oled',
    name: 'Nintendo Switch OLED 64GB Branco + Joy-Con + Dock LAN',
    shortName: 'Nintendo Switch OLED Branco',
    brand: 'Nintendo',
    category: 'consoles',
    image: '',
    rating: 4.8,
    reviewCount: 24531,
    aiScore: 88,
    tags: ['Nintendo', 'Switch', 'OLED', 'Portátil', 'TV'],
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 2199, pricePix: 2089, priceInstallment: 219.9, installments: 10, freeShipping: true, deliveryDays: 3, url: 'https://www.amazon.com.br/s?k=Nintendo+Switch+OLED', available: true, discount: 10 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 2099, pricePix: 1994, priceInstallment: 209.9, installments: 10, freeShipping: true, deliveryDays: 2, url: 'https://lista.mercadolivre.com.br/nintendo-switch-oled', available: true, discount: 14 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 2299, pricePix: 2184, priceInstallment: 191.58, installments: 12, freeShipping: true, deliveryDays: 5, url: 'https://www.kabum.com.br/busca/nintendo-switch-oled', available: true, discount: 8 },
    ],
    specs: [
      { label: 'Tela', value: '7" OLED Cores Vivas' },
      { label: 'Memória', value: '64GB Interno expansível MicroSD' },
      { label: 'Áudio', value: 'Alto-falantes estéreo integrados aprimorados' },
    ],
    priceHistory: generateHistory(2200, 180),
  },

  // ── Smart Home ───────────────────────────────────────────
  {
    id: 'echo-dot-5gen',
    name: 'Amazon Echo Dot 5ª Geração com Relógio LED + Assistente Alexa',
    shortName: 'Echo Dot 5ª Gen com Relógio',
    brand: 'Amazon',
    category: 'smarthome',
    image: '',
    rating: 4.8,
    reviewCount: 21450,
    aiScore: 85,
    tags: ['Smart Home', 'Alexa', 'Echo', 'Speaker', 'Amazon'],
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 349, pricePix: 331, priceInstallment: 34.9, installments: 10, freeShipping: true, deliveryDays: 2, url: 'https://www.amazon.com.br/s?k=Echo+Dot+5a+geracao', available: true, discount: 30 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 379, pricePix: 360, priceInstallment: 37.9, installments: 10, freeShipping: false, deliveryDays: 4, url: 'https://lista.mercadolivre.com.br/echo-dot-5a-geracao', available: true, discount: 25 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 369, pricePix: 350, priceInstallment: 30.75, installments: 12, freeShipping: false, deliveryDays: 7, url: 'https://www.kabum.com.br/busca/echo-dot-5', available: true, discount: 28 },
    ],
    specs: [
      { label: 'Assistente', value: 'Alexa em Português' },
      { label: 'Áudio', value: 'Driver de 1.73" com Graves Mais Potentes' },
      { label: 'Display', value: 'LED com Relógio, Alarmes e Clima' },
    ],
    priceHistory: generateHistory(350, 180),
  },

  // ── Colecionáveis Geek ───────────────────────────────────
  {
    id: 'funko-batman-dark-knight',
    name: 'Funko Pop! Batman The Dark Knight #374 Edição Deluxe Gotham City',
    shortName: 'Funko Pop Batman Dark Knight',
    brand: 'Funko',
    category: 'colecionaveis',
    image: '',
    rating: 4.8,
    reviewCount: 3421,
    aiScore: 82,
    tags: ['Funko Pop', 'Batman', 'DC', 'Colecionável', 'Deluxe'],
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 349, pricePix: 331, priceInstallment: 34.9, installments: 10, freeShipping: true, deliveryDays: 4, url: 'https://www.amazon.com.br/s?k=Funko+Pop+Batman+Dark+Knight', available: true, discount: 15 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 329, pricePix: 312, priceInstallment: 32.9, installments: 10, freeShipping: false, deliveryDays: 5, url: 'https://lista.mercadolivre.com.br/funko-pop-batman-dark-knight', available: true, discount: 20 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 299, pricePix: 284, priceInstallment: 24.92, installments: 12, freeShipping: false, deliveryDays: 7, url: 'https://www.kabum.com.br/busca/funko-batman-dark-knight', available: true, discount: 25 },
    ],
    specs: [
      { label: 'Personagem', value: 'Batman (The Dark Knight)' },
      { label: 'Material', value: 'Vinil Premium de Alta Resistência' },
      { label: 'Altura', value: '15cm com Base Diorama' },
    ],
    priceHistory: generateHistory(330, 180),
  },
  {
    id: 'lego-technic-lamborghini',
    name: 'LEGO Technic Lamborghini Huracán Tecnica 42161 806 Peças Motor V10',
    shortName: 'LEGO Lamborghini Huracán 806 Peças',
    brand: 'LEGO',
    category: 'colecionaveis',
    image: '',
    rating: 4.9,
    reviewCount: 2341,
    aiScore: 85,
    tags: ['LEGO', 'Technic', 'Lamborghini', 'Colecionável', 'Montagem'],
    prices: [
      { marketplace: 'amazon', name: 'Amazon Brasil', price: 599, pricePix: 569, priceInstallment: 59.9, installments: 10, freeShipping: true, deliveryDays: 4, url: 'https://www.amazon.com.br/s?k=LEGO+Technic+Lamborghini+42161', available: true, discount: 20 },
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price: 579, pricePix: 550, priceInstallment: 57.9, installments: 10, freeShipping: true, deliveryDays: 3, url: 'https://lista.mercadolivre.com.br/lego-technic-lamborghini-42161', available: true, discount: 22 },
      { marketplace: 'kabum', name: 'KaBuM!', price: 549, pricePix: 521, priceInstallment: 45.75, installments: 12, freeShipping: false, deliveryDays: 7, url: 'https://www.kabum.com.br/busca/lego-technic-lamborghini', available: true, discount: 25 },
    ],
    specs: [
      { label: 'Peças', value: '806 Peças' },
      { label: 'Escala', value: '1:14 com Motor V10 com Pistões Móveis' },
      { label: 'Direção', value: 'Funcional com Abertura de Portas' },
    ],
    priceHistory: generateHistory(580, 180),
  },
];

// Busca local por termo livre
export function searchLocalCatalog(query: string): Product[] {
  if (!query.trim()) return CATALOG;
  const terms = query.toLowerCase().split(' ').filter(Boolean);
  return CATALOG.filter(p =>
    terms.some(t =>
      p.name.toLowerCase().includes(t) ||
      p.shortName.toLowerCase().includes(t) ||
      p.brand.toLowerCase().includes(t) ||
      p.category.toLowerCase().includes(t) ||
      p.tags.some(tag => tag.toLowerCase().includes(t))
    )
  );
}

// Gera produto sintético coerente para qualquer termo livre
export function generateDynamicProduct(query: string, index: number): Product {
  const basePrice = 300 + Math.random() * 3200;
  const discount = Math.floor(Math.random() * 30) + 5;
  const pix = Math.round(basePrice * 0.95);
  const ml: Product['prices'][number] = {
    marketplace: 'mercadolivre',
    name: 'Mercado Livre',
    price: Math.round(basePrice),
    pricePix: pix,
    priceInstallment: Math.round(basePrice / 10),
    installments: 10,
    freeShipping: Math.random() > 0.3,
    deliveryDays: Math.floor(Math.random() * 5) + 1,
    url: `https://lista.mercadolivre.com.br/${encodeURIComponent(query)}`,
    available: true,
    discount,
  };
  const amazon: Product['prices'][number] = {
    ...ml,
    marketplace: 'amazon',
    name: 'Amazon Brasil',
    price: Math.round(basePrice * (1 + (Math.random() - 0.4) * 0.1)),
    url: `https://www.amazon.com.br/s?k=${encodeURIComponent(query)}`,
  };
  amazon.pricePix = Math.round(amazon.price * 0.95);
  amazon.priceInstallment = Math.round(amazon.price / 10);
  const kabum: Product['prices'][number] = {
    ...ml,
    marketplace: 'kabum',
    name: 'KaBuM!',
    price: Math.round(basePrice * (1 + (Math.random() - 0.4) * 0.1)),
    url: `https://www.kabum.com.br/busca/${encodeURIComponent(query)}`,
  };
  kabum.pricePix = Math.round(kabum.price * 0.95);
  kabum.priceInstallment = Math.round(kabum.price / 12);
  kabum.installments = 12;

  // Categoria inteligente
  const qLower = query.toLowerCase();
  const category = qLower.includes('mouse') || qLower.includes('teclado') || qLower.includes('fone') || qLower.includes('headset')
    ? 'perifericos'
    : qLower.includes('ps5') || qLower.includes('xbox') || qLower.includes('switch') || qLower.includes('console')
      ? 'consoles'
      : qLower.includes('alexa') || qLower.includes('smart') || qLower.includes('casa')
        ? 'smarthome'
        : qLower.includes('funko') || qLower.includes('lego') || qLower.includes('figure')
          ? 'colecionaveis'
          : 'hardware';

  return {
    id: `dyn-${query.toLowerCase().replace(/\s+/g, '-')}-${index}`,
    name: `${query.toUpperCase()} - Oferta Verificada ${index + 1}`,
    shortName: `${query} (${index + 1})`,
    brand: 'Original',
    category,
    image: '',
    rating: parseFloat((4.3 + Math.random() * 0.7).toFixed(1)),
    reviewCount: Math.floor(Math.random() * 2500) + 120,
    aiScore: Math.floor(Math.random() * 30) + 70,
    tags: [query, category],
    prices: [amazon, ml, kabum],
    specs: [
      { label: 'Produto', value: query },
      { label: 'Garantia', value: '12 meses do Fabricante' },
      { label: 'Condição', value: 'Novo, Lacrado com Nota Fiscal' },
    ],
    priceHistory: generateHistory(basePrice, 180),
  };
}
