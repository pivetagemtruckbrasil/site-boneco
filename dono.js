(async()=>{
let s;try{s=JSON.parse(localStorage.rascunho)}catch{}
s=s||await publicado();
let ag=[];try{ag=JSON.parse(localStorage.agenda)||[]}catch{}
const L={brand:'Marca',domain:'Domínio',bannerTitle:'Título do banner',bannerSubtitle:'Texto do banner',bannerCta:'Botão do banner',bannerCtaAlign:'Alinhamento do botão (left, center, right)',title:'Título',highlight:'Destaque',subtitle:'Subtítulo',whatsapp:'WhatsApp',email:'E-mail',city:'Cidade',state:'Estado',instagram:'Instagram',couponCode:'Cupom',couponDiscount:'Desconto (%)',couponActive:'Cupom ativo',motion:'Movimento no banner',name:'Nome',price:'Preço',category:'Categoria',description:'Descrição'};
const field=(path,k,v)=>`<label>${L[k]||k} <input data-p="${path}" type="${typeof v==='boolean'?'checkbox':typeof v==='number'?'number':'text'}" ${v===true?'checked':''} value="${esc(v)}"></label>`;
const foto=(path,t)=>`<label>${t}<input type="file" accept="image/*" data-f="${path}"></label>`;
const save=()=>{try{localStorage.rascunho=JSON.stringify(s)}catch{alert('Imagens grandes demais para o rascunho. Baixe o data.json agora.')}};
const baixar=(n,o)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,1)],{type:'application/json'}));a.download=n;a.click()};
function draw(){theme(s.theme);ag.sort((a,b)=>(a.d+a.h).localeCompare(b.d+b.h));
$('#app').innerHTML=`<h2>Painel do dono</h2><p><button data-a="pub">Baixar data.json para publicar</button> <a class="btn" href="index.html?previa" target="_blank">Ver prévia</a> <button data-a="reset">Descartar rascunho</button></p>
<fieldset><legend>Agenda</legend><label>Data<input id="d" type="date"></label><label>Hora<input id="h" type="time"></label><label>Cliente e serviço<input id="c"></label><button data-a="ag">Agendar</button> <button data-a="bkp">Salvar cópia da agenda</button>
${ag.map((x,i)=>`<p class="row">${esc(x.d.split('-').reverse().join('/'))} ${esc(x.h)} ${esc(x.c)}<button data-x="${i}">Excluir</button></p>`).join('')||'<p>Nenhum horário marcado.</p>'}</fieldset>
<fieldset><legend>Textos e contato</legend>${Object.entries(s).filter(([k,v])=>typeof v!=='object'&&k!=='avatar'&&k!=='banner').map(([k,v])=>field(k,k,v)).join('')}${foto('avatar','Foto do perfil')}${foto('banner','Imagem do banner')}</fieldset>
<fieldset><legend>Cores</legend>${Object.entries(s.theme).map(([k,v])=>`<label>${k}<input type="color" data-p="theme.${k}" value="${esc(v)}"></label>`).join('')}</fieldset>
${s.products.map((p,i)=>`<fieldset><legend>${esc(p.name)}</legend>${['name','price','category','description'].map(k=>field(`products.${i}.${k}`,k,p[k])).join('')}${foto(`products.${i}.image`,'Imagem do logotipo')}<button data-r="${i}">Excluir produto</button></fieldset>`).join('')}<button data-a="add">Adicionar produto</button>`}
const set=(p,v)=>{const k=p.split('.'),last=k.pop();k.reduce((o,x)=>o[x],s)[last]=v;save()};
document.addEventListener('change',e=>{const t=e.target;
if(t.dataset.p){set(t.dataset.p,t.type==='checkbox'?t.checked:t.type==='number'?Number(t.value):t.value);theme(s.theme)}
if(t.dataset.f&&t.files[0]){const img=new Image();img.onload=()=>{const c=document.createElement('canvas'),r=Math.min(1,1200/img.width);c.width=img.width*r;c.height=img.height*r;c.getContext('2d').drawImage(img,0,0,c.width,c.height);set(t.dataset.f,c.toDataURL('image/webp',.8));alert('Imagem adicionada.')};img.src=URL.createObjectURL(t.files[0])}});
document.addEventListener('click',e=>{const d=e.target.dataset;
if(d.a==='pub')return baixar('data.json',s);
if(d.a==='bkp')return baixar('agenda.json',ag);
if(d.a==='reset'){if(confirm('Descartar as alterações não publicadas?')){localStorage.removeItem('rascunho');location.reload()}return}
if(d.a==='add'){s.products.push({id:String(Date.now()),mark:'orbit',name:'Novo logotipo',price:0,category:'',description:''})}
else if(d.a==='ag'){if(!$('#d').value||!$('#c').value)return alert('Preencha data e cliente.');ag.push({d:$('#d').value,h:$('#h').value,c:$('#c').value})}
else if(d.x)ag.splice(d.x,1);
else if(d.r){if(!confirm('Excluir este produto?'))return;s.products.splice(d.r,1)}
else return;
save();localStorage.agenda=JSON.stringify(ag);draw()});
draw();
})();
