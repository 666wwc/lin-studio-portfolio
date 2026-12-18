const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.project-card');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.toggle('active', item === button));
  const category = button.dataset.filter;
  cards.forEach(card => { card.hidden = category !== 'all' && card.dataset.category !== category; });
}));
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.topbar nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
}));

const modelDialog=document.querySelector("#model-dialog");document.querySelector(".model-open")?.addEventListener("click",()=>modelDialog.showModal());modelDialog?.querySelector("[data-close]")?.addEventListener("click",()=>modelDialog.close());modelDialog?.addEventListener("click",event=>{if(event.target===modelDialog)modelDialog.close()});
