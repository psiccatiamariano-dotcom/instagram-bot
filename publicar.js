import fetch from 'node-fetch';

const {
  META_ACCESS_TOKEN,
  INSTAGRAM_BUSINESS_ID,
  IMAGE_URL,
  CAPTION,
  IMAGE_URLS, // para carrossel, separadas por vírgula
} = process.env;

if (!META_ACCESS_TOKEN || !INSTAGRAM_BUSINESS_ID) {
  console.error('Faltam credenciais: META_ACCESS_TOKEN e INSTAGRAM_BUSINESS_ID são obrigatórios');
  process.exit(1);
}

const BASE = `https://graph.facebook.com/v19.0/${INSTAGRAM_BUSINESS_ID}`;

async function publicarPost() {
  const container = await fetch(`${BASE}/media`, {
    method: 'POST',
    body: new URLSearchParams({ image_url: IMAGE_URL, caption: CAPTION, access_token: META_ACCESS_TOKEN }),
  }).then(r => r.json());

  if (container.error) throw new Error(container.error.message);
  await new Promise(r => setTimeout(r, 5000));

  const resultado = await fetch(`${BASE}/media_publish`, {
    method: 'POST',
    body: new URLSearchParams({ creation_id: container.id, access_token: META_ACCESS_TOKEN }),
  }).then(r => r.json());

  if (resultado.error) throw new Error(resultado.error.message);
  console.log('Publicado com sucesso! ID:', resultado.id);
}

async function publicarCarrossel() {
  const urls = IMAGE_URLS.split(',').map(u => u.trim());
  const itemIds = [];

  for (const url of urls) {
    const item = await fetch(`${BASE}/media`, {
      method: 'POST',
      body: new URLSearchParams({ image_url: url, is_carousel_item: 'true', access_token: META_ACCESS_TOKEN }),
    }).then(r => r.json());

    if (item.error) throw new Error(item.error.message);
    itemIds.push(item.id);
  }

  const carrossel = await fetch(`${BASE}/media`, {
    method: 'POST',
    body: new URLSearchParams({ media_type: 'CAROUSEL', children: itemIds.join(','), caption: CAPTION, access_token: META_ACCESS_TOKEN }),
  }).then(r => r.json());

  if (carrossel.error) throw new Error(carrossel.error.message);
  await new Promise(r => setTimeout(r, 5000));

  const resultado = await fetch(`${BASE}/media_publish`, {
    method: 'POST',
    body: new URLSearchParams({ creation_id: carrossel.id, access_token: META_ACCESS_TOKEN }),
  }).then(r => r.json());

  if (resultado.error) throw new Error(resultado.error.message);
  console.log('Carrossel publicado com sucesso! ID:', resultado.id);
}

if (IMAGE_URLS) {
  publicarCarrossel().catch(e => { console.error(e.message); process.exit(1); });
} else if (IMAGE_URL) {
  publicarPost().catch(e => { console.error(e.message); process.exit(1); });
} else {
  console.error('Falta IMAGE_URL (post) ou IMAGE_URLS (carrossel)');
  process.exit(1);
}
