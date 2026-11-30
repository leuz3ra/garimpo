async function testMLHTML(term) {
  const url = `https://lista.mercadolivre.com.br/${encodeURIComponent(term)}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml',
      'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7'
    }
  });
  console.log('Status:', res.status);
  const html = await res.text();
  console.log('Len:', html.length);
  // Match product image webp
  const matches = [...html.matchAll(/https:\/\/http2\.mlstatic\.com\/D_NQ_NP_[^"'\s]+\.webp/g)].map(m => m[0]);
  console.log('Matches:', matches.slice(0, 5));
}

testMLHTML('mouse-logitech-g-pro-x-superlight-2');
