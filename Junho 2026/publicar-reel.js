import 'dotenv/config';
import fetch from 'node-fetch';

const { META_ACCESS_TOKEN, INSTAGRAM_BUSINESS_ID, FB_PAGE_TOKEN, FACEBOOK_PAGE_ID } = process.env;
const BASE = `https://graph.facebook.com/v19.0/${INSTAGRAM_BUSINESS_ID}`;
const FB_BASE = `https://graph.facebook.com/v19.0/${FACEBOOK_PAGE_ID}`;

const reels = [
  {
    nome: '07/06 Corpo de verão não existe',
    driveId: '1-Tlm04ZvrWF-w4B7I6xZgk9I9jlSeVpX',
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
    driveId: '1hAuuRtZaasVJNVz98_-3SY2jCOvuVW_A',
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
    driveId: '16CLyCnOjTWNagzbQpEOECq9IXJrMC5Mp',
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
    driveId: '16woP8W838jifDunjsJWRn7KJh-Mn_8hg',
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
    driveId: '1lLyPhsuNkkmf6ihDrfJWreocicSm3r_2',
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
    driveId: '1-Ug33q9B1hM-xK9JPxgQBZQkLQCwcv12',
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

// ─── Funções auxiliares ───────────────────────────────────────────────────────

// Download do Google Drive para Buffer em memória
async function downloadDrive(fileId) {
  console.log('  📥 A fazer download do Google Drive...');
  const url = `https://drive.usercontent.google.com/download?id=${fileId}&export=download&authuser=0&confirm=t`;
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`Drive HTTP ${res.status}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  console.log(`  ✅ Download: ${(buffer.length / 1024 / 1024).toFixed(1)} MB`);
  return buffer;
}

// Upload para a Meta via globalThis.fetch (undici) — garante Content-Length correcto
// O rupload pode devolver ProcessingFailedError mesmo quando o upload é bem-sucedido;
// o estado real é obtido via aguardarProcessamento (container status_code).
async function uploadVideoMeta(uploadUri, videoBuffer) {
  console.log(`  📤 Upload para a Meta (${(videoBuffer.length / 1024 / 1024).toFixed(1)} MB)...`);
  const res = await globalThis.fetch(uploadUri, {
    method: 'POST',
    headers: {
      'Authorization': `OAuth ${META_ACCESS_TOKEN.trim()}`,
      'Content-Type': 'video/mp4',
      'Content-Length': String(videoBuffer.length),
      'X-Entity-Length': String(videoBuffer.length),
      'X-Entity-Name': 'video.mp4',
      'X-Entity-Type': 'video/mp4',
      'offset': '0',
    },
    body: videoBuffer,
  });
  const json = await res.json();
  console.log(`  📡 Resposta rupload (HTTP ${res.status}):`, JSON.stringify(json));
  // Não terminamos aqui: verificamos o estado real pelo container
  return json;
}

// Aguardar processamento — máx 15 min (vídeos grandes podem demorar 10+ min)
async function aguardarProcessamento(containerId) {
  for (let i = 0; i < 90; i++) {  // máx 15 minutos
    await new Promise(r => setTimeout(r, 10000));
    const check = await globalThis.fetch(
      `https://graph.facebook.com/v19.0/${containerId}?fields=status_code&access_token=${META_ACCESS_TOKEN}`
    ).then(r => r.json());
    const s = check.status_code;
    console.log(`  🔄 [${i + 1}/90] ${s}`);
    if (s === 'FINISHED') return;
    if (s === 'ERROR') throw new Error('Processamento falhou na Meta');
  }
  throw new Error('Timeout: vídeo não processado em 15 min');
}

// Upload de vídeo para Facebook Page via globalThis.fetch (multipart)
async function uploadVideoFacebook(videoBuffer, caption) {
  const boundary = `----FormBoundary${Date.now().toString(16)}`;
  const descPart = Buffer.from(
    `--${boundary}\r\nContent-Disposition: form-data; name="description"\r\n\r\n${caption}\r\n`
  );
  const tokenPart = Buffer.from(
    `--${boundary}\r\nContent-Disposition: form-data; name="access_token"\r\n\r\n${FB_PAGE_TOKEN.trim()}\r\n`
  );
  const filePart = Buffer.concat([
    Buffer.from(`--${boundary}\r\nContent-Disposition: form-data; name="source"; filename="video.mp4"\r\nContent-Type: video/mp4\r\n\r\n`),
    videoBuffer,
    Buffer.from('\r\n'),
  ]);
  const closePart = Buffer.from(`--${boundary}--\r\n`);
  const body = Buffer.concat([descPart, tokenPart, filePart, closePart]);

  const res = await globalThis.fetch(`${FB_BASE}/videos`, {
    method: 'POST',
    headers: {
      'Content-Type': `multipart/form-data; boundary=${boundary}`,
      'Content-Length': String(body.length),
    },
    body,
  });
  return res.json();
}

// ─── Main ─────────────────────────────────────────────────────────────────────

const indice = parseInt(process.argv[2]);
if (isNaN(indice) || indice < 0 || indice >= reels.length) {
  console.error(`Uso: node publicar-reel.js <0-${reels.length - 1}>`);
  process.exit(1);
}

const r = reels[indice];
console.log(`🎬 A publicar reel ${indice}: "${r.nome}"...`);

// 1. Download do vídeo para memória
const videoBuffer = await downloadDrive(r.driveId);

// 2. Criar container Instagram (upload resumível)
const container = await fetch(`${BASE}/media`, {
  method: 'POST',
  body: new URLSearchParams({
    media_type: 'REELS',
    upload_type: 'resumable',
    caption: r.caption,
    share_to_feed: 'true',
    access_token: META_ACCESS_TOKEN,
  }),
}).then(res => res.json());

if (container.error) {
  console.error('❌ Container:', container.error.message);
  process.exit(1);
}
console.log(`  ⏳ Container: ${container.id}`);

// 3. Upload do vídeo via globalThis.fetch (undici — Content-Length correcto)
// Nota: o rupload pode devolver ProcessingFailedError mesmo com upload bem-sucedido.
// Continuamos sempre para verificar o estado real do container.
await uploadVideoMeta(container.uri, videoBuffer);
console.log('  ✅ Upload enviado — a aguardar processamento...');

// 4. Aguardar processamento (até 15 min para vídeos grandes)
await aguardarProcessamento(container.id);

// 5. Publicar no Instagram
const resultado = await fetch(`${BASE}/media_publish`, {
  method: 'POST',
  body: new URLSearchParams({
    creation_id: container.id,
    access_token: META_ACCESS_TOKEN,
  }),
}).then(res => res.json());

if (resultado.error) {
  console.error('❌ Publicação Instagram:', resultado.error.message);
  process.exit(1);
}
console.log(`✅ Instagram Reel publicado! ID: ${resultado.id}`);

// 6. Facebook — upload de vídeo via multipart
console.log('📘 Facebook...');
try {
  const fbRes = await uploadVideoFacebook(videoBuffer, r.caption);
  if (fbRes.error) console.error('❌ FB:', fbRes.error.message);
  else console.log(`✅ Facebook vídeo publicado! ID: ${fbRes.id}`);
} catch (e) {
  console.warn('⚠️  Facebook ignorado:', e.message);
}

console.log('🎉 Concluído!');
