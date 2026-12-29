const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const money=v=>Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const MARKS={orbit:'<circle cx="50" cy="50" r="12"/><ellipse cx="50" cy="50" rx="44" ry="18" transform="rotate(-25 50 50)"/>',
prism:'<path d="M50 10L90 82H10ZM50 10L60 82"/>',vertex:'<path d="M10 85L40 35l15 25 15-45 20 70"/>',
aurora:'<path d="M10 70Q35 5 55 50T90 30M10 85Q40 40 60 70T90 55"/>',pulse:'<path d="M5 52h22l10-30 18 58 12-40 8 12h20"/>',
nebula:'<circle cx="50" cy="50" r="14"/><path d="M50 8v18M50 74v18M8 50h18M74 50h18M20 20l12 12M68 68l12 12M80 20L68 32M32 68L20 80"/>',
flux:'<path d="M10 35c25-30 45 30 80 0M10 65c25-30 45 30 80 0"/>',root:'<path d="M50 90V45C20 50 12 30 14 12c28 0 38 14 36 33 0-25 14-35 36-33 2 22-12 38-36 33"/>',
signal:'<circle cx="50" cy="50" r="6"/><path d="M32 32a26 26 0 000 36M68 32a26 26 0 010 36M20 20a42 42 0 000 60M80 20a42 42 0 010 60"/>'};
const mark=m=>`<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true">${MARKS[m]||MARKS.orbit}</svg>`;
const theme=t=>Object.entries(t).forEach(([k,v])=>document.documentElement.style.setProperty('--'+k,v));
const publicado=()=>fetch('data.json',{cache:'no-store'}).then(r=>r.json());
