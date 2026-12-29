(async()=>{
let s=await publicado();
if(location.search.includes('previa'))try{s=JSON.parse(localStorage.rascunho)||s}catch{}
theme(s.theme);document.title=s.domain;
const cart=[];
$('#app').innerHTML=`<header class="wrap">${s.avatar?`<img src="${esc(s.avatar)}" alt="">`:''}<strong>${esc(s.brand)}</strong><a class="btn" href="#carrinho">Carrinho (<span id="n">0</span>)</a></header>
<section class="banner ${s.motion?'motion':''}">${s.banner?`<img src="${esc(s.banner)}" alt="">`:''}<div><h2>${esc(s.bannerTitle)}</h2><p>${esc(s.bannerSubtitle)}</p><div style="text-align:${esc(s.bannerCtaAlign)}"><a class="btn" href="#catalogo">${esc(s.bannerCta)}</a></div></div></section>
<main class="wrap"><h1>${esc(s.title)} ${esc(s.highlight)}</h1><p>${esc(s.subtitle)}</p>
<div class="grid" id="catalogo">${s.products.map((p,i)=>`<article class="item">${p.image?`<img class="foto" src="${esc(p.image)}" alt="${esc(p.name)}">`:mark(p.mark)}<h3>${esc(p.name)}</h3><small>${esc(p.category)}</small><p>${esc(p.description)}</p><div class="row"><strong>${money(p.price)}</strong><button data-add="${i}">Adicionar</button></div></article>`).join('')}</div>
<section class="cart" id="carrinho"><h2>Seu pedido</h2><div id="itens">Adicione um logotipo para começar.</div>
${s.couponActive?'<label>Cupom<input id="cupom"></label>':''}<p id="total"></p>
<label>Seu nome<input id="nome"></label><label>Data desejada para atendimento<input id="data" type="date"></label><button id="enviar">Enviar pelo WhatsApp</button></section></main>
<footer class="wrap"><a style="color:inherit" href="dono.html">Painel do dono</a><br>${esc(s.city)} - ${esc(s.state)}<br><a style="color:inherit" href="https://instagram.com/${esc(s.instagram.replace('@',''))}">${esc(s.instagram)}</a><br><a style="color:inherit" href="mailto:${esc(s.email)}">${esc(s.email)}</a></footer>`;
const total=()=>{let t=cart.reduce((a,p)=>a+Number(p.price),0);if(s.couponActive&&$('#cupom').value.trim().toUpperCase()===s.couponCode.toUpperCase())t*=1-s.couponDiscount/100;return t};
const draw=()=>{$('#n').textContent=cart.length;$('#itens').innerHTML=cart.map((p,i)=>`<p class="row">${esc(p.name)}, ${money(p.price)}<button data-del="${i}">Remover</button></p>`).join('')||'Adicione um logotipo para começar.';$('#total').textContent='Total: '+money(total())};
document.addEventListener('click',e=>{const d=e.target.dataset;if(d.add){cart.push(s.products[d.add]);draw()}if(d.del){cart.splice(d.del,1);draw()}});
document.addEventListener('input',draw);
$('#enviar').onclick=()=>{if(!cart.length)return $('#total').textContent='Adicione um logotipo antes de enviar.';
const m=`Olá! Sou ${$('#nome').value}. Quero: ${cart.map(p=>p.name).join(', ')}. Total: ${money(total())}. Data desejada: ${$('#data').value.split('-').reverse().join('/')}`;
window.open(`https://wa.me/${s.whatsapp}?text=${encodeURIComponent(m)}`)};
})();
