const fs = require('fs');

const file = fs.readFileSync('src/data.ts', 'utf8');

const updated = file.replace(/images:\s*\["(.*?)"\],/g, (match, url) => {
  return `images: [
      "${url}",
      "${url.replace('80&w=2000', '80&w=2001')}",
      "${url.replace('80&w=2000', '80&w=2002')}",
      "${url.replace('80&w=2000', '80&w=2003')}"
    ],`;
});

fs.writeFileSync('src/data.ts', updated);
console.log('Updated data.ts');
