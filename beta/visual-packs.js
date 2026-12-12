/* Museo del Caribe — visual packs v0.4. Original artwork, no external dependencies. */
(() => {
'use strict';
const baseSprite=sprite, basePause=pause, originalTextures={...textures};
const configs={
 player:{skin:['#9c573f','#d38d5b','#f5bc83'],hair:['#392b29','#6e4731','#b07b48'],coat:['#244356','#39778b','#73b0af'],pants:['#252f45','#465875','#70869b'],accent:'#cda05c'},
 samuel:{skin:['#875443','#c38a64','#e8b58a'],hair:['#55545b','#9b9b91','#e1dfc8'],coat:['#514932','#82754c','#c5b77e'],pants:['#333a3e','#555d5e','#84908a'],accent:'#e5d3a1'},
 katia:{skin:['#783d35','#b76a48','#e59a68'],hair:['#30232e','#553340','#8a514b'],coat:['#653b4b','#a45b64','#e79b8d'],pants:['#343449','#51566e','#8588a0'],accent:'#f0c568'},
 ramon:{skin:['#754936','#ad7954','#e0ad79'],hair:['#303640','#4e5860','#87908d'],coat:['#344d4a','#557769','#91a78a'],pants:['#283d3d','#4a5a56','#75877c'],accent:'#d8b76b'}
};
Object.assign(configs,{
 paula:{skin:['#8d5944','#bb805a','#e1ad81'],hair:['#382c33','#60413b','#86604e'],coat:['#2f463c','#55755c','#91a17a'],pants:['#303943','#46515c','#74818a'],accent:'#e4cba0'},
 fabio:{skin:['#895b43','#bd8864','#e5b38c'],hair:['#22252c','#34343a','#59473d'],coat:['#29474e','#47787b','#78a39a'],pants:['#303943','#455160','#74818a'],accent:'#e0c38d'},
 marcela:{skin:['#905941','#bd8564','#e7b091'],hair:['#392a32','#5c3b39','#83594b'],coat:['#624354','#93666a','#c18d87'],pants:['#303943','#485261','#74818a'],accent:'#ebd0a3'}
});
const frames=new Map();
function actor(style,dir=0,pose=0){
 const key=style+':'+dir+':'+pose;if(frames.has(key))return frames.get(key);
 const cfg=configs[style]||configs.player, a=document.createElement('canvas');a.width=28;a.height=42;
 const q=a.getContext('2d');q.imageSmoothingEnabled=false;
 const [ss,sm,sh]=cfg.skin,[hs,hm,hh]=cfg.hair,[cs,cm,ch]=cfg.coat,[ps,pm,ph]=cfg.pants, o='#242532';
 const r=(x,y,w,h,col)=>{q.fillStyle=col;q.fillRect(x,y,w,h)};
 const rows=(x,y,lines,palette)=>lines.forEach((s,j)=>[...s].forEach((v,i)=>{if(palette[v])r(x+i,y+j,1,1,palette[v])}));
 const flip=dir===1||dir===3, back=dir>=2;
 if(flip){q.translate(28,0);q.scale(-1,1)}
 const leg=pose===0?0:pose===1?2:-2;
 // Four-tone articulated boots, trousers and walking cycle.
 r(8,29,6,10-leg,o);r(14,29,6,10+leg,o);
 r(9,30,4,8-leg,pm);r(15,30,4,8+leg,ps);r(9,30,1,6-leg,ph);
 r(6,38-leg,8,3,o);r(14,38+leg,8,3,o);
 r(7,38-leg,6,1,'#846957');r(15,38+leg,6,1,'#615247');
 // Silhouette, layered cloth, folds and shoulder highlights.
 rows(4,17,[
 '.....OOOOO........','...OOCCCCCOO......','..OCHCCCCCMCOO....',
 '.OCHCCCCCCMCCMO...','.OCHCCCCCCMCCCMO..','OCCMCCCCCCMCCCMO..',
 'OCMCCCCCCCMCCMMO..','OCMCCCCCCCMCCMMO..','.OCCCCCCCCMCCMO...',
 '..OCCCCCCCMCMO....','..OCCCHCCMMCMO....','...OOOOOOOOOO.....'
 ],{O:o,C:cm,M:cs,H:ch});
 r(5,24,3,5,ss);r(6,24,2,4,sm);r(20,23,3,5,ss);r(20,23,2,3,sm);
 r(10,27,9,2,cs);r(11,27,3,1,ch);
 if(back){r(10,20,9,6,cs);r(11,20,7,5,cm);r(11,20,5,1,ch);}
 else{r(12,19,3,7,cs);r(12,19,2,3,sh);r(15,21,3,1,ch);r(15,24,1,1,ch);}
 if(style==='player'){
  if(back){r(9,18,12,10,o);r(10,19,10,8,'#896347');r(11,20,8,4,'#c09759');r(13,24,3,2,'#e3bb76');}
  else{for(let i=0;i<9;i++)r(9+Math.floor(i*.8),18+i,2,1,'#ad7d49');r(5,26,6,5,o);r(6,27,4,3,'#c39157');r(7,27,2,1,'#e7b96c');}
 }
 if(style==='samuel'&&!back){r(18,24,5,7,o);r(19,25,3,5,'#a05e3b');r(19,25,3,1,'#e2b379');}
 if((style==='katia'||style==='marcela'||style==='paula')&&!back){r(17,22,6,7,o);r(18,23,4,5,'#cbb17f');r(18,23,3,1,'#f1d9a5');}
 if(style==='ramon'&&!back){r(16,21,3,3,'#d5b879');r(17,22,1,1,'#877147');r(12,27,4,2,'#a8976b');}
 // Distinct original hair silhouettes, face ramps and asymmetric facial features.
 rows(4,1,[
 '.....OOOOOO.......','...OOHHHHHHOO.....','..OHHHHHHHHHHO....',
 '.OHHHHHHHHHHHHO...','.OHHLLLHHHHHHHHO..','OHHLLLLHHHHHHHHO..',
 'OHHLLHHHHHHHHHHO..','OHHHHHHHHHHHHHHO..','OHHHHHHHHHHHHHHO..',
 '.OHHHHHHHHHHHHHO..','.OHHHHHHHHHHHHO...','..OHHHHHHHHHHO....',
 '...OHHHHHHHHO.....','....OOOOOOOO......'
 ],{O:o,H:hm,L:hh});
 if(style==='katia'||style==='marcela'||style==='paula'){r(4,7,4,12,o);r(5,8,3,10,hm);r(19,8,4,12,o);r(20,9,2,10,hs);r(6,9,1,7,hh);}
 if(back){r(8,10,12,5,hs);r(9,10,7,4,hm);r(10,10,4,1,hh);r(11,15,6,3,ss);}
 else{
  rows(7,6,[
  '..SSSSSSS.....','.SHHHHHHHS....','SHHHHHHHHHS...','SHHHHHHHHHHS..',
  'SHHHHHHHHHHS..','SHHHEHHHEHHS..','SMHWEHHWEHMS..','SMMHHHHHHMMS..',
  '.SMHHMHHMMS...','..SMMMMMMS....','...SSSSSS.....'
  ],{S:ss,M:sm,H:sh,E:o,W:'#f4e8d5'});
  r(7,6,3,3,hm);r(10,6,5,1,hm);r(15,6,5,2,hs);r(20,9,2,4,hs);
  r(11,14,5,1,ss);r(11,16,6,2,sm);
  if(style==='samuel'){r(9,11,5,1,o);r(16,11,5,1,o);r(14,12,2,1,o);r(9,12,1,2,o);r(20,12,1,2,o);r(10,15,9,2,hh);r(12,17,5,1,hm);}
  if(style==='paula'){r(8,10,6,3,o);r(15,10,6,3,o);r(9,11,4,1,sh);r(16,11,4,1,sh);r(14,11,1,1,o);}
  if(style==='fabio'){r(9,14,10,3,hs);r(11,14,5,1,ss);}
  if(style==='katia'){r(8,14,2,2,cfg.accent);r(20,14,2,2,cfg.accent);}
 }
 if(style==='fabio'){r(5,2,18,2,'#737d86');r(4,4,2,11,'#4d5968');r(21,4,2,11,'#4d5968');}
 if(style==='ramon'){
  r(5,2,17,6,o);r(6,2,15,4,cm);r(7,2,12,1,ch);r(4,7,20,2,o);r(5,7,18,1,cs);r(12,3,4,3,cfg.accent);
 }
 frames.set(key,a);return a;
}
function jrpgSprite(ctx,x,y,style,scale=1,anim=0,dir=0){
 ctx.save();ctx.imageSmoothingEnabled=false;
 const portrait=ctx.canvas.id==='portrait';if(!portrait){ctx.fillStyle='#17192570';ctx.fillRect(Math.round(x-9*scale),Math.round(y-2*scale),18*scale,3*scale);}
 const img=actor(style,dir,anim>0?1:anim<0?2:0);
 if(portrait){ctx.drawImage(img,4,0,20,24,4,1,40,48);}
 else{ctx.drawImage(img,Math.round(x-14*scale),Math.round(y-41*scale),28*scale,42*scale);}
 ctx.restore();
}
const ramps={
 lobby_floor:['#5d5657','#766963','#948478','#b4a18b'],
 nature_floor:['#354e4c','#49635d','#6e8270','#93a08a'],
 memory_floor:['#8b694e','#b08b65','#d2b28a','#ead0a1'],
 lobby_wall:['#46444f','#625c64','#827574','#aa9683'],
 nature_wall:['#37434b','#4d6061','#688078','#90a79a'],
 memory_wall:['#80694f','#aa906a','#ccb48b','#e6d4ad'],
 wood:['#513a37','#795044','#a77450','#d1a46b'],
 stone:['#494b50','#666870','#92938d','#c3bcb0'],
 mosaic_blue:['#253f50','#3b6475','#659198','#9ebbb0'],
 mosaic_gold:['#68513c','#a17e50','#d0ac68','#edd29b']
};
function material(name){
 const m=document.createElement('canvas');m.width=m.height=32;
 const a=m.getContext('2d'), root=name.replace(/_\d+$/,''), pal=ramps[root]||ramps.stone;
 let seed=[...name].reduce((v,k)=>(v*31+k.charCodeAt(0))>>>0,19);
 const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const r=(x,y,w,h,col)=>{a.fillStyle=col;a.fillRect(x,y,w,h)};
 r(0,0,32,32,pal[1]);
 const wood=root==='wood', mosaic=root.startsWith('mosaic'), wall=root.includes('wall'), size=mosaic?8:wall?8:16;
 for(let y=0;y<32;y+=size)for(let x=0;x<32;x+=size){
  r(x,y,size,size,pal[0]);r(x+1,y+1,size-1,size-1,pal[1]);
  r(x+1,y+1,size-2,1,pal[2]);r(x+1,y+2,1,size-3,pal[2]);
  if(mosaic){r(x+3,y+3,2,2,pal[3]);r(x+5,y+5,1,1,pal[2]);}
  else if(!wood){for(let i=0;i<7;i++){const u=x+2+Math.floor(rng()*(size-3)),v=y+2+Math.floor(rng()*(size-3));r(u,v,1+(rng()>.8?1:0),1,pal[rng()>.65?0:2]);}}
 }
 if(wood){for(let y=1;y<32;y+=4){r(0,y,32,1,pal[0]);r(1,y+1,30,1,pal[2]);for(let j=0;j<4;j++)r(Math.floor(rng()*25),y+2,3,1,pal[3]);}}
 // Canvas satisfies the original engine's image-readiness checks.
 Object.defineProperties(m,{complete:{value:true},naturalWidth:{value:32}});
 return m;
}
const gbaMaterials=Object.fromEntries(Object.keys(originalTextures).map(n=>[n,material(n)]));
const conceptFrames=new Map();
function conceptSprite(ctx,x,y,style,scale=1,anim=0,dir=0){
 const raw=window.MuseoConceptSprites?.[style];
 if(!raw)return jrpgSprite(ctx,x,y,style,scale,anim,dir);
 let img=conceptFrames.get(style);
 if(!img){
  img=document.createElement('canvas');img.width=raw.rows[0].length;img.height=raw.rows.length;
  const c=img.getContext('2d');
  raw.rows.forEach((row,j)=>[...row].forEach((v,i)=>{if(v!=='.'){c.fillStyle=raw.colors[parseInt(v,16)];c.fillRect(i,j,1,1);}}));
  conceptFrames.set(style,img);
 }
 ctx.save();ctx.imageSmoothingEnabled=false;
 if(ctx.canvas.id==='portrait'){
  ctx.drawImage(img,0,0,img.width,24,Math.floor((48-img.width*2)/2),0,img.width*2,48);
 }else{
  ctx.fillStyle='#17192570';ctx.fillRect(Math.round(x-9*scale),Math.round(y-2*scale),18*scale,3*scale);
  ctx.translate(Math.round(x),Math.round(y-(anim?1:0)*scale));if(style==='player'&&(dir===1||dir===3))ctx.scale(-1,1);
  ctx.drawImage(img,Math.round(-img.width*scale/2),-img.height*scale,img.width*scale,img.height*scale);
 }
 ctx.restore();
}
const packs={classic:{title:'Clásico 0.3',desc:'Sprites y materiales originales.',render:baseSprite,materials:originalTextures},gba:{title:'JRPG · GBA',desc:'Pixel art original de 16 bits, siluetas y materiales trabajados.',render:jrpgSprite,materials:gbaMaterials},concept:{title:'Museo · Arte original',desc:'Estilo recomendado: siete personajes con arte del museo.',render:conceptSprite,materials:gbaMaterials,materialKey:'gba'}};
let choice={characters:'concept',materials:'gba'};
// One-time default change for this release; subsequent choices are preserved.
try{const s=JSON.parse(localStorage.getItem('museo.beta.visual.v2')||'null');if(s&&packs[s.characters]&&packs[s.materials])choice=s;}catch(e){}
function apply(next){
 choice={...choice,...next};
 if(!packs[choice.characters]||!packs[choice.materials])choice={characters:'concept',materials:'gba'};
 Object.assign(textures,packs[choice.materials].materials);
 document.documentElement.dataset.characters=choice.characters;
 document.documentElement.dataset.materials=choice.materials;
 try{localStorage.setItem('museo.beta.visual.v2',JSON.stringify(choice));}catch(e){}
}
sprite=function(ctx,x,y,style,scale=1,anim=0){
 if(choice.characters==='classic')return baseSprite(ctx,x,y,style,scale,anim);
 let dir=style==='player'?p.dir||0:0;
 if(style==='player'&&ctx===g&&path.length){const q=path[0],dx=q.x-p.x,dy=q.y-p.y;dir=(dx+dy<0?2:0)+(dx-dy<0?1:0);p.dir=dir;}
 packs[choice.characters].render(ctx,x,y,style,scale,anim,dir);
};
const css=document.createElement('style');css.textContent=
'.visual-picker{margin:15px 0 8px;max-width:560px}.visual-picker h3{font-size:11px;letter-spacing:.13em;text-transform:uppercase;color:var(--gold);margin:0 0 8px}.visual-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.visual-card{padding:8px;text-align:left;background:#24283de8;border:1px solid #7b796b;color:#f5e6ce;min-width:0}.visual-card[aria-pressed=true]{border:2px solid #eac77f;background:#414038;padding:7px}.visual-card canvas{display:block;width:100%;height:auto;aspect-ratio:156/64;image-rendering:pixelated;background:#151e2c;object-fit:contain}.visual-card strong{display:block;font-size:12px;margin-top:5px}.visual-card span{font-size:10px;color:#d4c5ae;display:block;line-height:1.2}.visual-custom{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}.visual-custom label{display:flex;align-items:center;gap:5px;font-size:11px;color:#d8cebd}.visual-custom select{font:inherit;background:#24283b;color:#f7e6cd;border:1px solid #aa8554;padding:4px;max-width:155px}.visual-caption{font-size:10px;color:#c4baa9;margin-top:6px}.intro{overflow:auto;align-items:center;padding-block:20px}.intro-content{max-width:560px;width:100%}.intro h1{font-size:clamp(32px,5vw,66px);margin:10px 0}.intro h2{margin-bottom:8px}.intro .primary{margin-top:8px}.intro small{margin-top:10px}@media(max-height:660px){.intro h1{font-size:38px}.intro p{font-size:12px;margin:5px 0}.intro h2{font-size:18px}.visual-card canvas{max-height:65px}.intro-content{margin:auto 0}}';
 document.head.append(css);
function preview(canvas,id){
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.fillStyle='#263340';ctx.fillRect(0,0,156,64);
 const list=['lobby_floor_0','mosaic_blue','wood','memory_floor_0'];
 for(let i=0;i<4;i++){const im=packs[id].materials[list[i]];if(im&&im.complete&&im.naturalWidth)ctx.drawImage(im,i*39,50,39,14);else{ctx.fillStyle=['#776963','#3d6475','#795044','#b08b65'][i];ctx.fillRect(i*39,50,39,14);}}
 const names=id==='classic'?['player','samuel','katia','ramon']:['player','samuel','katia','ramon','paula','fabio','marcela'];names.forEach((n,i)=>packs[id].render(ctx,(i+.5)*156/names.length,49,n,id==='classic'?1:.72,0,0));
}
function picker(parent){
 const section=document.createElement('section');section.className='visual-picker';
 section.innerHTML='<h3>Pack visual</h3><div class="visual-grid"></div><div class="visual-custom"><label>Personajes <select data-field="characters"></select></label><label>Escenario <select data-field="materials"></select></label></div><div class="visual-caption">Siete personajes disponibles en cada estilo. Puedes combinar personajes y escenarios. La selección se guarda en este navegador.</div>';
 const grid=section.querySelector('.visual-grid');
 function refresh(){
  section.querySelectorAll('button[data-pack]').forEach(b=>b.setAttribute('aria-pressed',String(choice.characters===b.dataset.pack&&choice.materials===(packs[b.dataset.pack].materialKey||b.dataset.pack))));
  section.querySelectorAll('select').forEach(s=>s.value=choice[s.dataset.field]);
  section.querySelectorAll('canvas[data-pack]').forEach(c=>preview(c,c.dataset.pack));
 }
 for(const [id,pack] of Object.entries(packs)){
  const b=document.createElement('button');b.type='button';b.className='visual-card';b.dataset.pack=id;
  b.innerHTML='<canvas width="156" height="64" data-pack="'+id+'" aria-hidden="true"></canvas><strong>'+pack.title+'</strong><span>'+pack.desc+'</span>';
  b.onclick=()=>{apply({characters:id,materials:pack.materialKey||id});refresh();};grid.append(b);
 }
 section.querySelectorAll('select').forEach(s=>{for(const [id,pack] of Object.entries(packs)){if(s.dataset.field==='materials'&&pack.materialKey)continue;const op=document.createElement('option');op.value=id;op.textContent=pack.title;s.append(op);}s.onchange=()=>{apply({[s.dataset.field]:s.value});refresh();};});
 parent.append(section);refresh();
 for(const im of Object.values(originalTextures))if(!im.complete)im.addEventListener('load',()=>{if(section.isConnected)refresh();},{once:true});
 return section;
}
apply(choice);
const intro=document.querySelector('.intro-content'), start=document.getElementById('start');
const section=picker(intro);intro.insertBefore(section,start);
const small=intro.querySelector('small');if(small)small.textContent='V1.2.2 BETA · AVENTURA ISOMÉTRICA · PACKS VISUALES';
pause=function(){basePause();const m=document.getElementById('modal'), pick=picker(m);m.insertBefore(pick,document.getElementById('close'));};
window.MuseoVisualPacks={list:()=>Object.keys(packs),get:()=>({...choice}),set:(next)=>apply(next),version:'1.2.2'};
})();