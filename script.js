const themeBtn=document.getElementById('theme');
function setTheme(theme){
  const dark=theme==='dark';
  document.body.classList.toggle('dark',dark);
  themeBtn.textContent=dark?'Modo claro':'Modo oscuro';
  themeBtn.setAttribute('aria-label',dark?'Cambiar a modo claro':'Cambiar a modo oscuro');
  themeBtn.setAttribute('aria-pressed',String(dark));
  document.querySelector('meta[name="theme-color"]').setAttribute('content',dark?'#080808':'#F5F3ED');
  localStorage.setItem('ikki-theme',theme);
}
setTheme(localStorage.getItem('ikki-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
themeBtn.addEventListener('click',()=>setTheme(document.body.classList.contains('dark')?'light':'dark'));
document.getElementById('year').textContent=new Date().getFullYear();
const modal=document.getElementById('video-modal'),player=modal.querySelector('video');
document.querySelectorAll('[data-video]').forEach(btn=>btn.addEventListener('click',()=>{
  player.src=btn.dataset.video;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  player.play().catch(()=>{});
}));
function closeVideo(){
  player.pause();player.removeAttribute('src');player.load();
  modal.classList.remove('open');modal.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
}
modal.querySelector('.modal-close').addEventListener('click',closeVideo);
modal.addEventListener('click',e=>{if(e.target===modal)closeVideo();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))closeVideo();});


// Menu hamburguesa para navegacion movil
const menuToggle=document.getElementById('menu-toggle');
const primaryNav=document.getElementById('primary-nav');
function closeMenu(){
  primaryNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
  menuToggle.setAttribute('aria-label','Abrir menú');
}
menuToggle.addEventListener('click',()=>{
  const isOpen=menuToggle.getAttribute('aria-expanded')==='true';
  if(isOpen){closeMenu();return;}
  primaryNav.classList.add('open');
  menuToggle.setAttribute('aria-expanded','true');
  menuToggle.setAttribute('aria-label','Cerrar menú');
});
primaryNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
window.addEventListener('resize',()=>{if(window.innerWidth>700)closeMenu();});
