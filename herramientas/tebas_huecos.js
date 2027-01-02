// EL PAQUETE DE TEBAS (tercera época). Lista de módulos comunes (fuente/tebas/modulos.txt) + módulos propios (fuente/tebas/*.js).
// Los módulos comunes nombran funciones y datos de módulos griegos y romanos que aquí no van. Este programa escribe fuente/tebas/000z_huecos.js
// con una versión vacía de cada uno: las funciones no hacen nada, las listas están vacías y los objetos de estado conservan sus valores sueltos.
//   node herramientas/tebas_huecos.js          escribe los huecos        node herramientas/tebas_huecos.js ver   dice además de dónde sale cada uno
//   node herramientas/tebas_huecos.js comprobar   falla si falta algún nombre (lo usa comprobar.js)
const fs=require('fs'),path=require('path'),{modulos,acorn,analiza}=require('./dependencias.js');
const R=path.join(__dirname,'..'),COD=path.join(R,'fuente/codigo'),TEB=path.join(R,'fuente/tebas'),OUT=path.join(TEB,'000z_huecos.js');
// líneas «copiar: a b c»: funciones sueltas que se copian enteras de su módulo (contadores, accesos a la partida…), sin traer el módulo
const lin=fs.readFileSync(path.join(TEB,'modulos.txt'),'utf8').split('\n').map(l=>l.replace(/#.*/,'').trim()).filter(Boolean),cop=lin.filter(l=>l.startsWith('copiar:')).map(l=>l.slice(7)).join(' ').split(/\s+/).filter(Boolean);
const M=modulos(COD),pre=lin.filter(l=>!l.startsWith('copiar:')).join(' ').split(/\s+/);
const sel=Object.keys(M).filter(k=>pre.some(p=>k===p||k.startsWith(p+'_')));for(const p of pre)if(!Object.keys(M).some(k=>k===p||k.startsWith(p+'_')))throw new Error('modulos.txt: no existe '+p);
const own=fs.readdirSync(TEB).filter(f=>f.endsWith('.js')&&f!=='000z_huecos.js').sort(),OW={};for(const f of own){let t=fs.readFileSync(path.join(TEB,f),'utf8');const i=t.lastIndexOf('})();//FIN');if(i>=0)t=t.slice(0,i);OW[f]=analiza(t);}
const have=new Map();for(const k of sel)for(const d of M[k].defs)have.set(d,k);for(const f of own)for(const d of OW[f].defs){if(have.has(d))throw new Error('definido dos veces: '+d+' ('+have.get(d)+' y '+f+')');have.set(d,f);}
const D={};for(const k in M)for(const d of M[k].defs)(D[d]=D[d]||[]).push(k);
// ---- lectura de un módulo
const AST={};const ast=k=>{if(AST[k])return AST[k];let t=fs.readFileSync(path.join(COD,k+'.js'),'utf8');if(k==='000_inicio')t=t.replace(/^\(function\s*\(\)\s*\{/m,'').replace(/^\s*"use strict";/m,'');if(k.startsWith('900_'))t=t.slice(0,t.lastIndexOf('})();'));
  return AST[k]={t,a:acorn.parse(t,{ecmaVersion:2022,sourceType:'script',ranges:true,allowReturnOutsideFunction:true})};};
const COP=cop.map(n=>{if(have.has(n))throw new Error('copiar: '+n+' ya está en '+have.get(n));for(const k of D[n]||[]){const{t,a}=ast(k);for(const s of a.body)if(s.type==='FunctionDeclaration'&&s.id.name===n)return t.slice(s.range[0],s.range[1]);
    for(const s of a.body)if(s.type==='VariableDeclaration'&&s.declarations.length===1&&s.declarations[0].id.name===n)return t.slice(s.range[0],s.range[1]);}throw new Error('copiar: no encuentro '+n);}).join('\n');
for(const n of cop)have.set(n,'copia');const CO=cop.length?analiza(COP):{refs:{}};
const need={};for(const[k,m]of[['copia',CO],...sel.map(k=>[k,M[k]]),...own.map(f=>[f,OW[f]])])for(const n in m.refs){if(have.has(n)||!D[n])continue;const r=m.refs[n];
  const o=need[n]=need[n]||{by:[],duro:0,escribe:0};o.by.push(k.slice(0,4));if(!r.tof)o.duro++;if(r.escribe)o.escribe++;}
// los que solo se nombran tras «typeof» se dejan sin definir (los módulos ya cuentan con que falten)
for(const n in need)if(!need[n].duro&&!need[n].escribe)delete need[n];
// ---- versión vacía de una declaración
function vac(e,d=0){if(!e)return 'undefined';switch(e.type){case 'Literal':return e.regex?'/$^/':typeof e.value==='string'&&e.value.length>120?"''":e.raw;case 'TemplateLiteral':return "''";
  case 'UnaryExpression':return e.operator==='!'||e.operator==='-'?(e.argument.type==='Literal'?e.operator+e.argument.raw:e.operator==='!'?'false':'0'):'undefined';
  case 'ArrayExpression':return '[]';case 'FunctionExpression':case 'ArrowFunctionExpression':return '()=>undefined';
  case 'NewExpression':{const c=e.callee;if(c.type==='Identifier'&&/^(Map|Set|WeakMap|WeakSet)$/.test(c.name))return 'new '+c.name+'()';if(c.type==='MemberExpression'&&c.object.name==='THREE'&&/^(Vector[234]|Color|Matrix4|Quaternion|Euler)$/.test(c.property.name)&&e.arguments.every(a=>a.type==='Literal'))return 'new THREE.'+c.property.name+'('+e.arguments.map(a=>a.raw).join(',')+')';return 'null';}
  case 'ObjectExpression':{if(d>2)return '{}';const P=[];for(const p of e.properties){if(p.type!=='Property'||p.computed)continue;const k=p.key.name||JSON.stringify(p.key.value),v=vac(p.value,d+1);if(v!=='undefined')P.push(k+':'+v);}
    // tablas de contenido (muchas entradas de textos u objetos): vacías; objetos de estado: con sus valores
    const cont=e.properties.filter(p=>p.type==='Property'&&/^(ObjectExpression|ArrayExpression|TemplateLiteral)$/.test(p.value.type)||p.value&&p.value.type==='Literal'&&typeof p.value.value==='string'&&p.value.value.length>60).length;
    if(d===0&&e.properties.length>5&&cont>e.properties.length*0.7||P.join(',').length>900)return '{}';return '{'+P.join(',')+'}';}
  case 'CallExpression':if(e.callee.type==='FunctionExpression'||e.callee.type==='ArrowFunctionExpression')return 'null';if(e.callee.type==='Identifier'&&e.callee.name==='lam')return "new THREE.MeshLambertMaterial({color:'#c8b898'})";return 'null';
  case 'ConditionalExpression':return vac(e.alternate,d);case 'LogicalExpression':return 'false';default:return 'undefined';}}
const F=[],V=[],dud=[];
for(const n of Object.keys(need).sort()){const k=D[n][0],{t,a}=ast(k);let done=false;for(const s of a.body){if(s.type==='FunctionDeclaration'&&s.id.name===n){F.push(n);done=true;break;}
    if(s.type==='VariableDeclaration')for(const d of s.declarations)if(d.id.type==='Identifier'&&d.id.name===n){const v=vac(d.init);V.push([n,v,k]);if(v==='null'||v==='undefined')dud.push(n+' ('+k.slice(0,3)+', usan '+[...new Set(need[n].by)].slice(0,4)+')');done=true;break;}else if(d.id.type!=='Identifier'){const src=t.slice(d.id.range[0],d.id.range[1]);if(new RegExp('\\b'+n+'\\b').test(src)){V.push([n,'undefined',k]);dud.push(n+' (desestructurado)');done=true;break;}}
    if(done)break;}
  if(!done){V.push([n,'undefined',k]);dud.push(n+' (?)');}}
const modo=process.argv[2];
const txt='// Generado por herramientas/tebas_huecos.js: no se edita a mano. Versiones vacías de lo que el motor común nombra y Tebas no tiene (todavía).\n'+
  F.map(n=>'function '+n+'(){}').join('')+'\n'+V.map(([n,v])=>'let '+n+'='+v+';').join('\n')+(COP?'\n// ---- copiadas de su módulo (modulos.txt, «copiar»)\n'+COP:'')+'\n';
if(modo==='comprobar'){const act=fs.existsSync(OUT)?fs.readFileSync(OUT,'utf8'):'';if(act!==txt){console.log('fuente/tebas/000z_huecos.js no está al día: node herramientas/tebas_huecos.js');process.exit(1);}console.log(sel.length+' módulos comunes, '+own.length+' propios, '+(F.length+V.length)+' huecos');}
else{fs.writeFileSync(OUT,txt);console.log(sel.length+' módulos comunes, '+own.length+' propios; huecos: '+F.length+' funciones y '+V.length+' datos');console.log('por revisar (sin valor):',dud.join('; '));}
