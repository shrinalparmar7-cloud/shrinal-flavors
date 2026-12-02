const toggle=document.getElementById('menuToggle');
const nav=document.getElementById('mainNav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
let selected='all';
const cards=[...document.querySelectorAll('.menu-card')];
const search=document.getElementById('menuSearch');
function filterMenu(){const term=search.value.toLowerCase().trim();let visible=0;cards.forEach(card=>{const matchCategory=selected==='all'||card.dataset.category===selected;const matchText=(card.dataset.name+' '+card.textContent).toLowerCase().includes(term);const show=matchCategory&&matchText;card.hidden=!show;if(show)visible++;});document.getElementById('noResults').hidden=visible!==0;}
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelector('.filter.active').classList.remove('active');button.classList.add('active');selected=button.dataset.category;filterMenu();}));
search.addEventListener('input',filterMenu);
