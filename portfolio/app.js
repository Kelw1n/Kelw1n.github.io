const $ = selector => document.querySelector(selector);
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const projects=[
  {
    id:'strain',name:'STRAIN',platform:'iOS · Android',repo:'Kelw1n/STRAIN',
    title:'Силовые тренировки и питание на iPhone и Android',
    intro:'Пять готовых программ и конструктор своего плана. STRAIN рассчитывает веса, подсказывает разминку и сохраняет каждый подход. После тренировки можно сравнить результаты за несколько недель.',
    views:[
      ['План','hub.jpg','План на день, серия тренировок и цель на неделю. Карточки можно переставить, чтобы нужная информация была под рукой.'],
      ['Подходы','work.jpg','Веса для разминки, рабочие подходы и таймер отдыха на одном экране.'],
      ['Прогресс','progress.jpg','В сводке за три месяца видно, сколько тренировок прошло, сколько времени вы провели в зале и какой объём подняли.'],
      ['Питание','nutrition.jpg','Дневная цель по калориям, белкам, жирам и углеводам. Приёмы пищи можно записывать вручную или добавлять по фото.'],
      ['Лента','feed.jpg','Делитесь тренировками с друзьями. К результатам можно прикрепить фотографии и отметить, насколько тяжёлым было занятие.'],
      ['Профиль','profile.jpg','Календарь за год показывает регулярность тренировок. В профиле также собраны достижения и публикации.']
    ]
  },
  {
    id:'upk',name:'404-UPK',platform:'Веб · Командный проект',repo:'404-upk/404-upk',
    title:'Цифровой помощник колледжа ДГУ',
    intro:'В аудитории сломался проектор. Кому об этом написать? Вместе с командой мы сделали сервис, который связывает студентов с сотрудниками колледжа через QR-код на двери.',
    views:[
      ['Заявка','upk.webp','Студент сканирует код и описывает проблему. Помощник уже знает номер кабинета, предлагает простые проверки и готовит заявку. Регистрация не нужна.'],
      ['Доска','staff.webp','Сотрудники видят новые заявки, берут их в работу и меняют статус. По номеру заявки студент может узнать, что происходит с его обращением.'],
      ['Карта','map.webp','На поэтажном плане можно найти нужную аудиторию и увидеть, где уже занимаются неисправностью.']
    ]
  },
  {
    id:'tweakgrid',name:'TweakGrid',platform:'Windows · C++20',repo:'Kelw1n/TweakGrid',
    title:'Настройки Windows с возможностью отката',
    intro:'Соберите изменения в очередь, проверьте их перед применением и сохраните выбор в профиль. Приложение запоминает исходные значения, чтобы к ним можно было вернуться.',
    views:[
      ['Обзор','grid.jpg','Настройки Windows 10 и 11 собраны в одном окне. Слева находятся разделы программы, в центре — список параметров, справа — детали выбранного пункта.'],
      ['Список','grid.jpg','Поиск и фильтры помогают найти параметр, а избранное — сохранить часто используемые настройки под рукой.','scale(1.95) translate(5%,8%)'],
      ['Детали','grid.jpg','В правой панели можно проверить сведения о выбранной настройке и текущее значение, прежде чем добавить её в очередь.','scale(2.4) translate(-28%,25%)']
    ]
  },
  {
    id:'zapret',name:'Zapret UI',platform:'Windows · Rust',repo:'Kelw1n/zapret-ui',
    title:'Управление сетевыми инструментами',
    intro:'Нативная панель для Flowseal Zapret и локального TG WS Proxy. Управление запуском, настройка прокси и обновление ядра доступны в одном окне.',
    views:[
      ['Zapret','zap.png','На главном экране можно выбрать стратегию, запустить или остановить процесс и проверить его состояние.'],
      ['Telegram','tg.png','Для локального прокси можно выбрать порт и скопировать ссылку с настройками для Telegram Desktop.'],
      ['Обновления','updates.png','Здесь можно проверить версию ядра Flowseal, установить обновление или вернуться к предыдущему выпуску.']
    ]
  }
];

const covers={
  strain:['phones','hub.jpg','progress.jpg','nutrition.jpg'],
  upk:['college','upk.webp'],
  tweakgrid:['grid','grid.jpg'],
  zapret:['proxy','zap.png']
};
const dialog = $('dialog');
projects.forEach(p=>{
  const [style,...images]=covers[p.id];
  const button=document.createElement('button');
  button.id=p.id;
  button.className='card';
  button.setAttribute('aria-haspopup','dialog');
  button.innerHTML=`
    <span class="art ${style}">${images.map(src=>'<img alt="" loading="lazy" src="'+src+'">').join('')}</span>
    <span class="title">${p.name}<i class="circle" aria-hidden="true">+</i></span>
    <span class="desc">${p.title}</span>`;
  $('.cards').append(button);
  button.onclick=()=>visit(p);
});

const expandIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/></svg>';
let closeTimer;
function projectUrl(p,index){
  return '#project/'+p.id+'/'+(index+1);
}
function visit(p){
  history.pushState({fromPortfolio:true},'',projectUrl(p,0));
  openProject(p,0);
}
function openProject(p,first=0){
  clearTimeout(closeTimer);
  const detail=$('#detail'),fresh=!dialog.open;
  document.title=p.name+' — Kelw1n';
  const source=$('#'+p.id+' .art').getBoundingClientRect();
  const next=projects[(projects.indexOf(p)+1)%projects.length];

  dialog.dataset.project=p.id;
  dialog.classList.remove('out','zoom');
  detail.innerHTML=`
    <div class="exhibit">
      <button class="frame" aria-label="Увеличить скриншот" aria-pressed="false">
        <span class="screen"><img alt="" draggable="false"></span>
        <span class="expand">${expandIcon}</span>
      </button>
      <div class="tabs" role="group" aria-label="Экраны приложения">
        ${p.views.map(([label,src],i)=>`<button title="${label}" aria-label="${label}"><img src="${src}" style="transform:${p.views[i][3]||'none'}" alt=""></button>`).join('')}
      </div>
    </div>
    <div class="info">
      <div class="platform">${p.platform}</div>
      <h2 tabindex="-1" id="name">${p.name}</h2>
      <p>${p.intro}</p>
      <div class="caption" aria-live="polite">
        <div><strong></strong><span></span></div>
        <p class="note"></p>
      </div>
      <div class="resources">
        <a class="btn solid" href="https://github.com/${p.repo}" target="_blank" rel="noopener"><svg><use href="#gh"/></svg>GitHub</a>
        <button class="copyLink">Скопировать ссылку</button>
      </div>
      <button class="nextProject"><span>Следующий проект</span><strong>${next.name}</strong></button>
    </div>`;
  const frame=$('.frame'),img=$('.screen img'),tabs=detail.querySelectorAll('.tabs button');
  let active=first,start,swiped=false,zoomed=false;
  function show(index,initial=false){
    const direction=Math.sign(index-active);
    active=(index+p.views.length)%p.views.length;
    const [label,src,note,zoom]=p.views[active];
    tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===active));
    $('.caption strong').textContent=label;
    $('.caption span').textContent=(active+1)+' / '+tabs.length;
    $('.note').textContent=note;
    img.alt=p.name+' — '+label;
    img.style.setProperty('--crop',zoom||'none');
    if(img.getAttribute('src')!==src){
      img.src=src;
      if(!initial&&!reduced.matches){
        img.animate([{opacity:.15,translate:direction*26+'px 0'},{opacity:1,translate:'0px 0'}],{duration:420,easing:'cubic-bezier(.16,1,.3,1)'});
      }
    }
    if(!initial){
      history.replaceState(history.state,'',projectUrl(p,active));
      chime(440+active*32,.022);
    }
  }
  function enlarge(value){
    zoomed=value;
    dialog.classList.toggle('zoom',value);
    frame.setAttribute('aria-pressed',value);
    frame.setAttribute('aria-label',value?'Вернуть обычный размер':'Увеличить скриншот');
    $('.info').inert=value;
    $('.tabs').inert=value;
    frame.focus({preventScroll:true});
    frame.scrollLeft=0;
    $('.close').setAttribute('aria-label',value?'Свернуть изображение':'Закрыть');
  }
  frame.onclick=e=>{if(!swiped||!e.detail)enlarge(!zoomed);swiped=false};
  frame.onpointerdown=()=>{swiped=false};
  $('.close').setAttribute('aria-label','Закрыть');
  $('.close').onclick=()=>zoomed?enlarge(false):dismiss();
  dialog.oncancel=e=>{e.preventDefault();$('.close').click()};
  tabs.forEach((tab,i)=>tab.onclick=()=>show(i));
  dialog.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();
    show(active+(e.key==='ArrowRight'?1:-1));
    if(!zoomed)tabs[active].focus({preventScroll:true});
  };
  frame.ontouchstart=e=>{swiped=false;start=e.touches.length===1?e.touches[0]:null};
  frame.ontouchend=e=>{
    if(!start||(zoomed&&p.id!=='strain'&&innerWidth<=650))return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>Math.max(38,Math.abs(dy)*1.3)){
      swiped=true;
      show(active+(dx<0?1:-1));
    }
    start=null;
  };
  const copy=$('.copyLink');
  let reset;
  copy.onclick=async()=>{
    try{
      await navigator.clipboard.writeText(location.href);
      copy.textContent='Ссылка скопирована';
    }catch{
      const field=document.createElement('input');
      field.value=location.href;
      field.readOnly=true;
      field.setAttribute('aria-label','Ссылка на экран');
      copy.after(field);
      field.select();
      field.onblur=()=>field.remove();
    }
    clearTimeout(reset);
    reset=setTimeout(()=>copy.textContent='Скопировать ссылку',1800);
  };
  $('.nextProject').onclick=()=>{
    history.replaceState(history.state,'',projectUrl(next,0));
    openProject(next);
  };
  show(first,true);
  chime(329.63,.042);
  if(fresh)dialog.showModal();
  else $('#name').focus({preventScroll:true});
  detail.scrollTop=0;
  if(!reduced.matches){
    const ease='cubic-bezier(.22,1,.32,1)';
    if(fresh&&source.width>0&&source.top<innerHeight&&source.bottom>0){
      const target=dialog.getBoundingClientRect();
      const cut=[source.top-target.top,target.right-source.right,target.bottom-source.bottom,source.left-target.left].map(x=>Math.max(0,x)+'px').join(' ');
      dialog.animate([{clipPath:'inset('+cut+' round 8px)'},{clipPath:'inset(0px round 0px)'}],{duration:585,easing:ease});
    }
    $('.info').animate([{opacity:0,translate:'0 24px'},{opacity:1,translate:'0 0'}],{duration:550,delay:fresh?140:40,fill:'backwards',easing:ease});
    $('.screen').animate([{scale:.88,opacity:.08},{scale:1,opacity:1}],{duration:740,easing:ease});
  }
}
function dismiss(){
  if(!dialog.open || dialog.classList.contains('out'))return;
  if(history.state?.fromPortfolio)history.back();
  else{
    history.replaceState(null,'','#projects');
    $('#projects').scrollIntoView({behavior:'instant'});
    closeProject();
  }
}
function closeProject(){
  if(!dialog.open||dialog.classList.contains('out'))return;
  dialog.classList.add('out');
  document.title='Kelw1n — разработчик приложений';
  closeTimer=setTimeout(()=>{
    dialog.close();
    dialog.classList.remove('out','zoom');

  },reduced.matches?0:290);
}
function restoreProject(){
  const [,id,number]=location.hash.split('/');
  const p=location.hash.startsWith('#project/')&&projects.find(item=>item.id===id);
  if(p){
    const n=Number(number);
    openProject(p,Number.isInteger(n)&&n>=1&&n<=p.views.length?n-1:0);
  }else closeProject();
}
window.addEventListener('hashchange',restoreProject);
const drawer=$('nav'),trigger=$('#menu');
function menu(show){
  trigger.setAttribute('aria-expanded',show);
  drawer.inert=!show;
  drawer.classList.toggle('open',show);
  for(const el of document.querySelectorAll('header,main,footer'))el.inert=show;
}
trigger.onclick=()=>menu(!drawer.classList.contains('open'));
$('.scrim').onclick=()=>menu(false);
drawer.onclick=e=>{if(e.target.closest('a'))menu(false)};
document.addEventListener('keydown',e=>{
  if(!drawer.classList.contains('open'))return;
  if(e.key==='Escape'){menu(false);trigger.focus()}
  if(e.key==='Tab'){
    const last=drawer.querySelector('.socials a:last-child');
    if(e.shiftKey && document.activeElement===trigger){e.preventDefault();last.focus()}
    else if(!e.shiftKey && document.activeElement===last){e.preventDefault();trigger.focus()}
  }
});

const theme = $('#theme');
theme.setAttribute('aria-pressed',root.classList.contains('night'));
theme.onclick = ()=>{
  const night=root.classList.toggle('night');
  theme.setAttribute('aria-pressed',night);
  try{localStorage.theme=night?'night':'day'}catch{}
};
const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue;
    reveal.unobserve(entry.target);
    if(!reduced.matches)entry.target.animate([{opacity:0,translate:'0 26px'},{opacity:1,translate:'0 0'}],{duration:760,easing:'cubic-bezier(.16,1,.3,1)'});
  }
});
document.querySelectorAll('.card,.section h2,#about p,footer h2,.contactLinks').forEach(el=>reveal.observe(el));

// Filtered noise with slow changes in wind intensity.
let audio, volume, playing=false, pauseTimer;
function createWind(){
  audio=new AudioContext();
  volume=audio.createGain();
  volume.gain.value=0;
  volume.connect(audio.destination);
  const buffer=audio.createBuffer(2,audio.sampleRate*8,audio.sampleRate);
  for(let n=0;n<2;n++){
    const channel=buffer.getChannelData(n);
    for(let i=0;i<channel.length;i++)channel[i]=Math.random()*2-1;
  }
  const noise=audio.createBufferSource(), low=audio.createBiquadFilter();
  noise.buffer=buffer;
  noise.loop=true;
  low.frequency.value=500;
  low.Q.value=-4;
  noise.connect(low).connect(volume);
  noise.start();
  for(const rate of [.084,.147]){
    const osc=audio.createOscillator(), amount=audio.createGain();
    osc.frequency.value=rate;
    amount.gain.value=140;
    osc.connect(amount).connect(low.frequency);
    osc.start();
  }
}
$('#sound').onclick=()=>{
  if(!window.AudioContext){$('#sound').hidden=true;return}
  if(!audio)createWind();
  playing=!playing;
  clearTimeout(pauseTimer);
  if(playing)audio.resume();
  volume.gain.setTargetAtTime(playing ? .115 : 0,audio.currentTime,playing ? .55 : .09);
  if(playing)chime(392,.048);
  if(!playing)pauseTimer=setTimeout(()=>audio.suspend(),570);
  $('#sound').setAttribute('aria-pressed',playing);
  $('#sound span:last-child').textContent=playing?'Звук вкл.':'Звук выкл.';
};

const holder=$('.cards'),pointer=$('#pointer'),preview=$('#preview');
const precise=matchMedia('(hover:hover) and (pointer:fine)');
function hideHover(){
  pointer.classList.remove('visible');
  preview.classList.remove('visible');
}
function layout(rows){
  hideHover();
  const cards=[...holder.children];
  const before=cards.map(card=>card.getBoundingClientRect());
  holder.classList.toggle('rows',rows);
  $('#list').setAttribute('aria-pressed',rows);
  $('#tiles').setAttribute('aria-pressed',!rows);
  if(!reduced.matches)cards.forEach((card,i)=>{
    const after=card.getBoundingClientRect(),initial=before[i];
    card.animate([{translate:(initial.left-after.left)*.18+'px '+(initial.top-after.top)*.15+'px',opacity:.1},{translate:'0 0',opacity:1}],{duration:540,delay:35*i,fill:'backwards',easing:'cubic-bezier(.16,1,.3,1)'});
  });
}
$('#tiles').onclick=()=>layout(false);
$('#list').onclick=()=>layout(true);
for(const card of holder.children){
  const art=card.querySelector('.art');
  card.addEventListener('pointerenter',e=>{
    if(reduced.matches||!precise.matches||e.pointerType!=='mouse')return;
    if(holder.classList.contains('rows')){
      preview.replaceChildren(art.cloneNode(true));
      preview.classList.add('visible');
    }
  });
  art.addEventListener('pointerenter',e=>{
    if(reduced.matches||!precise.matches||e.pointerType!=='mouse'||holder.classList.contains('rows'))return;
    pointer.textContent='Открыть';
    pointer.classList.add('visible');
  });
  art.addEventListener('pointerleave',()=>pointer.classList.remove('visible'));
  card.addEventListener('pointerleave',hideHover);
  card.addEventListener('click',hideHover);
}
$('#sculpture').addEventListener('pointerenter',e=>{
  if(reduced.matches||!precise.matches||e.pointerType!=='mouse')return;
  pointer.textContent='Вращать';
  pointer.classList.add('visible');
});
$('#sculpture').addEventListener('pointerleave',hideHover);
$('#sculpture').addEventListener('pointerdown',hideHover);

window.addEventListener('pointermove',e=>{
  if(!precise.matches||reduced.matches)return;
  pointer.style.translate=e.clientX+'px '+e.clientY+'px';
  const left=Math.max(innerWidth*.18,Math.min(innerWidth*.82,e.clientX));
  preview.style.translate=left+'px '+e.clientY+'px';
},{passive:true});
for(const button of document.querySelectorAll('[data-magnet]')){
  let center;
  button.onpointerenter=()=>{
    const r=button.getBoundingClientRect();
    center={x:r.left+r.width/2,y:r.top+r.height/2};
  };
  button.onpointermove=e=>{
    if(!center||!precise.matches||reduced.matches||e.pointerType!=='mouse')return;
    button.style.translate=(e.clientX-center.x)*.18+'px '+(e.clientY-center.y)*.27+'px';
  };
  button.onpointerleave=()=>button.style.translate='';
}

const hero=$('.hero'),intro=$('.intro'),footer=$('footer'),model=$('.model');
function onScroll(){
  const p=Math.min(1,Math.max(0,scrollY/hero.clientHeight));
  document.body.classList.toggle('deep',p>.77);
  const end=Math.min(1,Math.max(0,1-footer.getBoundingClientRect().top/innerHeight));
  footer.style.setProperty('--arc',reduced.matches?'0px':(1-end)*7+'vw');
  intro.style.transform=reduced.matches?'':'translate3d(0,'+p*hero.clientHeight*.17+'px,0)';
  intro.style.opacity=reduced.matches?'1':Math.min(1,(1-p)*1.6);
  model.style.transform=reduced.matches?'':'translate3d(0,'+p*hero.clientHeight*.09+'px,0)';
}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',onScroll);
reduced.addEventListener('change',onScroll);
onScroll();

restoreProject();

// A soft attack and short decay keep the optional cues quiet during rapid input.
function chime(hz,level){
  if(!playing||!audio||document.hidden)return;
  const now=audio.currentTime;
  const osc=audio.createOscillator(),gain=audio.createGain();
  osc.frequency.setValueAtTime(hz,now);
  osc.frequency.exponentialRampToValueAtTime(hz*.9,now+.22);
  gain.gain.setValueAtTime(.00001,now);
  gain.gain.exponentialRampToValueAtTime(level,now+.012);
  gain.gain.exponentialRampToValueAtTime(.00001,now+.3);
  osc.connect(gain).connect(audio.destination);
  osc.start(now);osc.stop(now+.32);
}
document.querySelectorAll('.shapes button').forEach((el,i)=>{
  el.addEventListener('click',()=>chime([261.63,329.63,392][i],.048));
});
document.addEventListener('visibilitychange',()=>{
  if(playing && audio){
    if(document.hidden)audio.suspend();
    else audio.resume();
  }
});
