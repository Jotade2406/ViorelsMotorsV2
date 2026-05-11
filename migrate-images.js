// migrate-images.js
const fs = require('fs');
const path = require('path');

const sourceDir = path.join(__dirname, 'nuevas_imagenes'); 
const targetDir = path.join(__dirname, 'public', 'images', 'services');

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const images = [
  'repmotor.jpg',
  'sisdefrenos.jpg',
  'suspydir.jpg',
  'transycaja.jpg',
  'mantprev.jpg',
  'sisinycomb.jpg'
];

let successCount = 0;

images.forEach(img => {
  const src = path.join(sourceDir, img);
  const dest = path.join(targetDir, img);

  if (fs.existsSync(src)) {
    if (!fs.existsSync(dest)) {
      fs.copyFileSync(src, dest);
      console.log(`✅ Copiada exitosamente: ${img}`);
      successCount++;
    } else {
      console.log(`⚠️  Saltada: ${img} ya existe en el destino.`);
    }
  } else {
    console.error(`❌ ERROR: No se encontró la imagen origen en nuevas_imagenes/: ${img}`);
  }
});

console.log(`\n🎉 Migración completada: ${successCount} imágenes migradas a /public/images/services/.`);
