#!/usr/bin/env node
/**
 * Prepara la carpeta public/ y publica en Firebase Hosting.
 *
 * Hace tres cosas que antes eran manuales:
 *   1. Copia las fuentes y recursos a public/
 *   2. Reescribe la imagen del hero a la version optimizada (webp + jpg)
 *   3. Le pone ?v=<hash> a styles.css y script.js, asi el navegador
 *      nunca puede servir una version vieja aunque tenga cache.
 *
 * Uso:  node publicar.js          -> prepara y publica
 *       node publicar.js --local  -> solo prepara (para probar con firebase serve)
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execSync } = require('child_process');

const RAIZ = __dirname;
const PUBLIC = path.join(RAIZ, 'public');

const FUENTES = ['index.html', 'styles.css', 'script.js', 'analytics.js'];
const ASSETS = path.join(RAIZ, 'src', 'assets');

// La linea del hero en el CSS fuente apunta al PNG original (2 MB).
// En public/ se sirve la version optimizada.
const IMAGEN_ORIGINAL = "background-image: url('hero-pet.png'), url('hero-fallback.svg');";
const IMAGEN_OPTIMIZADA =
  "background-image: url('hero-pet.jpg'); " +
  "background-image: -webkit-image-set(url('hero-pet.webp') type('image/webp'), url('hero-pet.jpg') type('image/jpeg')); " +
  "background-image: image-set(url('hero-pet.webp') type('image/webp'), url('hero-pet.jpg') type('image/jpeg'));";

function hashCorto(contenido) {
  return crypto.createHash('sha1').update(contenido).digest('hex').slice(0, 8);
}

function preparar() {
  if (!fs.existsSync(PUBLIC)) fs.mkdirSync(PUBLIC);

  for (const archivo of FUENTES) {
    const origen = path.join(RAIZ, 'src', archivo);
    if (!fs.existsSync(origen)) {
      console.error(`  ! Falta ${archivo} en la raiz`);
      process.exit(1);
    }
    fs.copyFileSync(origen, path.join(PUBLIC, archivo));
  }

  for (const archivo of fs.readdirSync(ASSETS)) {
    fs.copyFileSync(path.join(ASSETS, archivo), path.join(PUBLIC, archivo));
  }

  // --- Imagen optimizada del hero ---
  const rutaCss = path.join(PUBLIC, 'styles.css');
  let css = fs.readFileSync(rutaCss, 'utf8');
  if (css.includes(IMAGEN_ORIGINAL)) {
    css = css.replace(IMAGEN_ORIGINAL, IMAGEN_OPTIMIZADA);
    fs.writeFileSync(rutaCss, css);
    console.log('  - hero apuntado a webp/jpg');
  } else if (!css.includes('hero-pet.webp')) {
    console.warn('  ! No se encontro la linea del hero: revisar styles.css');
  }

  // --- Versionado: ?v=<hash> segun el contenido real ---
  const vCss = hashCorto(fs.readFileSync(rutaCss));
  const vJs = hashCorto(fs.readFileSync(path.join(PUBLIC, 'script.js')));
  const vAnalytics = hashCorto(fs.readFileSync(path.join(PUBLIC, 'analytics.js')));

  const rutaHtml = path.join(PUBLIC, 'index.html');
  let html = fs.readFileSync(rutaHtml, 'utf8');
  html = html.replace(/href="styles\.css(?:\?v=[a-f0-9]+)?"/, `href="styles.css?v=${vCss}"`);
  html = html.replace(/src="script\.js(?:\?v=[a-f0-9]+)?"/, `src="script.js?v=${vJs}"`);
  html = html.replace(/src="analytics\.js(?:\?v=[a-f0-9]+)?"/, `src="analytics.js?v=${vAnalytics}"`);
  fs.writeFileSync(rutaHtml, html);

  console.log(`  - styles.css?v=${vCss}`);
  console.log(`  - script.js?v=${vJs}`);
  console.log(`  - analytics.js?v=${vAnalytics}`);
}

console.log('Preparando public/ ...');
preparar();

if (process.argv.includes('--local')) {
  console.log('\nListo. Para probar:  firebase serve');
} else {
  console.log('\nPublicando en Firebase ...\n');
  execSync('firebase deploy --only hosting', { stdio: 'inherit', cwd: RAIZ });
}
