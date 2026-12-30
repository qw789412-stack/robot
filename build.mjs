import {rmSync,mkdirSync,copyFileSync,writeFileSync} from 'node:fs';
rmSync('dist',{recursive:true,force:true}); mkdirSync('dist/assets',{recursive:true});
for (const f of ['index.html','style.css','main.js','assets/g01.webp']) copyFileSync(f,`dist/${f}`);
writeFileSync('dist/.nojekyll','');
console.log('built dist/');
