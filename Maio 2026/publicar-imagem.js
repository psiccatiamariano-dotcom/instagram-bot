import 'dotenv/config';
import fetch from 'node-fetch';

const { META_ACCESS_TOKEN, INSTAGRAM_BUSINESS_ID, FB_PAGE_TOKEN, FACEBOOK_PAGE_ID } = process.env;
const BASE = `https://graph.facebook.com/v19.0/${INSTAGRAM_BUSINESS_ID}`;
const FB_BASE = `https://graph.facebook.com/v19.0/${FACEBOOK_PAGE_ID}`;

const imagens = [
  {
    nome: 'A tua mente merece cuidado profissional',
    slides: [
      'https://lh3.googleusercontent.com/d/1Ww4qdJWzsurDrf-inP-Az_Tmg3Le0F-e',
      'https://lh3.googleusercontent.com/d/1zvc86DBtRrg2cXtuVz0ik-ziV-BOf7hh',
      'https://lh3.googleusercontent.com/d/1sS21Y4y7ZdmES72EZ631cahANScX4K0R',
    ],
    caption: `1 em cada 4 pessoas terá um problema de saúde mental ao longo da vida. 🧠

A OMS estima que 970 milhões de pessoas vivem com algum transtorno mental — e a maioria nunca recebe ajuda.

A tua mente também merece cuidado. Pedir ajuda é um ato de coragem, não de fraqueza.

🔬 OMS — World Mental Health Report, 2022

📩 Tens dúvidas sobre como funciona uma consulta? Pergunta-me aqui nos comentários 👇

#saudemental #psicologia #psicologaportugal #catiamarianopsicologa #tcc #terapia #consultaspsicologia #autocuidado #bemestar #saude #mente #ansiedade`,
  },
  {
    nome: 'Não sou suficiente não é um facto',
    slides: [
      'https://lh3.googleusercontent.com/d/164nRRuxtmuApkBKZyn1gUDaD-azlZWzA',
      'https://lh3.googleusercontent.com/d/1hDVJRbUvDzBijc-6YE2ctHOZh4ELXe_U',
      'https://lh3.googleusercontent.com/d/1dVzREA8EcqqcjqvNkV7c72wUzhoCdDbC',
    ],
    caption: `"Não sou suficiente."

Já te disseste isto hoje? 💭

A autocrítica elevada aumenta 2-3x o risco de depressão e ansiedade — mas este pensamento não é um facto. É um pensamento automático. E pode mudar.

🔬 A Terapia Cognitivo-Comportamental demonstrou que reestruturar pensamentos automáticos negativos reduz significativamente os sintomas depressivos.
Aaron T. Beck · Cuijpers et al., 2019

Quantas vezes te dizes isto hoje? Escreve nos comentários — sem julgamentos 👇

#autoestima #pensamentosautomaticos #tcc #psicologia #saudemental #psicologaportugal #catiamarianopsicologa #autocritica #crescimentopessoal #bemestar #terapia #saude`,
  },
  {
    nome: 'Como estás, realmente',
    slides: [
      'https://lh3.googleusercontent.com/d/1hye6d2mKDjUWuvQ05t2HLC8swSlRsVBG',
      'https://lh3.googleusercontent.com/d/1IcnOUXpjdBAYDfX2BKG4cvFsq9jvlaWz',
      'https://lh3.googleusercontent.com/d/1Uby3-CkodxR4HVExSIHNHhwN8ExehEgt',
    ],
    caption: `Como estás, realmente? 💙

Não o "estou bem" automático.

Auto-reflexão diária de apenas 15 minutos aumenta a inteligência emocional e reduz o stress em 23%.

O check-in emocional regular ativa o córtex pré-frontal — melhorando a tua regulação emocional e capacidade de tomar decisões.

🔬 Harvard Business Review · Eurich, T. — Insight, 2018

O que surge quando te perguntas isto honestamente? Conta-me aqui 👇

#inteligenciaemocional #checkemocional #psicologia #saudemental #psicologaportugal #catiamarianopsicologa #autocuidado #mindfulness #bemestar #regulacaoemocional #tcc #saude`,
  },
  {
    nome: 'Obrigada por fazeres parte desta comunidade',
    slides: [
      'https://lh3.googleusercontent.com/d/1Chv7hPzeoQR6dtJbsHZFb6QpoeFzLsz9',
      'https://lh3.googleusercontent.com/d/1hzSZhNavDTIeQ7cdGYMKSjrnZihQxYTX',
      'https://lh3.googleusercontent.com/d/16vEb02Gtp2GlgEGzmn-oYAK42n2Ld-KZ',
    ],
    caption: `Obrigada por fazeres parte desta comunidade. 💙

Um mês de aprendizagens, reflexões e partilhas.

🔬 A ciência confirma: fazer parte de uma comunidade de apoio reduz o risco de depressão em 45% e aumenta a longevidade.

Sentirmo-nos parte de algo ativa os mesmos circuitos de recompensa que a alimentação e o sono.
Holt-Lunstad, J. — Social Relationships & Mortality · PLOS Medicine, 2010

Qual foi o teu maior aprendizado este mês? Conta-me aqui 👇

#comunidade #gratidao #psicologia #saudemental #psicologaportugal #catiamarianopsicologa #autocuidado #bemestar #tcc #maio2026 #saude #crescimentopessoal`,
  },
];

const indice = parseInt(process.argv[2]);
if (isNaN(indice) || indice < 0 || indice >= imagens.length) {
  console.error('Uso: node publicar-imagem.js <0-3>');
  process.exit(1);
}

const img = imagens[indice];
console.log(`🖼️ A publicar post ${indice}: "${img.nome}" (${img.slides.length} imagens)...`);

// 1. Criar container para cada slide
const itemIds = [];
for (let i = 0; i < img.slides.length; i++) {
  console.log(`  📷 A criar slide ${i + 1}/${img.slides.length}...`);
  const item = await fetch(`${BASE}/media`, {
    method: 'POST',
    body: new URLSearchParams({
      image_url: img.slides[i],
      is_carousel_item: 'true',
      access_token: META_ACCESS_TOKEN,
    }),
  }).then(r => r.json());

  if (item.error) {
    console.error(`  ❌ Erro no slide ${i + 1}:`, item.error.message);
    process.exit(1);
  }
  itemIds.push(item.id);
  console.log(`  ✅ Slide ${i + 1} criado: ${item.id}`);
  await new Promise(r => setTimeout(r, 2000));
}

// 2. Criar container do carrossel
console.log('\n📦 A criar container do carrossel...');
const carrossel = await fetch(`${BASE}/media`, {
  method: 'POST',
  body: new URLSearchParams({
    media_type: 'CAROUSEL',
    children: itemIds.join(','),
    caption: img.caption,
    access_token: META_ACCESS_TOKEN,
  }),
}).then(r => r.json());

if (carrossel.error) {
  console.error('❌ Erro ao criar carrossel:', carrossel.error.message);
  process.exit(1);
}
console.log('✅ Container do carrossel criado:', carrossel.id);

// 3. Aguardar processamento
console.log('⏳ A aguardar processamento...');
await new Promise(r => setTimeout(r, 5000));

// 4. Publicar
console.log('📤 A publicar...');
const resultado = await fetch(`${BASE}/media_publish`, {
  method: 'POST',
  body: new URLSearchParams({
    creation_id: carrossel.id,
    access_token: META_ACCESS_TOKEN,
  }),
}).then(r => r.json());

if (resultado.error) {
  console.error('❌ Erro ao publicar:', resultado.error.message);
  process.exit(1);
}

console.log(`\n✅ Instagram publicado! ID: ${resultado.id}`);

// 5. Publicar no Facebook
console.log('\n📘 A publicar no Facebook...');
const fotoIds = [];
for (let i = 0; i < img.slides.length; i++) {
  const foto = await fetch(`${FB_BASE}/photos`, {
    method: 'POST',
    body: new URLSearchParams({
      url: img.slides[i],
      published: 'false',
      access_token: FB_PAGE_TOKEN,
    }),
  }).then(r => r.json());
  if (foto.error) {
    console.error(`  ❌ Erro foto FB ${i + 1}:`, foto.error.message);
  } else {
    fotoIds.push(foto.id);
    console.log(`  ✅ Foto FB ${i + 1} carregada: ${foto.id}`);
  }
  await new Promise(r => setTimeout(r, 1000));
}

const attachedMedia = fotoIds.map(id => JSON.stringify({ media_fbid: id }));
const fbPost = await fetch(`${FB_BASE}/feed`, {
  method: 'POST',
  body: new URLSearchParams({
    message: img.caption,
    attached_media: `[${attachedMedia.join(',')}]`,
    access_token: FB_PAGE_TOKEN,
  }),
}).then(r => r.json());

if (fbPost.error) {
  console.error('❌ Erro ao publicar no Facebook:', fbPost.error.message);
} else {
  console.log(`✅ Facebook publicado! ID: ${fbPost.id}`);
}

console.log('\n🎉 Publicado no Instagram e no Facebook!');
