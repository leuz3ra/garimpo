import fs from 'fs';
import path from 'path';

async function downloadFile(url, dest) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) {
      console.log('FAIL', res.status, url);
      return false;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(dest, buf);
    console.log(`[OK] Saved ${path.basename(dest)} (${(buf.length / 1024).toFixed(1)} KB)`);
    return true;
  } catch (e) {
    console.log('ERR', url, e.message);
    return false;
  }
}

async function getImagesFromPage(pageId) {
  const res = await fetch(`https://pngimg.com/image/${pageId}`, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  const html = await res.text();
  const pngs = [...html.matchAll(/\/uploads\/[^\s"']+\.png/g)].map(m => 'https://pngimg.com' + m[0]);
  return [...new Set(pngs)].filter(p => !p.includes('/small/'));
}

async function main() {
  const mice = await getImagesFromPage(7673);
  console.log('Mice found:', mice.length);

  const keyboards = await getImagesFromPage(5856);
  console.log('Keyboards found:', keyboards.length);

  const headphones = await getImagesFromPage(101968);
  console.log('Headphones found:', headphones.length);

  const mics = await getImagesFromPage(7922);
  console.log('Mics found:', mics.length);

  const cpus = await getImagesFromPage(22);
  console.log('CPUs found:', cpus.length);

  const gamepads = await getImagesFromPage(77);
  console.log('Gamepads found:', gamepads.length);

  // Download key items
  if (mice[0]) await downloadFile(mice[0], './public/products/mouse-superlight.png');
  if (mice[1]) await downloadFile(mice[1], './public/products/mouse-viper.png');

  if (keyboards[0]) await downloadFile(keyboards[0], './public/products/teclado-wooting.png');
  if (keyboards[1]) await downloadFile(keyboards[1], './public/products/teclado-apex.png');
  if (keyboards[2]) await downloadFile(keyboards[2], './public/products/teclado-kumara.png');

  if (headphones[0]) await downloadFile(headphones[0], './public/products/headset-cloud3.png');
  if (headphones[1]) await downloadFile(headphones[1], './public/products/headset-pulse.png');

  if (mics[0]) await downloadFile(mics[0], './public/products/microfone-shure.png');
  if (mics[1]) await downloadFile(mics[1], './public/products/microfone-quadcast.png');

  if (cpus[0]) await downloadFile(cpus[0], './public/products/ryzen-7800x3d.png');
  if (cpus[1]) await downloadFile(cpus[1], './public/products/intel-14900k.png');

  if (gamepads[0]) await downloadFile(gamepads[0], './public/products/gamepad-dualsense.png');
  if (gamepads[1]) await downloadFile(gamepads[1], './public/products/gamepad-xbox.png');
}

main();
