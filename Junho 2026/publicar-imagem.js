import 'dotenv/config';
import fetch from 'node-fetch';

const { META_ACCESS_TOKEN, INSTAGRAM_BUSINESS_ID, FB_PAGE_TOKEN, FACEBOOK_PAGE_ID } = process.env;
const BASE = `https://graph.facebook.com/v19.0/${INSTAGRAM_BUSINESS_ID}`;
const FB_BASE = `https://graph.facebook.com/v19.0/${FACEBOOK_PAGE_ID}`;

const URL = id => `https://lh3.googleusercontent.com/d/${id}`;

const imagens = [
  {
    nome: '02/06 Abertura — Junho chegou e com ele a pressão',
    slides: [
      URL('132R3-ufYkCjKItLqrMzXzzLWnkc5qPUR'),
      URL('1G-m-U1j8HC0zN4VA0I9AAK01kLSbiK_W'),
      URL('1qYB1YioMuiol-BN7kdeHepkCaWlHLLhC'),
    ],
    caption: `Junho chegou. E com ele, a pressão. 🌞

A pressão para teres o "corpo perfeito".
A pressão para estares sempre bem.
A pressão para aproveitares cada dia de verão como se fosse o último.

Mas e se este for o mês em que decides — libertar-te?

🔬 A ciência mostra: pessoas que praticam autocompaixão apresentam menos 40% de sintomas de ansiedade e depressão (Neff, K., 2003 · Self and Identity).

Este mês vou partilhar contigo:
💙 Ferramentas para gerires a ansiedade do verão
🍽️ Como libertar-te da pressão do "corpo de verão"
🧠 Técnicas baseadas em ciência que podes aplicar hoje

Se sentes que precisas de mais do que conteúdo — estou aqui.
📩 Agenda a tua consulta em www.catiamarianopsicologa.com

O que queres trabalhar este mês? Conta-me aqui 👇

#junho2026 #saudemental #psicologia #psicologaportugal #catiamarianopsicologa #autocompaixao #tcc #terapia #bemestar #verao #ansiedade #autocuidado`,
  },
  {
    nome: '09/06 Desestigmatizar — A tua ansiedade não é falta de força de vontade',
    slides: [
      URL('1ngiZR8iyIRFimVrDV-j9-Z5CGVJfJ03u'),
      URL('1P9OytQuNkqhXHpSSgGXd9bojkkpeyxZb'),
      URL('1h78970EaOe9MXKlCQH1tAwXa9LG9ZXbY'),
    ],
    caption: `"É só ansiedade. Tens de te esforçar mais."

Não. 🛑

A ansiedade não é preguiça. Não é falta de força de vontade. Não é "drama".

🔬 A ciência é clara:
→ A ansiedade ativa a amígdala, libertando cortisol e adrenalina
→ Altera fisicamente o funcionamento do córtex pré-frontal (decisão, foco, memória)
→ Tem base neurobiológica comprovada em décadas de investigação
LeDoux, J. — The Emotional Brain · Porges, S. — Polyvagal Theory

Pedir ajuda não é fraqueza. É inteligência emocional.

💙 Se a ansiedade está a roubar-te qualidade de vida, há caminhos. E ninguém precisa de os percorrer sozinho.

📩 Agenda a tua consulta em www.catiamarianopsicologa.com

Partilha com quem precisa de ouvir isto 🤍

#ansiedade #saudemental #psicologia #desestigmatizar #catiamarianopsicologa #psicologaportugal #tcc #terapia #bemestar #mente #ajuda #forca`,
  },
  {
    nome: '16/06 Autoestima — Amor-próprio não é narcisismo',
    slides: [
      URL('1wc2jq8gp7eZzk1sKEEV0mSaTuGLNLbQv'),
      URL('1PNXdB67ppdY8mCNMWYlh3rYgJ6-9ASnL'),
      URL('16IWWu5uHtUXzliLXBZ5tTDc9JlnVQsZL'),
    ],
    caption: `Amor-próprio não é narcisismo. 💙

É saber-te valiosa mesmo quando ninguém te valida.
É dizer "não" sem sentires culpa por dias.
É cuidares de ti com a mesma ternura com que cuidas dos outros.

🔬 A ciência confirma:
→ Auto-estima saudável reduz 50% o risco de depressão
→ Pessoas com maior autocompaixão têm relações mais satisfatórias
→ O amor-próprio é a fundação para todas as outras conexões
Orth & Robins, Current Directions in Psychological Science, 2014

Não nasceste com autoestima baixa.
Foi construída. E pode ser reconstruída. 🌱

💙 Se queres trabalhar a tua relação contigo mesma — esse é o meu trabalho todos os dias.

📩 Agenda em www.catiamarianopsicologa.com

Em que frase te reviste? 👇

#autoestima #amorproprio #psicologia #saudemental #catiamarianopsicologa #psicologaportugal #autocompaixao #mulher #crescimentopessoal #tcc #bemestar #terapia`,
  },
  {
    nome: '23/06 Timing — Setembro começa agora',
    slides: [
      URL('1Q41XXlVUXUo81gcVQjQutZmPclHW9yDA'),
      URL('1hU78-uAofnmFD3Z1vCBRXkhfKxuBcTFC'),
      URL('1VneBPHXFFpsTw58wYbupFnlV9kH_BUgV'),
    ],
    caption: `"Em Setembro vou começar a cuidar-me."

E se te disser que Setembro começa agora? 🌱

🔬 A ciência da mudança de comportamento mostra:
→ Novos hábitos demoram em média 66 dias a consolidar-se (Lally et al., European Journal of Social Psychology, 2010)
→ Começar antes do "prazo emocional" aumenta em 80% a probabilidade de manter o compromisso

Se queres chegar a Setembro diferente — começa hoje.
Se queres entrar em 2027 mais leve — começa agora.

Não precisas de esperar pela segunda-feira, pelo mês novo, por "estar mais calma".

💙 Na consulta trabalhamos contigo de onde estás — e não de onde achas que devias estar.

📩 Marca a tua primeira consulta em www.catiamarianopsicologa.com

O que queres começar a trabalhar este verão? Conta-me 👇

#mudanca #habitos #psicologia #saudemental #catiamarianopsicologa #psicologaportugal #crescimentopessoal #tcc #terapia #verao #autocuidado #motivacao`,
  },
];

const indice = parseInt(process.argv[2]);
if (isNaN(indice) || indice < 0 || indice >= imagens.length) {
  console.error(`Uso: node publicar-imagem.js <0-${imagens.length - 1}>`);
  process.exit(1);
}

const img = imagens[indice];
console.log(`🖼️ A publicar imagem ${indice}: "${img.nome}"...`);

const itemIds = [];
for (let i = 0; i < img.slides.length; i++) {
  console.log(`  📷 Slide ${i + 1}/${img.slides.length}...`);
  const item = await fetch(`${BASE}/media`, {
    method: 'POST',
    body: new URLSearchParams({
      image_url: img.slides[i],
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
    caption: img.caption,
    access_token: META_ACCESS_TOKEN,
  }),
}).then(r => r.json());

if (carrossel.error) {
  console.error('❌ Erro ao criar carrossel:', carrossel.error.message);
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
  console.error('❌ Erro ao publicar:', resultado.error.message);
  process.exit(1);
}
console.log(`✅ Instagram publicado! ID: ${resultado.id}`);

// Facebook
console.log('📘 Facebook...');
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
  if (!foto.error) fotoIds.push(foto.id);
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

if (fbPost.error) console.error('❌ FB:', fbPost.error.message);
else console.log(`✅ Facebook publicado! ID: ${fbPost.id}`);

console.log('🎉 Concluído!');
