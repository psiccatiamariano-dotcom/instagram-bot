import 'dotenv/config';
import fetch from 'node-fetch';

const { META_ACCESS_TOKEN, INSTAGRAM_BUSINESS_ID, FB_PAGE_TOKEN, FACEBOOK_PAGE_ID } = process.env;
const BASE = `https://graph.facebook.com/v19.0/${INSTAGRAM_BUSINESS_ID}`;
const FB_BASE = `https://graph.facebook.com/v19.0/${FACEBOOK_PAGE_ID}`;

const URL = id => `https://lh3.googleusercontent.com/d/${id}`;

const carrosseis = [
  {
    nome: '04/06 Perturbações Alimentares — 5 sinais',
    slides: [
      URL('1DMA2c3mJZjD5HQSPnrBWNSLuw0l0wGsH'),
      URL('1fMifO1uomWzgfv_j88DxsRJVq0ERKSJ-'),
      URL('1vd5nVd5PJ-c15IfrREqOGXzERwMzhlni'),
    ],
    caption: `A pressão do "corpo de verão" faz 3 em cada 10 mulheres desenvolverem comportamentos alimentares problemáticos. 🍽️

E não precisas de ter anorexia ou bulimia para estares em sofrimento.

Slide 1 → Contas calorias/macros obsessivamente
Slide 2 → Sentes culpa depois de comer
Slide 3 → Compensas refeições com exercício excessivo
Slide 4 → Pesas-te várias vezes por dia
Slide 5 → A tua autoestima depende do número na balança

🔬 Binge eating é a perturbação alimentar mais prevalente (4,6% da população geral) e aumenta significativamente em períodos de pressão corporal.
APA — DSM-5-TR, 2022 · Hudson et al., Biological Psychiatry, 2007

Se te identificas com 2 ou mais, não estás sozinha.
É possível construir uma relação saudável com a comida — e começa com um passo.

📩 Marca a tua consulta em www.catiamarianopsicologa.com
(Link na bio 👆)

Guarda este post se precisares 🔖
Partilha com alguém que precisa de ver isto 💙

#perturbacaoalimentar #bingeeating #corpodeverao #autoestima #psicologia #saudemental #catiamarianopsicologa #psicologaportugal #amorproprio #tcc #alimentacao #mulher`,
  },
  {
    nome: '11/06 Conversão direta — 4 perguntas antes de marcares terapia',
    slides: [
      URL('1BAhzDrCoeaiQXOgJjCu4TkX2y9a7XsG9'),
      URL('1DN30TGJCTTMYz49uDMqFNyqQ_J7ib2g0'),
      URL('1zZv8XmZFsGBDHCW4cpJskNl6K4ay2VrK'),
    ],
    caption: `"Será que preciso mesmo de terapia?"

Se já te fizeste esta pergunta, este post é para ti. 💭

Slide 1 → Sentes que as mesmas situações se repetem e não sabes porquê?
Slide 2 → As emoções parecem maiores do que consegues gerir sozinha?
Slide 3 → Queres compreender-te melhor e crescer como pessoa?
Slide 4 → Tens padrões nas relações que não consegues mudar?

Se respondeste SIM a pelo menos uma — a terapia pode ser o espaço certo para ti.

🔬 A psicoterapia é eficaz para 75% das pessoas que a experimentam.
Shedler, J., American Psychologist, 2010

Não precisas de estar "mal" para começar. Precisas só de querer crescer.

💙 Na minha consulta:
✓ Primeira conversa sem compromisso
✓ Modalidade online ou presencial
✓ TCC e terapia familiar

📩 Marca a tua em www.catiamarianopsicologa.com
(Link na bio 👆)

Tens dúvidas? Pergunta aqui 👇

#terapia #psicologia #saudemental #catiamarianopsicologa #psicologaportugal #tcc #consultaspsicologia #crescimentopessoal #autoconhecimento #primeiraconsulta`,
  },
  {
    nome: '18/06 Relações tóxicas — Como reconhecer',
    slides: [
      URL('1jbUXuRVEZVp_vxviN4B83iK7W64MwS7f'),
      URL('1Q3GQHd4uRqV9TuSwcllo1rmnnMil3O7z'),
      URL('1ks7unNdvAvG5btvJEegU3-GsJzo1wy_E'),
    ],
    caption: `Nem todas as relações tóxicas gritam. Algumas sussurram. 💔

E precisamente por serem subtis, são as mais difíceis de identificar.

Slide 1 → Sentes que andas sempre em "modo alerta" perto dele/dela
Slide 2 → Duvidas das tuas próprias perceções (gaslighting)
Slide 3 → Pedes desculpa por coisas que nem são tuas
Slide 4 → A tua autoestima caiu desde que estão juntos
Slide 5 → Minimizas os teus problemas porque "há piores"
Slide 6 → Sentes-te mais sozinha ao lado dele/dela do que sem

🔬 Relações tóxicas aumentam em 3x o risco de depressão e ansiedade crónica.
Whisman & Uebelacker, Journal of Family Psychology, 2006

Reconhecer é o primeiro passo. Mas não tens de o dar sozinha.

💙 Na consulta trabalhamos:
✓ Reconstrução de autoestima
✓ Padrões de vinculação
✓ Comunicação assertiva

📩 Marca a tua em www.catiamarianopsicologa.com

Reconheces algum destes? Conta-me nos comentários 👇 (sem julgamentos)

#relacoestoxicas #relacionamentos #gaslighting #psicologia #saudemental #catiamarianopsicologa #psicologaportugal #autoestima #amor #terapia #mulher #vinculacao`,
  },
  {
    nome: '25/06 Burnout — 6 sinais de férias mentais',
    slides: [
      URL('1PnSwK4BhVqb9Y_p8tPsEIm-oG_9Jb4yo'),
      URL('1yqPBKaJ0PCxGqERtkxo2NYowJovoIVTE'),
      URL('1ylciiK2dgA3-ZdIC2FSGIBV_Jv3-zwuX'),
    ],
    caption: `Não é só cansaço. Pode ser burnout. ⚠️

68% dos portugueses reportam sinais de esgotamento — e a maioria pensa que "é normal".

Slide 1 → Acordas cansada mesmo depois de dormires bem
Slide 2 → Sentes-te emocionalmente "vazia" mesmo nas coisas que antes te davam prazer
Slide 3 → Ficas irritada por coisas pequenas (trânsito, fila, ruído)
Slide 4 → Perdeste foco e memória no trabalho
Slide 5 → O teu corpo dói sem razão aparente
Slide 6 → Sentes que só queres fugir de tudo

🔬 Burnout é agora reconhecido pela OMS como um fenómeno ocupacional com impacto clínico significativo.
OMS — CID-11, 2019 · Maslach & Leiter, World Psychiatry, 2016

Ignorar isto não faz desaparecer. Cria depressão, ansiedade e problemas físicos.

💙 Na consulta trabalhamos:
✓ Identificar o teu ponto de rutura
✓ Estabelecer limites saudáveis
✓ Reconstruir energia emocional

📩 Agenda em www.catiamarianopsicologa.com

Quantos te identificam? 👇

#burnout #esgotamento #saudemental #psicologia #catiamarianopsicologa #psicologaportugal #tcc #trabalho #bemestar #cansaço #limites #autocuidado`,
  },
];

const indice = parseInt(process.argv[2]);
if (isNaN(indice) || indice < 0 || indice >= carrosseis.length) {
  console.error(`Uso: node publicar-carrossel.js <0-${carrosseis.length - 1}>`);
  process.exit(1);
}

const c = carrosseis[indice];
console.log(`📚 A publicar carrossel ${indice}: "${c.nome}"...`);

const itemIds = [];
for (let i = 0; i < c.slides.length; i++) {
  console.log(`  📷 Slide ${i + 1}/${c.slides.length}...`);
  const item = await fetch(`${BASE}/media`, {
    method: 'POST',
    body: new URLSearchParams({
      image_url: c.slides[i],
      is_carousel_item: 'true',
      access_token: META_ACCESS_TOKEN,
    }),
  }).then(r => r.json());

  if (item.error) {
    console.error(`  ❌ Erro slide ${i + 1}:`, item.error.message);
    process.exit(1);
  }
  itemIds.push(item.id);
  await new Promise(r => setTimeout(r, 2000));
}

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
  console.error('❌ Erro:', carrossel.error.message);
  process.exit(1);
}

await new Promise(r => setTimeout(r, 5000));

const resultado = await fetch(`${BASE}/media_publish`, {
  method: 'POST',
  body: new URLSearchParams({
    creation_id: carrossel.id,
    access_token: META_ACCESS_TOKEN,
  }),
}).then(r => r.json());

if (resultado.error) {
  console.error('❌ Publicação:', resultado.error.message);
  process.exit(1);
}
console.log(`✅ Instagram publicado! ID: ${resultado.id}`);

// Facebook
console.log('📘 Facebook...');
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
  if (!foto.error) fotoIds.push(foto.id);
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

if (fbPost.error) console.error('❌ FB:', fbPost.error.message);
else console.log(`✅ Facebook publicado! ID: ${fbPost.id}`);

console.log('🎉 Concluído!');
