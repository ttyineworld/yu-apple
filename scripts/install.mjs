#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';

const source=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const args=process.argv.slice(2);
if(args.includes('--help')){
 console.log('Usage: node scripts/install.mjs [--dest SKILLS_DIRECTORY] [--replace]\nDefault: $CODEX_HOME/skills or ~/.codex/skills. Existing installations are never overwritten without --replace.');
 process.exit(0);
}
let destRoot=path.join(process.env.CODEX_HOME||path.join(os.homedir(),'.codex'),'skills');
let replace=false;
for(let i=0;i<args.length;i++){
 if(args[i]==='--dest'&&args[i+1])destRoot=path.resolve(args[++i]);
 else if(args[i]==='--replace')replace=true;
 else throw new Error('Unknown or incomplete argument: '+args[i]);
}
// Check the complete kit before moving any existing installation.
const required = ['SKILL.md', 'assets/template.html', 'assets/visual-reference.jpg',
  'scripts/deck.mjs', 'package.json', 'package-lock.json'];
const entry = path.join(source, 'SKILL.md');
if (fs.existsSync(entry)) {
  for (const match of fs.readFileSync(entry, 'utf8').matchAll(/\]\((references\/[^)]+\.md)\)/g)) {
    required.push(match[1]);
  }
}
const missing = required.filter(file => !fs.statSync(path.join(source, file), { throwIfNoEntry: false })?.isFile());
if (missing.length) throw new Error('Incomplete yu-apple package. Missing: ' + missing.join(', '));
const {version} = JSON.parse(fs.readFileSync(path.join(source, 'package.json'), 'utf8'));
const destination=path.join(destRoot,'yu-apple');
if(destination===source)throw new Error('Source and destination are identical; choose another skills directory.');
const blocked=new Set(['.git','node_modules','out','output','.tmp','.DS_Store']);
const copyFilter=(item)=>{
 const rel=path.relative(source,item);
 if(!rel)return true;
 const parts=rel.split(path.sep);
 return !parts.some(p=>blocked.has(p)||p==='.env'||p.startsWith('.env.'));
};
let backup;
if(fs.existsSync(destination)){
 if(!replace)throw new Error('Installation already exists. Use --replace to back it up and install this version.');
 const stamp=new Date().toISOString().replaceAll(':','-').replaceAll('.','-');
 const backups=path.join(path.dirname(destRoot),'skill-backups');
 fs.mkdirSync(backups,{recursive:true});
 backup=path.join(backups,'yu-apple-'+stamp);
 fs.renameSync(destination,backup);
}
fs.mkdirSync(destRoot,{recursive:true});
try {fs.cpSync(source,destination,{recursive:true,filter:copyFilter,errorOnExist:true,force:false});}
catch(error){
 if(fs.existsSync(destination))fs.rmSync(destination,{recursive:true,force:true});
 if(backup)fs.renameSync(backup,destination);
 throw error;
}
console.log(JSON.stringify({version,installed:destination,backup:backup||null,next:'Open a new turn and invoke $yu-apple. For rendering, install the package dependencies and Chromium in this folder.'},null,2));
