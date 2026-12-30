const langBtn=document.getElementById('language');
const themeBtn=document.getElementById('theme');
let lang='es';
function switchLang(next){
  lang=next; document.documentElement.lang=next;
  document.querySelectorAll('[data-es][data-en]').forEach(el=>{
    const value=el.dataset[next];
    if(value.includes('<em>')||value.includes('<br>')) el.innerHTML=value;
    else el.textContent=value;
  });
  langBtn.textContent=next==='es'?'EN ↗':'ES ↗';
}
langBtn.addEventListener('click',()=>switchLang(lang==='es'?'en':'es'));

function setTheme(theme){
  const dark=theme==='dark';
  document.body.classList.toggle('dark',dark);
  themeBtn.textContent=dark?'☀':'☾';
  themeBtn.setAttribute('aria-label',dark?'Activar modo claro':'Activar modo oscuro');
  document.querySelector('meta[name="theme-color"]').setAttribute('content',dark?'#000000':'#F5F3ED');
  localStorage.setItem('ikki-theme',theme);
}
const savedTheme=localStorage.getItem('ikki-theme');
setTheme(savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
themeBtn.addEventListener('click',()=>setTheme(document.body.classList.contains('dark')?'light':'dark'));
document.getElementById('year').textContent=new Date().getFullYear();
