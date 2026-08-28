const games=[{name:'Valorant',meta:'Riot Games • Competitive'},{name:'Counter-Strike 2',meta:'Valve • Competitive'},{name:'Grand Theft Auto V',meta:'Rockstar Games • Open World'},{name:'Fortnite',meta:'Epic Games • Battle Royale'},{name:'Apex Legends',meta:'EA • Battle Royale'},{name:'Minecraft',meta:'Mojang • Sandbox'}];
const titles={home:'خوش اومدی 👋',library:'کتابخانه بازی‌ها',downloads:'دانلودها',settings:'تنظیمات کلاینت'};
const toast=document.getElementById('toast');
function showToast(text){toast.textContent=text;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2200)}
function card(g){return `<article class="game"><div><div class="game-cover">${g.name}</div><p>${g.meta}</p></div><div class="game-footer"><span>آماده اجرا</span><button class="play" data-game="${g.name}">اجرا</button></div></article>`}
function render(list=games){document.getElementById('recentGames').innerHTML=list.slice(0,3).map(card).join('');document.getElementById('libraryGames').innerHTML=list.map(card).join('')}
function navigate(view){document.querySelectorAll('.view').forEach(v=>v.classList.remove('active-view'));document.getElementById(view).classList.add('active-view');document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===view));document.getElementById('pageTitle').textContent=titles[view]}
document.addEventListener('click',e=>{const nav=e.target.closest('.nav-item');if(nav)navigate(nav.dataset.view);const target=e.target.closest('[data-view-target]');if(target)navigate(target.dataset.viewTarget);const play=e.target.closest('.play');if(play)showToast(`اجرای ${play.dataset.game} به موتور Launcher متصل خواهد شد.`);if(e.target.closest('#searchBtn')){navigate('library');document.getElementById('gameSearch').focus()}});
document.getElementById('gameSearch').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();render(games.filter(g=>g.name.toLowerCase().includes(q)))});
render();
