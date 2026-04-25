import { execSync } from 'child_process';

const now = new Date();
const day = now.getUTCDate();
const month = now.getUTCMonth() + 1;
const hour = now.getUTCHours();

const schedule = {
  '5/5/19':  ['publicar-imagem.js',    '0'],
  '7/5/19':  ['publicar-carrossel.js', '0'],
  '10/5/9':  ['publicar-reel.js',      '0'],
  '12/5/19': ['publicar-imagem.js',    '1'],
  '14/5/19': ['publicar-carrossel.js', '1'],
  '17/5/9':  ['publicar-reel.js',      '1'],
  '19/5/9':  ['publicar-carrossel.js', '2'],
  '21/5/19': ['publicar-reel.js',      '2'],
  '24/5/19': ['publicar-imagem.js',    '2'],
  '26/5/9':  ['publicar-carrossel.js', '3'],
  '28/5/19': ['publicar-reel.js',      '3'],
  '31/5/19': ['publicar-imagem.js',    '3'],
};

const key = `${day}/${month}/${hour}`;
const post = schedule[key];

if (!post) {
  console.log(`Nenhuma publicação agendada para ${day}/${month} às ${hour}:00 UTC`);
  process.exit(0);
}

const [script, index] = post;
console.log(`A publicar: ${script} ${index} (${day}/${month} ${hour}:00 UTC)`);
execSync(`node ${script} ${index}`, { stdio: 'inherit' });
