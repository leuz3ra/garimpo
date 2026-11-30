const urls = [
  // KaBuM
  'https://images.kabum.com.br/produtos/fotos/471926/mouse-sem-fio-gamer-logitech-g-pro-x-superlight-2-preto_1694784918_g.jpg',
  'https://images.kabum.com.br/produtos/fotos/509378/placa-de-video-rtx-4070-super-1-click-oc-2x-galax-nvidia-geforce-12gb-gddr6x-dlss-3-ray-tracing-47som7md9psu_1705494488_g.jpg',
  'https://images.kabum.com.br/produtos/fotos/432364/processador-amd-ryzen-7-7800x3d-5-0ghz-max-turbo-cache-104mb-am5-8-nucleos-16-threads-video-integrado-100-100000910wof_1680614838_g.jpg',
  'https://images.kabum.com.br/produtos/fotos/493114/console-playstation-5-slim-edicao-digital-com-2-jogos-retorno-e-ratchet-clank_1700683074_g.jpg',
  'https://images.kabum.com.br/produtos/fotos/475474/headset-gamer-sem-fio-hyperx-cloud-iii-wireless-drivers-53mm-preto-e-vermelho-77z45aa_1692881180_g.jpg',
  'https://images.kabum.com.br/produtos/fotos/115040/microfone-gamer-hyperx-quadcast-s-antivibracao-rgb-led-usb-compativel-com-pc-ps4-e-mac-hmiq1s-xx-rg-g_1603719889_g.jpg'
];

for (const u of urls) {
  try {
    const res = await fetch(u, { method: 'HEAD' });
    console.log(res.status, u.split('/').pop());
  } catch (e) {
    console.log('ERR', e.message);
  }
}
