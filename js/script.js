// Theme toggle with localStorage
(function(){
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const stored = localStorage.getItem('theme');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  if(stored === 'light' || (!stored && prefersLight)){
    root.classList.add('light');
  }
  function setTheme(next){
    root.classList.toggle('light', next === 'light');
    localStorage.setItem('theme', next);
  }
  toggle?.addEventListener('click', ()=>{
    const next = root.classList.contains('light') ? 'dark' : 'light';
    setTheme(next);
  });
})();

// Mobile nav toggle
(function(){
  const btn = document.getElementById('navToggle');
  const list = document.getElementById('primaryNav');
  if(!btn || !list) return;
  btn.addEventListener('click', ()=>{
    const open = list.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
  });
  list.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=>{
    list.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
  }));
})();

// Smooth scroll for same-page links
(function(){
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', (e)=>{
      const href = link.getAttribute('href');
      if(!href || href.length < 2) return;
      const target = document.querySelector(href);
      if(target){
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.pushState(null, '', href);
      }
    });
  });
})();

// Current year
document.getElementById('year').textContent = String(new Date().getFullYear());


// Make project cards open GitHub repo on click (fallback to "Código" link)
(function(){
  const cards = document.querySelectorAll('.project');
  function getRepoHref(card){
    const data = card.getAttribute('data-repo');
    if(data) return data;
    const a = card.querySelector('.project__links a[href*="github.com"]');
    return a?.href;
  }
  cards.forEach(card => {
    card.addEventListener('click', (ev)=>{
      if(ev.target && ev.target.closest('a')) return; // let inner links work normally
      const href = getRepoHref(card);
      if(href){
        window.open(href, '_blank', 'noopener');
      }
    });
    card.addEventListener('keydown', (ev)=>{
      if((ev.key === 'Enter' || ev.key === ' ') && !ev.target.closest('a')){
        ev.preventDefault();
        const href = getRepoHref(card);
        if(href){
          window.open(href, '_blank', 'noopener');
        }
      }
    });
  });
})();

