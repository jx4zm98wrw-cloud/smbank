// Ghép src/index.html + src/lib/*.js thành một trang duy nhất trong dist/,
// kèm bank.json và ảnh. dist/ chính là bộ file được publish lên artifact.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), dist = path.join(root, 'dist');
const rd = p => fs.readFileSync(path.join(root, p), 'utf8');

function build() {
  let html = rd('src/index.html');
  for (const ph of ['/*GRADE*/', '/*ENGINE*/'])
    if (!html.includes(ph)) throw new Error('Thiếu chỗ chèn ' + ph + ' trong src/index.html');
  html = html
    .replace('/*GRADE*/', () => rd('src/lib/grade.js'))
    .replace('/*ENGINE*/', () => rd('src/lib/engine.js') + '\n' + rd('src/lib/game.js') + '\n' + rd('src/lib/zodiac.js'));
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(path.join(dist, 'img'), { recursive: true });
  fs.writeFileSync(path.join(dist, 'index.html'), html);
  fs.copyFileSync(path.join(root, 'public/bank.json'), path.join(dist, 'bank.json'));
  for (const f of fs.readdirSync(path.join(root, 'assets/img')))
    fs.copyFileSync(path.join(root, 'assets/img', f), path.join(dist, 'img', f));
  return (html.length / 1024).toFixed(0);
}

if (require.main === module) console.log('dist/index.html', build(), 'KB');
module.exports = build;
