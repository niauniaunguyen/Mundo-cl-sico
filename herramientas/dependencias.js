// Qué define y qué necesita cada módulo de fuente/codigo (nombres de primer nivel). Sirve para armar el paquete de una época con parte del motor.
//   node herramientas/dependencias.js            → resumen     node herramientas/dependencias.js json salida.json
// Usa acorn y eslint-scope (cd herramientas/minificar && npm ci).
const fs=require('fs'),path=require('path');
const req=n=>require(path.join(__dirname,'minificar/node_modules',n));
const acorn=req('acorn'),scope=req('eslint-scope');
const OPT={ecmaVersion:2022,sourceType:'script',locations:true,ranges:true,allowReturnOutsideFunction:true};
// analiza un texto: {defs:[nombres], refs:{nombre:{n, carga: se usa al cargar (fuera de funciones), escribe: se reasigna, guarda: solo tras typeof}}}
function analiza(txt,pre='',post=''){const ast=acorn.parse(pre+txt+post,OPT),sm=scope.analyze(ast,{ecmaVersion:2022,sourceType:'script'}),g=sm.globalScope,defs=new Set(),refs={};
  for(const v of g.variables)if(v.defs.length)defs.add(v.name);
  // typeof X
  const tof=new Set();(function w(n){if(!n||typeof n!=='object')return;if(Array.isArray(n))return n.forEach(w);if(n.type==='UnaryExpression'&&n.operator==='typeof'&&n.argument.type==='Identifier')tof.add(n.argument.range[0]);for(const k in n)if(k!=='loc'&&k!=='range'&&n[k]&&typeof n[k]==='object')w(n[k]);})(ast.body);
  (function s(sc,inF){for(const r of sc.references){const nm=r.identifier.name;if(r.resolved&&r.resolved.scope!==g)continue;if(r.resolved&&r.resolved.defs.length&&defs.has(nm)&&!r.isWrite())continue;if(defs.has(nm))continue;
      const o=refs[nm]=refs[nm]||{n:0,carga:0,escribe:0,tof:0};o.n++;if(!inF)o.carga++;if(r.isWrite())o.escribe++;if(tof.has(r.identifier.range[0]))o.tof++;}
    for(const c of sc.childScopes)s(c,inF||c.type==='function');})(g,false);
  return {defs:[...defs],refs};}
function modulos(dir){const out={};for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort()){let t=fs.readFileSync(path.join(dir,f),'utf8'),k=f.replace(/\.js$/,'');
    // el que abre (000_inicio) y el que cierra (900) la función que envuelve el juego
    if(k==='000_inicio')t=t.replace(/^\(function\s*\(\)\s*\{/m,'').replace(/^\s*"use strict";/m,'');if(k.startsWith('900_'))t=t.slice(0,t.lastIndexOf('})();'));
    try{out[k]=analiza(t);out[k].kb=t.length;}catch(e){out[k]={defs:[],refs:{},error:e.message};}}return out;}
module.exports={analiza,modulos,acorn};
if(require.main===module){const M=modulos(path.join(__dirname,'../fuente/codigo')),D={};for(const k in M)for(const d of M[k].defs)(D[d]=D[d]||[]).push(k);
  const err=Object.entries(M).filter(([,m])=>m.error);console.log(Object.keys(M).length+' módulos, '+Object.keys(D).length+' nombres; con error: '+err.map(([k,m])=>k+' '+m.error).join('; '));
  if(process.argv[2]==='json')fs.writeFileSync(process.argv[3],JSON.stringify({M,D}));}
