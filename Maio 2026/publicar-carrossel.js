import 'dotenv/config';
import fetch from 'node-fetch';

const { META_ACCESS_TOKEN, INSTAGRAM_BUSINESS_ID, FB_PAGE_TOKEN, FACEBOOK_PAGE_ID } = process.env;
const BASE = `https://graph.facebook.com/v19.0/${INSTAGRAM_BUSINESS_ID}`;
const FB_BASE = `https://graph.facebook.com/v19.0/${FACEBOOK_PAGE_ID}`;

const carrosseis = [
  {
    nome: '5 sinais de ansiedade',
    slides: [
      'https://lh3.googleusercontent.com/d/1gAkCyfPSOJlZeMVVdDra90LvyLm1xD0Y',
      'https://lh3.googleusercontent.com/d/1jQqKWkU1OWwiN8VHLx52TKNSXpUeUKjh',
      'https://lh3.googleusercontent.com/d/1Z7r1Cd_xDoVkAcJUD5PsH_WQDlFoELZF',
      'https://lh3.googleusercontent.com/d/1Jf3lj4oRJ3xq8dcKttHVELMMf-zRco6N',
    ],
    caption: `76% das pessoas com ansiedade não reconhecem os sintomas físicos como sendo ansiedade. 🧠

O teu corpo fala — estás a ouvir?

Slide 1 → Tensão muscular constante sem razão aparente
Slide 2 → Problemas digestivos frequentes (estômago, intestino)
Slide 3 → Insónia ou sono agitado
Slide 4 → Irritabilidade desproporcional

🔬 Fonte: American Psychological Association — Anxiety Disorders, 2023

Identificas-te com algum? Conta-me nos comentários 👇

💙 Partilha com alguém que precisa de ver isto.

#ansiedade #saudemental #psicologia #sinaisdeansiedade #autocuidado #psicologaportugal #catiamarianopsicologa #tcc #bemestar #saúde #mente #corpo`,
  },
  {
    nome: '3 padrões que destroem relacionamentos',
    slides: [
      'https://lh3.googleusercontent.com/d/1WdZt2yQ-MRPsL2tM1ZfgWysLEwYX5PDG',
      'https://lh3.googleusercontent.com/d/1sc-rRUruD-HNLJS3LSAut8F41Uxqqy_x',
      'https://lh3.googleusercontent.com/d/1wPGFZirMYOMkKFVeRhVOUOmADmXB8N9W',
      'https://lh3.googleusercontent.com/d/19NeVQnSc9z1uJMbw1agk8A-YMajh1F4I',
    ],
    caption: `O Instituto Gottman prevê divórcio com 93% de precisão ao identificar apenas 4 padrões de comunicação. ❤️‍🩹

Slide 1 → Crítica: atacar o caráter em vez do comportamento
Slide 2 → Desprezo: sarcasmo, olhos revirados, humilhação
Slide 3 → Atitude defensiva: nunca aceitar responsabilidade
Slide 4 → Distância emocional: fechar-se completamente

🔬 Gottman Institute — Seven Principles for Making Marriage Work, 2015

Reconheces algum na tua relação? Sem julgamentos aqui 👇

💌 Partilha com o teu parceiro/a.

#relacionamentos #comunicacao #terapiafamiliar #casais #psicologia #saudemental #psicologaportugal #catiamarianopsicologa #gottman #amor #familia`,
  },
  {
    nome: '6 sinais de que podes beneficiar de terapia',
    slides: [
      'https://lh3.googleusercontent.com/d/1IilYZf-Dq4bFoVeUTuwIAfgSroVFTAoa',
      'https://lh3.googleusercontent.com/d/1PZx8RA12-Bsgkm9govn6uYdvoNhezyVR',
      'https://lh3.googleusercontent.com/d/1i5jMEipRKB2xBwpuMASws1ajTbwkmoYd',
      'https://lh3.googleusercontent.com/d/1kWdTrXRR1ul8qAX9CBhxW_VejBxdwtWF',
    ],
    caption: `A psicoterapia é eficaz para 75% das pessoas que a experimentam — e não precisas de estar em crise para começar. 💙

Slide 1 → Sentes que as mesmas situações se repetem
Slide 2 → As emoções parecem maiores do que consegues gerir
Slide 3 → Tens dificuldade em dormir ou relaxar
Slide 4 → Queres crescer e conhecer-te melhor

🔬 APA Division 12 · Shedler, J., American Psychologist, 2010

Tens dúvidas sobre como funciona? Pergunta aqui 👇

#terapia #psicologia #saudemental #quandoiraterapeuta #autocuidado #psicologaportugal #catiamarianopsicologa #tcc #consultaspsicologia #crescimentopessoal`,
  },
  {
    nome: 'Dizer não é saúde mental',
    slides: [
      'https://lh3.googleusercontent.com/d/1BpGAgJNHsclLjrUy3e7ksFoo8j6s927y',
      'https://lh3.googleusercontent.com/d/1gs239NQqMmVcSaBr6sr6wDCckE_VfhG1',
      'https://lh3.googleusercontent.com/d/1vf4gqdwgfl4W0N-5GcBrp9S_Er2dC0f-',
      'https://lh3.googleusercontent.com/d/1DvV6zAHttK0D7qJz1hMOyN9x1VLtyY7j',
    ],
    caption: `Limites saudáveis reduzem o burnout em 60% — e dizer "não" é um ato de amor próprio, não de egoísmo. 💪

Slide 1 → Identifica onde te sentes esgotada
Slide 2 → Reconhece que os teus limites são válidos
Slide 3 → Comunica de forma clara e sem justificações excessivas
Slide 4 → Mantém o limite mesmo sob pressão

🔬 Deci & Ryan — Self-Determination Theory, 2000 · Brown, B., Daring Greatly, 2012

Qual é o limite mais difícil de estabeleceres? 👇

#limites #limitessaudaveis #autorespeito #psicologia #saudemental #naoedizer #psicologaportugal #catiamarianopsicologa #burnout #autocuidado #bemestar`,
  },
];

const indice = parseInt(process.argv[2]);
if (isNaN(indice) || indice < 0 || indice >= carrosseis.length) {
  console.error('Uso: node publicar-carrossel.js <0-3>');
  process.exit(1);
}

const c = carrosseis[indice];
console.log(`📸 A publicar Carrossel ${indice}: "${c.nome}"...`);

// 1. Criar container para cada slide
const itemIds = [];
for (let i = 0; i < c.slides.length; i++) {
  console.log(`  📷 A criar slide ${i + 1}/${c.slides.length}...`);
  const item = await fetch(`${BASE}/media`, {
    method: 'POST',
    body: new URLSearchParams({
      image_url: c.slides[i],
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
    caption: c.caption,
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
for (let i = 0; i < c.slides.length; i++) {
  const foto = await fetch(`${FB_BASE}/photos`, {
    method: 'POST',
    body: new URLSearchParams({
      url: c.slides[i],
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
    message: c.caption,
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
