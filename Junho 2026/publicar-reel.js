import 'dotenv/config';
import fetch from 'node-fetch';

const { META_ACCESS_TOKEN, INSTAGRAM_BUSINESS_ID, FB_PAGE_TOKEN, FACEBOOK_PAGE_ID } = process.env;
const BASE = `https://graph.facebook.com/v19.0/${INSTAGRAM_BUSINESS_ID}`;
const FB_BASE = `https://graph.facebook.com/v19.0/${FACEBOOK_PAGE_ID}`;

// URL de download direto do Google Drive (ficheiros partilhados publicamente)
const VIDEO = id => `https://drive.google.com/uc?export=download&id=${id}&confirm=t`;

const reels = [
  {
    nome: '07/06 Corpo de verão não existe',
    video: VIDEO('1-Tlm04ZvrWF-w4B7I6xZgk9I9jlSeVpX'),
    caption: `O teu corpo não é um projeto. 🌊

95% das dietas restritivas falham nos primeiros 2 anos.
E mesmo assim, cada verão voltamos à mesma pressão.

🔬 A indústria das dietas fatura 200 biliões por ano a vender-te a ideia de que precisas de te "preparar" para o verão.
Tomiyama, Obesity Reviews, 2013 · Grabe, Psych Bulletin, 2008

O teu corpo já existe. Já é suficiente. Já é teu.

💙 Se a pressão do corpo de verão está a afetar a tua relação contigo mesma, há trabalho a fazer — e esse é o meu trabalho.

📩 Agenda em www.catiamarianopsicologa.com
(Link na bio 👆)

Comenta com 🌊 se concordas 👇

#corpodeverao #amorproprio #saudemental #psicologia #catiamarianopsicologa #psicologaportugal #autoestima #verao #alimentacao #tcc #bemestar #mulher`,
  },
  {
    nome: '14/06 3 mitos sobre perturbações alimentares',
    video: VIDEO('1hAuuRtZaasVJNVz98_-3SY2jCOvuVW_A'),
    caption: `Perturbações alimentares têm a taxa de mortalidade mais alta entre todos os transtornos psiquiátricos. ⚠️

E ainda assim, continuamos a perpetuar mitos perigosos.

Mito 1 → "Só acontece a pessoas magras"
Mito 2 → "É vaidade ou falta de controlo"
Mito 3 → "É fácil de reconhecer"

🔬 A realidade:
Qualquer pessoa pode ter uma perturbação alimentar. São doenças mentais graves com alterações neurológicas e emocionais complexas.
Arcelus et al., Arch Gen Psychiatry, 2011 · SPP, 2023

Conhecer salva vidas.
Partilha com quem precisa de ver isto. 🤍

📩 Agenda em www.catiamarianopsicologa.com
(Link na bio 👆)

#perturbacaoalimentar #saudemental #psicologia #catiamarianopsicologa #psicologaportugal #anorexia #bulimia #bingeeating #tcc #consciencia #ajuda`,
  },
  {
    nome: '21/06 Crise de ansiedade — Técnica 5-4-3-2-1',
    video: VIDEO('16CLyCnOjTWNagzbQpEOECq9IXJrMC5Mp'),
    caption: `Crise de ansiedade? Faz isto em 30 segundos. 🧠

Técnica de grounding 5-4-3-2-1:

👁️ 5 coisas que vês
✋ 4 que tocas
👂 3 que ouves
👃 2 que cheiras
👅 1 que saboreias

🔬 Ativa o sistema nervoso parassimpático, baixando cortisol e reconectando-te ao presente.
APA — ADAA · Van der Kolk — Body Keeps the Score, 2014

Guarda este vídeo para quando precisares 🔖
Partilha com alguém que sofre de ansiedade 💙

📩 Marca a tua consulta em www.catiamarianopsicologa.com
(Link na bio 👆)

#ansiedade #grounding #saudemental #psicologia #catiamarianopsicologa #psicologaportugal #tecnicasdeansiedade #tcc #panico #bemestar #mindfulness`,
  },
  {
    nome: '26/06 Introspecção — 3 perguntas de fim de mês',
    video: VIDEO('16woP8W838jifDunjsJWRn7KJh-Mn_8hg'),
    caption: `Antes de virares a página de Junho... 🌱

Faz estas 3 perguntas:
→ O que ganhei este mês?
→ O que perdi?
→ O que quero levar comigo?

🔬 Auto-reflexão diária aumenta a inteligência emocional em 40% e reduz o stress em 23%.
Eurich, T. — Insight, 2018 · Harvard Business Review

São as perguntas que mudam a forma como entras no mês seguinte.

Responde nos comentários 👇 (sem pressão, só se quiseres partilhar)

📩 Marca em www.catiamarianopsicologa.com 🌱
(Link na bio 👆)

#introspeccao #crescimentopessoal #saudemental #psicologia #catiamarianopsicologa #psicologaportugal #autoconhecimento #junho #reflexao #tcc #bemestar`,
  },
  {
    nome: '28/06 Mindful Walking',
    video: VIDEO('1lLyPhsuNkkmf6ihDrfJWreocicSm3r_2'),
    caption: `Não tens 30 minutos para meditar? Tens 5 para isto. 🌳

Mindful walking — meditação em movimento:

🦶 Caminha devagar
🌍 Sente os pés no chão
👁️ Repara em 3 sons à tua volta
🌿 3 imagens
✋ 3 sensações

Sem mexer no telemóvel. Funciona em qualquer lugar.

🔬 5 minutos diários de mindful walking reduzem o cortisol em 25% e melhoram o foco.
Kabat-Zinn, J. — Full Catastrophe Living · Mindfulness Research, 2019

Experimenta hoje e conta-me como correu 👇

📩 Marca em www.catiamarianopsicologa.com 🌳
(Link na bio 👆)

#mindfulness #mindfulwalking #saudemental #psicologia #catiamarianopsicologa #psicologaportugal #meditacao #stress #bemestar #tcc #verao #autocuidado`,
  },
  {
    nome: '30/06 Psicólogo vs Psiquiatra',
    video: VIDEO('1-Ug33q9B1hM-xK9JPxgQBZQkLQCwcv12'),
    caption: `Psicólogo ou psiquiatra? A quem recorrer? 💙

60% das pessoas adia procurar ajuda por não saber a quem recorrer primeiro.

A diferença que muda tudo:

🩺 Psiquiatra → é médico. Avalia, diagnostica e prescreve medicação.
🧠 Psicólogo → trabalha emoções, pensamentos, comportamento e relações através da terapia.

Para muitos casos, começar pela psicologia é o caminho indicado.
Ordem dos Psicólogos Portugueses · Ordem dos Médicos

Tens dúvidas? Pergunta nos comentários 👇 — respondo a todas.

📩 Marca a tua primeira consulta em www.catiamarianopsicologa.com 💙
(Link na bio 👆)

#psicologo #psiquiatra #saudemental #psicologia #catiamarianopsicologa #psicologaportugal #terapia #ajuda #saude #tcc #consulta #duvidas`,
  },
];

const indice = parseInt(process.argv[2]);
if (isNaN(indice) || indice < 0 || indice >= reels.length) {
  console.error(`Uso: node publicar-reel.js <0-${reels.length - 1}>`);
  process.exit(1);
}

const r = reels[indice];
console.log(`🎬 A publicar reel ${indice}: "${r.nome}"...`);

// ── 1. Criar container de vídeo no Instagram ─────────────────────────────────
const container = await fetch(`${BASE}/media`, {
  method: 'POST',
  body: new URLSearchParams({
    media_type: 'REELS',
    video_url: r.video,
    caption: r.caption,
    share_to_feed: 'true',
    access_token: META_ACCESS_TOKEN,
  }),
}).then(res => res.json());

if (container.error) {
  console.error('❌ Erro ao criar container:', container.error.message);
  process.exit(1);
}
console.log(`  ⏳ Container criado: ${container.id} — a aguardar processamento do vídeo...`);

// ── 2. Polling até FINISHED (máx ~5 minutos, 30 tentativas × 10s) ────────────
let status = '';
for (let i = 0; i < 30; i++) {
  await new Promise(res => setTimeout(res, 10000)); // 10 segundos
  const check = await fetch(
    `https://graph.facebook.com/v19.0/${container.id}?fields=status_code&access_token=${META_ACCESS_TOKEN}`
  ).then(res => res.json());
  status = check.status_code;
  console.log(`  🔄 [${i + 1}/30] status: ${status}`);
  if (status === 'FINISHED') break;
  if (status === 'ERROR') {
    console.error('❌ Processamento do vídeo falhou');
    process.exit(1);
  }
}

if (status !== 'FINISHED') {
  console.error('❌ Timeout a aguardar processamento do vídeo (máx 5 min)');
  process.exit(1);
}

// ── 3. Publicar no Instagram ──────────────────────────────────────────────────
const resultado = await fetch(`${BASE}/media_publish`, {
  method: 'POST',
  body: new URLSearchParams({
    creation_id: container.id,
    access_token: META_ACCESS_TOKEN,
  }),
}).then(res => res.json());

if (resultado.error) {
  console.error('❌ Erro ao publicar reel:', resultado.error.message);
  process.exit(1);
}
console.log(`✅ Instagram Reel publicado! ID: ${resultado.id}`);

// ── 4. Facebook — publicar como vídeo na página ───────────────────────────────
console.log('📘 Facebook...');
const fbVideo = await fetch(`${FB_BASE}/videos`, {
  method: 'POST',
  body: new URLSearchParams({
    file_url: r.video,
    description: r.caption,
    access_token: FB_PAGE_TOKEN,
  }),
}).then(res => res.json());

if (fbVideo.error) console.error('❌ FB:', fbVideo.error.message);
else console.log(`✅ Facebook vídeo publicado! ID: ${fbVideo.id}`);

console.log('🎉 Concluído!');
