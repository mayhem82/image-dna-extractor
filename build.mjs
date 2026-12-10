import {mkdir,copyFile,rm} from 'node:fs/promises';
export const assets=['index.html','app.mjs','core.mjs','spec.mjs','styles.css','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','sw.js'];
await rm('dist',{recursive:true,force:true});await mkdir('dist');
for(const name of assets)await copyFile(name,'dist/'+name);
console.log('Built public app assets only. Private service, tests and credentials excluded.');
