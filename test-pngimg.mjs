async function testPngImg() {
  const urls = [
    'https://pngimg.com/uploads/computer_mouse/computer_mouse_PNG7673.png',
    'https://pngimg.com/uploads/headphones/headphones_PNG101968.png',
    'https://pngimg.com/uploads/keyboard/keyboard_PNG5856.png',
    'https://pngimg.com/uploads/graphic_card/graphic_card_PNG80.png',
    'https://pngimg.com/uploads/cpu/cpu_PNG22.png',
    'https://pngimg.com/uploads/gamepad/gamepad_PNG77.png',
    'https://pngimg.com/uploads/microphone/microphone_PNG7922.png'
  ];

  for (const u of urls) {
    try {
      const res = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      console.log(res.status, u.split('/').pop(), res.headers.get('content-type'), res.headers.get('content-length'));
    } catch (e) {
      console.log('ERR', e.message);
    }
  }
}

testPngImg();
