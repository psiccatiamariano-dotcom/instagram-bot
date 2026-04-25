import 'dotenv/config';
import fetch from 'node-fetch';

const { META_ACCESS_TOKEN, INSTAGRAM_BUSINESS_ID, FB_PAGE_TOKEN, FACEBOOK_PAGE_ID } = process.env;
const BASE = `https://graph.facebook.com/v19.0/${INSTAGRAM_BUSINESS_ID}`;
const FB_BASE = `https://graph.facebook.com/v19.0/${FACEBOOK_PAGE_ID}`;

const reels = [
  {
    nome: 'Técnica 4-7-8',
    videoUrl: 'https://drive.google.com/uc?export=download&id=184_ovtLGmJK8xeTBibNIL4JI64Jr_UEq',
    caption: `A respiração controlada reduz o cortisol em até 50% em apenas 5 minutos — e qualquer pessoa pode fazê-lo agora mesmo. 💨

🔬 Técnica 4-7-8 (Dr. Andrew Weil, Harvard):
→ Inspira pelo nariz durante 4 segundos
→ Sustém a respiração durante 7 segundos
→ Expira pela boca durante 8 segundos
→ Repete 4 vezes

Ativa o sistema nervoso parassimpático e induz um estado de calma imediato.

Guarda este vídeo para quando precisares! 🔖

Já conhecias esta técnica? Conta-me nos comentários 👇

#ansiedade #respiracao #tecnica478 #saudemental #psicologia #calma #mindfulness #psicologaportugal #catiamarianopsicologa #tcc #autocuidado #saúde`,
  },
  {
    nome: 'Fadiga de compaixão',
    videoUrl: 'https://drive.google.com/uc?export=download&id=1j6xYEgYydbQbT9wTNmovr-pn1QDkL3ej',
    caption: `68% dos profissionais de saúde mental experienciam fadiga de compaixão ao longo da carreira. 🌿

Mas não é preciso ser profissional de saúde para te identificares com isto.

Se és mãe, cuidadora, filha, amiga que está sempre disponível para todos — este reel é para ti.

O autocuidado não é egoísmo.
É uma necessidade fisiológica. 💙

O teu sistema nervoso precisa de recuperação para continuar a funcionar de forma saudável.

O que fazes tu para recarregar energias? Conta-me aqui 👇

#autocuidado #burnout #fadigadecompaixão #saudemental #psicologia #cuidadoras #maes #psicologaportugal #catiamarianopsicologa #bemestar #saúde #tcc`,
  },
  {
    nome: 'Desmistificar terapia',
    videoUrl: 'https://drive.google.com/uc?export=download&id=1K_IYiBJ3v4wSXDumzlpEva-7hlhvt1b6',
    caption: `"Só os loucos vão ao psicólogo."

Ainda ouço isto em 2026. 😔

Vamos acabar com este mito de uma vez por todas?

🔬 A ciência diz:
→ A psicoterapia é eficaz para 75% das pessoas
→ Terapia preventiva aumenta o bem-estar em 40% mesmo sem diagnóstico
→ Produz mudanças no cérebro mais duradouras do que a medicação

A terapia é para qualquer pessoa que queira:
✓ Crescer
✓ Perceber-se melhor
✓ Ter um espaço seguro só seu

Qual é o maior mito sobre psicologia que já ouviste? 👇

#terapia #mitos #psicologia #saudemental #crescimentopessoal #psicologaportugal #catiamarianopsicologa #tcc #bemestar #saúde #consultaspsicologia #autocuidado`,
  },
  {
    nome: 'Primeira consulta',
    videoUrl: 'https://drive.google.com/uc?export=download&id=160tur4kOzxxotUFAVTAB6WtLLtyBweZS',
    caption: `A primeira consulta assusta muita gente. Não sabes o que esperar, o que dizer — ou se vais chorar. 😅

Vou contar-te exatamente o que acontece — sem surpresas.

🔬 A investigação mostra:
A aliança terapêutica formada nas primeiras sessões é o MAIOR preditor de sucesso terapêutico — mais do que qualquer técnica.

Sentires-te segura e compreendida desde o início determina 30% dos resultados da terapia.

Na primeira consulta vamos:
→ Conhecermo-nos sem julgamentos
→ Perceber o que te trouxe aqui
→ Definir juntas o que queres trabalhar

Não precisas de ter tudo claro. Só precisas de aparecer. 💙

Tinhas medos sobre a primeira consulta? Conta-me 👇

#primeiraconsulta #terapia #psicologia #saudemental #psicologaportugal #catiamarianopsicologa #consultaspsicologia #tcc #semmedos #crescimentopessoal #saúde`,
  },
];

const indice = parseInt(process.argv[2]);
if (isNaN(indice) || indice < 0 || indice >= reels.length) {
  console.error('Uso: node publicar-reel.js <0-3>');
  process.exit(1);
}

const reel = reels[indice];
console.log(`🎬 A publicar Reel ${indice}: "${reel.nome}"...`);

// 1. Criar container
const container = await fetch(`${BASE}/media`, {
  method: 'POST',
  body: new URLSearchParams({
    media_type: 'REELS',
    video_url: reel.videoUrl,
    caption: reel.caption,
    access_token: META_ACCESS_TOKEN,
  }),
}).then(r => r.json());

if (container.error) {
  console.error('❌ Erro ao criar container:', container.error.message);
  process.exit(1);
}
console.log('✅ Container criado:', container.id);

// 2. Aguardar processamento do vídeo
console.log('⏳ A aguardar processamento do vídeo...');
let status = '';
let tentativas = 0;
while (status !== 'FINISHED' && tentativas < 20) {
  await new Promise(r => setTimeout(r, 10000));
  const check = await fetch(
    `https://graph.facebook.com/v19.0/${container.id}?fields=status_code&access_token=${META_ACCESS_TOKEN}`
  ).then(r => r.json());
  status = check.status_code;
  tentativas++;
  console.log(`   Status: ${status} (tentativa ${tentativas})`);
}

if (status !== 'FINISHED') {
  console.error('❌ Timeout a processar o vídeo');
  process.exit(1);
}

// 3. Publicar
const resultado = await fetch(`${BASE}/media_publish`, {
  method: 'POST',
  body: new URLSearchParams({
    creation_id: container.id,
    access_token: META_ACCESS_TOKEN,
  }),
}).then(r => r.json());

if (resultado.error) {
  console.error('❌ Erro ao publicar:', resultado.error.message);
  process.exit(1);
}

console.log(`✅ Instagram publicado! ID: ${resultado.id}`);

// 4. Publicar no Facebook como vídeo
console.log('\n📘 A publicar no Facebook...');
const fbVideo = await fetch(`${FB_BASE}/videos`, {
  method: 'POST',
  body: new URLSearchParams({
    file_url: reel.videoUrl,
    description: reel.caption,
    access_token: FB_PAGE_TOKEN,
  }),
}).then(r => r.json());

if (fbVideo.error) {
  console.error('❌ Erro ao publicar no Facebook:', fbVideo.error.message);
} else {
  console.log(`✅ Facebook publicado! ID: ${fbVideo.id}`);
}

console.log('\n🎉 Publicado no Instagram e no Facebook!');
