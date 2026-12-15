const $ = selector => document.querySelector(selector);
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const i18n = {
  ru: {
    pageTitle: 'Kelw1n — разработчик приложений',
    pageDesc: 'Проекты Kelw1n для iOS, Android, Windows и веба. STRAIN, 404-UPK, TweakGrid и Zapret UI.',
    brandAria: 'Kelw1n, главная',
    langAria: 'Переключить язык на английский',
    menuAria: 'Меню',
    navTitle: 'Навигация',
    navHome: 'Главная',
    navProjects: 'Проекты',
    navAbout: 'Обо мне',
    navContact: 'Контакты',
    navSwitchLang: 'English',
    heroSubtitle: 'Разработчик приложений<br>и веб-сервисов',
    heroCta: 'Мои проекты',
    sculptureAria: 'Хромированная скульптура. Нажмите для смены цвета, вращайте перетаскиванием или клавишами со стрелками.',
    scrollAria: 'Листайте вниз к проектам',
    scrollHint: 'Листайте вниз',
    shapesGroup: 'Форма и цвет скульптуры',
    shape0: 'Узел',
    shape1: 'Цветок',
    shape2: 'Кольцо',
    accentTitle: 'Сменить цвет акцента',
    soundAria: 'Звук',
    soundOff: 'Звук выкл.',
    soundOn: 'Звук вкл.',
    themeAria: 'Тёмная тема',
    projectsHeading: 'Проекты',
    modesAria: 'Вид проектов',
    tilesAria: 'Сетка',
    listAria: 'Список',
    allRepos: 'Все репозитории',
    aboutSub: 'Обо мне',
    aboutHeading: 'Я Kelw1n. Делаю приложения, которыми пользуюсь сам.',
    aboutP1: 'В зале я хочу открыть план и сразу понять, какой вес поставить на штангу. Поэтому в STRAIN прямо во время тренировки можно посмотреть разминку и раскладку блинов.',
    aboutP2: 'В колледже мы с командой сделали 404-UPK. Если в аудитории сломался проектор, достаточно отсканировать код на двери. Кабинет уже выбран, остаётся описать проблему.',
    contactSub: 'Контакты',
    statusText: 'Открыт к интересным проектам',
    contactHeading: 'На связи',
    copyTg: '@keIw1n',
    copiedShort: 'Скопировано',
    toTop: 'Наверх',
    closeAria: 'Закрыть',
    collapseAria: 'Свернуть изображение',
    zoomInAria: 'Увеличить скриншот',
    zoomOutAria: 'Вернуть обычный размер',
    screensAria: 'Экраны приложения',
    prevScreen: 'Предыдущий экран',
    nextScreen: 'Следующий экран',
    copyLink: 'Скопировать ссылку',
    linkCopied: 'Ссылка скопирована',
    linkFieldAria: 'Ссылка на экран',
    comingSoon: 'Скоро в открытом доступе',
    prevProject: 'Предыдущий',
    nextProject: 'Следующий',
    pointerOpen: 'Открыть',
    pointerRotate: 'Вращать',
    pointerColor: 'клик · цвет'
  },
  en: {
    pageTitle: 'Kelw1n — app developer',
    pageDesc: 'Apps and web tools by Kelw1n for iOS, Android, Windows and the web: STRAIN, 404-UPK, TweakGrid and Zapret UI.',
    brandAria: 'Kelw1n, home',
    langAria: 'Switch language to Russian',
    menuAria: 'Menu',
    navTitle: 'Navigation',
    navHome: 'Home',
    navProjects: 'Projects',
    navAbout: 'About',
    navContact: 'Contact',
    navSwitchLang: 'Русский',
    heroSubtitle: 'Mobile, desktop<br>& web developer',
    heroCta: 'My projects',
    sculptureAria: 'Chrome 3D sculpture. Click to change accent color, drag or use arrow keys to rotate.',
    scrollAria: 'Scroll down to projects',
    scrollHint: 'Scroll down',
    shapesGroup: 'Sculpture shape and accent color',
    shape0: 'Knot',
    shape1: 'Bloom',
    shape2: 'Wave',
    accentTitle: 'Change accent color',
    soundAria: 'Ambient sound',
    soundOff: 'Sound off',
    soundOn: 'Sound on',
    themeAria: 'Dark theme',
    projectsHeading: 'Projects',
    modesAria: 'Projects view',
    tilesAria: 'Grid view',
    listAria: 'List view',
    allRepos: 'All repositories',
    aboutSub: 'About me',
    aboutHeading: 'I’m Kelw1n. I build apps I use myself.',
    aboutP1: 'At the gym, I want to open my plan and immediately see what to load on the bar. That’s why STRAIN shows warm-up sets and plate math right during a workout.',
    aboutP2: 'At college, my team and I built 404-UPK. When a classroom projector breaks, scanning the QR code on the door preselects the room — you just describe the issue.',
    contactSub: 'Contact',
    statusText: 'Open to interesting projects',
    contactHeading: 'Get in touch',
    copyTg: '@keIw1n',
    copiedShort: 'Copied',
    toTop: 'Back to top',
    closeAria: 'Close',
    collapseAria: 'Collapse image',
    zoomInAria: 'Zoom screenshot',
    zoomOutAria: 'Reset zoom',
    screensAria: 'App screens',
    prevScreen: 'Previous screen',
    nextScreen: 'Next screen',
    copyLink: 'Copy link',
    linkCopied: 'Link copied',
    linkFieldAria: 'Link to screen',
    comingSoon: 'Coming soon',
    prevProject: 'Previous',
    nextProject: 'Next',
    pointerOpen: 'Open',
    pointerRotate: 'Drag',
    pointerColor: 'click · color'
  }
};

let lang = 'ru';
try{if(localStorage.lang==='en')lang='en'}catch{}
const t = key => i18n[lang][key] ?? i18n.ru[key] ?? '';

const projects = [
  {
    id:'strain',
    name:'STRAIN',
    repo:'Kelw1n/STRAIN',
    tags:['Swift','Kotlin','iOS','Android'],
    extra:{url:'https://github.com/Kelw1n/STRAIN/releases/latest',icon:'dl',label:{ru:'Релизы',en:'Releases'}},
    platform:{ru:'iOS · Android',en:'iOS · Android'},
    title:{
      ru:'Силовые тренировки и питание на iPhone и Android',
      en:'Strength workouts & nutrition on iPhone and Android'
    },
    intro:{
      ru:'Пять готовых программ и конструктор своего плана. STRAIN рассчитывает веса, подсказывает разминку и сохраняет каждый подход. После тренировки можно сравнить результаты за несколько недель.',
      en:'Five structured programs plus a custom workout builder. STRAIN calculates working weights, suggests warm-up sets, logs every set, and tracks multi-week progress.'
    },
    views:[
      {src:'hub.jpg',label:{ru:'План',en:'Plan'},note:{
        ru:'План на день, серия тренировок и цель на неделю. Карточки можно переставить, чтобы нужная информация была под рукой.',
        en:'Daily plan, workout streak and weekly goal. Cards can be reordered so the metrics you care about stay up front.'
      }},
      {src:'work.jpg',label:{ru:'Подходы',en:'Sets'},note:{
        ru:'Веса для разминки, рабочие подходы и таймер отдыха на одном экране.',
        en:'Warm-up weights, working sets and rest timer all on a single workout screen.'
      }},
      {src:'progress.jpg',label:{ru:'Прогресс',en:'Progress'},note:{
        ru:'В сводке за три месяца видно, сколько тренировок прошло, сколько времени вы провели в зале и какой объём подняли.',
        en:'A three-month summary showing completed sessions, total gym time and lifted volume.'
      }},
      {src:'nutrition.jpg',label:{ru:'Питание',en:'Nutrition'},note:{
        ru:'Дневная цель по калориям, белкам, жирам и углеводам. Приёмы пищи можно записывать вручную или добавлять по фото.',
        en:'Daily calorie and macro targets. Meals can be logged manually or added from a photo.'
      }},
      {src:'feed.jpg',label:{ru:'Лента',en:'Feed'},note:{
        ru:'Делитесь тренировками с друзьями. К результатам можно прикрепить фотографии и отметить, насколько тяжёлым было занятие.',
        en:'Share completed workouts with friends, attach photos and rate session intensity.'
      }},
      {src:'profile.jpg',label:{ru:'Профиль',en:'Profile'},note:{
        ru:'Календарь за год показывает регулярность тренировок. В профиле также собраны достижения и публикации.',
        en:'A year-long consistency heatmap alongside achievements and published workouts.'
      }}
    ]
  },
  {
    id:'upk',
    name:'404-UPK',
    repo:'404-upk/404-upk',
    tags:['Python','JavaScript','Web'],
    extra:{url:'https://404upk.duckdns.org',icon:'ext',label:{ru:'Открыть сайт',en:'Live site'}},
    platform:{ru:'Веб · Командный проект',en:'Web · Team project'},
    title:{
      ru:'Цифровой помощник колледжа ДГУ',
      en:'College help desk powered by room QR codes'
    },
    intro:{
      ru:'В аудитории сломался проектор. Кому об этом написать? Вместе с командой мы сделали сервис, который связывает студентов с сотрудниками колледжа через QR-код на двери.',
      en:'A projector breaks in a classroom — who do you message? With my team, we built a service connecting students with college staff via a QR code on every door.'
    },
    views:[
      {src:'upk.webp',label:{ru:'Заявка',en:'Report'},note:{
        ru:'Студент сканирует код и описывает проблему. Помощник уже знает номер кабинета, предлагает простые проверки и готовит заявку. Регистрация не нужна.',
        en:'Scan the door code and describe the issue. The room is preselected, quick self-checks are suggested, and no account is needed.'
      }},
      {src:'staff.webp',label:{ru:'Доска',en:'Board'},note:{
        ru:'Сотрудники видят новые заявки, берут их в работу и меняют статус. По номеру заявки студент может узнать, что происходит с его обращением.',
        en:'Staff view incoming tickets, claim tasks and update status. Students track progress anytime by ticket ID.'
      }},
      {src:'map.webp',label:{ru:'Карта',en:'Floor map'},note:{
        ru:'На поэтажном плане можно найти нужную аудиторию и увидеть, где уже занимаются неисправностью.',
        en:'An interactive floor plan shows every room and highlights active maintenance requests.'
      }}
    ]
  },
  {
    id:'tweakgrid',
    name:'TweakGrid',
    repo:null,
    unavailable:true,
    tags:['C++20','WinAPI','Windows 10/11'],
    platform:{ru:'Windows · C++20',en:'Windows · C++20'},
    title:{
      ru:'Настройки Windows с возможностью отката',
      en:'Reversible Windows tweaks with diff previews'
    },
    intro:{
      ru:'Соберите изменения в очередь, проверьте их перед применением и сохраните выбор в профиль. Приложение запоминает исходные значения, чтобы к ним можно было вернуться.',
      en:'Queue system tweaks, inspect before/after diffs before applying, and save presets into JSON profiles. Original values are stored for verified rollback.'
    },
    views:[
      {src:'grid.jpg',label:{ru:'Обзор',en:'Overview'},note:{
        ru:'Настройки Windows 10 и 11 собраны в одном окне. Слева находятся разделы программы, в центре — список параметров, справа — детали выбранного пункта.',
        en:'Windows 10 and 11 tweaks organized in one native window: categories on the left, parameter list in the middle, details on the right.'
      }},
      {src:'grid.jpg',crop:'scale(1.95) translate(5%,8%)',label:{ru:'Список',en:'List'},note:{
        ru:'Поиск и фильтры помогают найти параметр, а избранное — сохранить часто используемые настройки под рукой.',
        en:'Search and filters locate any setting quickly, while favorites keep frequent tweaks close at hand.'
      }},
      {src:'grid.jpg',crop:'scale(2.4) translate(-28%,25%)',label:{ru:'Детали',en:'Details'},note:{
        ru:'В правой панели можно проверить сведения о выбранной настройке и текущее значение, прежде чем добавить её в очередь.',
        en:'The inspector panel displays risk notes and the current registry/system value before queuing a change.'
      }}
    ]
  },
  {
    id:'zapret',
    name:'Zapret UI',
    repo:'Kelw1n/zapret-ui',
    tags:['Rust','WinAPI','Windows'],
    extra:{url:'https://github.com/Kelw1n/zapret-ui/releases/latest',icon:'dl',label:{ru:'Скачать релиз',en:'Latest release'}},
    platform:{ru:'Windows · Rust',en:'Windows · Rust'},
    title:{
      ru:'Управление сетевыми инструментами',
      en:'Native Windows control panel for Zapret & TG proxy'
    },
    intro:{
      ru:'Нативная панель для Flowseal Zapret и локального TG WS Proxy. Управление запуском, настройка прокси и обновление ядра доступны в одном окне.',
      en:'A native Windows interface for Flowseal Zapret and a local Telegram WS proxy — strategy control, proxy setup and core updates in one lightweight app.'
    },
    views:[
      {src:'zap.png',label:{ru:'Zapret',en:'Zapret'},note:{
        ru:'На главном экране можно выбрать стратегию, запустить или остановить процесс и проверить его состояние.',
        en:'Pick a strategy, start or stop the service and monitor live status from the main screen.'
      }},
      {src:'tg.png',label:{ru:'Telegram',en:'Telegram'},note:{
        ru:'Для локального прокси можно выбрать порт и скопировать ссылку с настройками для Telegram Desktop.',
        en:'Choose a local proxy port and copy a ready-to-use configuration link for Telegram Desktop.'
      }},
      {src:'updates.png',label:{ru:'Обновления',en:'Updates'},note:{
        ru:'Здесь можно проверить версию ядра Flowseal, установить обновление или вернуться к предыдущему выпуску.',
        en:'Check the installed Flowseal core version, apply updates or roll back to a previous release.'
      }}
    ]
  }
];

const covers = {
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
    <span class="desc">${p.title[lang]}</span>`;
  $('.cards').append(button);
  button.onclick=()=>visit(p);
});

const expandIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/></svg>';
const chevLeft='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>';
const chevRight='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
let closeTimer, currentProject=null, currentSlide=0, currentZoomed=false;

function projectUrl(p,index){
  return '#project/'+p.id+'/'+(index+1);
}
function visit(p){
  history.pushState({fromPortfolio:true},'',projectUrl(p,0));
  openProject(p,0);
}
function openProject(p,first=0,keepMotion=true,preserveZoom=false){
  clearTimeout(closeTimer);
  currentProject=p;
  currentSlide=first;
  const detail=$('#detail'),fresh=!dialog.open;
  document.title=p.name+' — Kelw1n';
  const source=$('#'+p.id+' .art').getBoundingClientRect();
  const idx=projects.indexOf(p);
  const prev=projects[(idx-1+projects.length)%projects.length];
  const next=projects[(idx+1)%projects.length];

  const primaryAction = p.unavailable
    ? `<button type="button" class="btn unavailable" disabled aria-disabled="true"><svg><use href="#lock"/></svg><span>${t('comingSoon')}</span></button>`
    : `<a class="btn solid" href="https://github.com/${p.repo}" target="_blank" rel="noopener"><svg><use href="#gh"/></svg>GitHub</a>`;
  const extraAction = p.extra
    ? `<a class="btn outline" href="${p.extra.url}" target="_blank" rel="noopener"><svg><use href="#${p.extra.icon}"/></svg><span>${p.extra.label[lang]}</span></a>`
    : '';

  dialog.dataset.project=p.id;
  dialog.classList.remove('out');
  if(!preserveZoom)dialog.classList.remove('zoom');
  detail.innerHTML=`
    <div class="exhibit">
      <div class="stage">
        <button class="frame" aria-label="${t('zoomInAria')}" aria-pressed="false">
          <span class="screen"><img alt="" draggable="false"></span>
          <span class="expand">${expandIcon}</span>
        </button>
        ${p.views.length>1?`<button type="button" class="slideBtn prev" aria-label="${t('prevScreen')}">${chevLeft}</button><button type="button" class="slideBtn next" aria-label="${t('nextScreen')}">${chevRight}</button>`:''}
      </div>
      <div class="tabs" role="group" aria-label="${t('screensAria')}">
        ${p.views.map(v=>`<button title="${v.label[lang]}" aria-label="${v.label[lang]}"><img src="${v.src}" style="transform:${v.crop||'none'}" alt=""></button>`).join('')}
      </div>
    </div>
    <div class="info">
      <div class="platform">${p.platform[lang]}</div>
      <h2 tabindex="-1" id="name">${p.name}</h2>
      <div class="tags">${p.tags.map(tag=>`<span>${tag}</span>`).join('')}</div>
      <p>${p.intro[lang]}</p>
      <div class="caption" aria-live="polite">
        <div><strong></strong><span></span></div>
        <p class="note"></p>
      </div>
      <div class="resources">
        ${primaryAction}
        ${extraAction}
        <button type="button" class="copyLink">${t('copyLink')}</button>
      </div>
      <div class="projectNav">
        <button type="button" class="prevProject"><span>← ${t('prevProject')}</span><strong>${prev.name}</strong></button>
        <button type="button" class="nextProject"><span>${t('nextProject')} →</span><strong>${next.name}</strong></button>
      </div>
    </div>`;

  const frame=$('.frame'),img=$('.screen img'),tabs=detail.querySelectorAll('.tabs button');
  const slideBtns=detail.querySelectorAll('.slideBtn');
  let active=first,start,swiped=false,zoomed=preserveZoom;
  currentZoomed=zoomed;

  function show(index,initial=false){
    const direction=Math.sign(index-active);
    active=(index+p.views.length)%p.views.length;
    currentSlide=active;
    const view=p.views[active];
    tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===active));
    $('.caption strong').textContent=view.label[lang];
    $('.caption span').textContent=(active+1)+' / '+tabs.length;
    $('.note').textContent=view.note[lang];
    img.alt=p.name+' — '+view.label[lang];
    img.style.setProperty('--crop',view.crop||'none');
    if(img.getAttribute('src')!==view.src){
      img.src=view.src;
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
    currentZoomed=value;
    dialog.classList.toggle('zoom',value);
    frame.setAttribute('aria-pressed',value);
    frame.setAttribute('aria-label',value?t('zoomOutAria'):t('zoomInAria'));
    $('.info').inert=value;
    $('.tabs').inert=value;
    slideBtns.forEach(b=>b.inert=value);
    frame.focus({preventScroll:true});
    frame.scrollLeft=0;
    $('.close').setAttribute('aria-label',value?t('collapseAria'):t('closeAria'));
  }
  frame.onclick=e=>{if(!swiped||!e.detail)enlarge(!zoomed);swiped=false};
  frame.onpointerdown=()=>{swiped=false};
  detail.querySelector('.slideBtn.prev')?.addEventListener('click',()=>show(active-1));
  detail.querySelector('.slideBtn.next')?.addEventListener('click',()=>show(active+1));
  $('.close').setAttribute('aria-label',zoomed?t('collapseAria'):t('closeAria'));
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
      copy.textContent=t('linkCopied');
      chime(523.25,.024);
    }catch{
      const field=document.createElement('input');
      field.value=location.href;
      field.readOnly=true;
      field.setAttribute('aria-label',t('linkFieldAria'));
      copy.after(field);
      field.select();
      field.onblur=()=>field.remove();
    }
    clearTimeout(reset);
    reset=setTimeout(()=>copy.textContent=t('copyLink'),1800);
  };
  $('.prevProject').onclick=()=>{
    history.replaceState(history.state,'',projectUrl(prev,0));
    openProject(prev);
  };
  $('.nextProject').onclick=()=>{
    history.replaceState(history.state,'',projectUrl(next,0));
    openProject(next);
  };
  show(first,true);
  if(preserveZoom)enlarge(true);
  if(keepMotion)chime(329.63,.042);
  if(fresh)dialog.showModal();
  else if(keepMotion)$('#name').focus({preventScroll:true});
  if(keepMotion)detail.scrollTop=0;
  if(keepMotion&&!reduced.matches){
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
  currentProject=null;
  currentZoomed=false;
  document.title=t('pageTitle');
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
    const focusables=drawer.querySelectorAll('a,button');
    const last=focusables[focusables.length-1];
    if(e.shiftKey && document.activeElement===trigger){e.preventDefault();last.focus()}
    else if(!e.shiftKey && document.activeElement===last){e.preventDefault();trigger.focus()}
  }
});

const theme = $('#theme');
const themeMeta = document.querySelector('meta[name=theme-color]');
function syncThemeMeta(night){
  if(themeMeta)themeMeta.setAttribute('content',night?'#151618':'#f0f1f3');
}
theme.setAttribute('aria-pressed',root.classList.contains('night'));
syncThemeMeta(root.classList.contains('night'));
theme.onclick = ()=>{
  const night=root.classList.toggle('night');
  theme.setAttribute('aria-pressed',night);
  syncThemeMeta(night);
  try{localStorage.theme=night?'night':'day'}catch{}
};

const revealTargets=document.querySelectorAll('.card,.section h2,#about p,footer h2,.contactLinks');
if(!reduced.matches){
  const reveal=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      reveal.unobserve(entry.target);
      entry.target.classList.add('shown');
    }
  },{rootMargin:'0px 0px 90px 0px',threshold:.01});
  for(const el of revealTargets){
    if(el.getBoundingClientRect().top>innerHeight*.95){
      el.classList.add('reveal');
      reveal.observe(el);
    }
  }
}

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
  $('#sound span:last-child').textContent=playing?t('soundOn'):t('soundOff');
};

function applyLanguage(nextLang){
  lang = nextLang==='en'?'en':'ru';
  root.lang = lang;
  try{localStorage.lang=lang}catch{}
  document.querySelector('meta[name=description]')?.setAttribute('content',t('pageDesc'));
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    if(el.parentElement?.id==='sound')return;
    el.textContent=t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{
    el.innerHTML=t(el.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>{
    el.setAttribute('aria-label',t(el.dataset.i18nAria));
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el=>{
    el.setAttribute('title',t(el.dataset.i18nTitle));
  });
  $('#sound span:last-child').textContent=playing?t('soundOn'):t('soundOff');
  document.querySelectorAll('#lang [data-l]').forEach(s=>s.classList.toggle('active',s.dataset.l===lang));
  projects.forEach(p=>{
    const desc=document.querySelector('#'+p.id+' .desc');
    if(desc)desc.textContent=p.title[lang];
  });
  if(dialog.open && currentProject){
    openProject(currentProject,currentSlide,false,currentZoomed);
  }else{
    document.title=t('pageTitle');
  }
}
function toggleLanguage(){
  applyLanguage(lang==='ru'?'en':'ru');
  chime(lang==='en'?440:392,.028);
}
$('#lang').onclick=toggleLanguage;
$('.navLang').onclick=toggleLanguage;

let tgReset;
$('#copyTg').onclick=async()=>{
  const span=$('#copyTg span');
  try{
    await navigator.clipboard.writeText('@keIw1n');
    span.textContent=t('copiedShort');
    chime(523.25,.028);
  }catch{
    window.open('https://t.me/keIw1n','_blank','noopener');
    return;
  }
  clearTimeout(tgReset);
  tgReset=setTimeout(()=>span.textContent=t('copyTg'),1800);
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
    pointer.textContent=t('pointerOpen');
    pointer.classList.add('visible');
  });
  art.addEventListener('pointerleave',()=>pointer.classList.remove('visible'));
  card.addEventListener('pointerleave',hideHover);
  card.addEventListener('click',hideHover);
}
$('#sculpture').addEventListener('pointerenter',e=>{
  if(reduced.matches||!precise.matches||e.pointerType!=='mouse')return;
  pointer.innerHTML=`<span>${t('pointerRotate')}</span><small>${t('pointerColor')}</small>`;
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
let heroH=hero.clientHeight,winH=innerHeight,footerNear=false,scrollRaf=0,lastDeep=false;
const footerObs=new IntersectionObserver(([e])=>{footerNear=e.isIntersecting;if(footerNear)scheduleScroll()},{rootMargin:'260px 0px'});
footerObs.observe(footer);
function measureLayout(){
  heroH=hero.clientHeight||1;
  winH=innerHeight||1;
  scheduleScroll();
}
function applyScroll(){
  scrollRaf=0;
  const p=Math.min(1,Math.max(0,scrollY/heroH));
  const deep=p>.77;
  if(deep!==lastDeep){
    lastDeep=deep;
    document.body.classList.toggle('deep',deep);
  }
  if(footerNear){
    const end=Math.min(1,Math.max(0,1-footer.getBoundingClientRect().top/winH));
    footer.style.setProperty('--arc',reduced.matches?'0':(1-end).toFixed(4));
  }
  const desktopParallax=!reduced.matches&&precise.matches&&innerWidth>760&&innerWidth/winH>10/11;
  if(desktopParallax){
    intro.style.transform='translate3d(0,'+(p*heroH*.17).toFixed(1)+'px,0)';
    intro.style.opacity=Math.min(1,(1-p)*1.6).toFixed(3);
    model.style.transform='translate3d(0,'+(p*heroH*.09).toFixed(1)+'px,0)';
  }else if(intro.style.transform||intro.style.opacity||model.style.transform){
    intro.style.transform='';
    intro.style.opacity='';
    model.style.transform='';
  }
}
function scheduleScroll(){
  if(!scrollRaf)scrollRaf=requestAnimationFrame(applyScroll);
}
window.addEventListener('scroll',scheduleScroll,{passive:true});
window.addEventListener('resize',measureLayout,{passive:true});
reduced.addEventListener('change',measureLayout);
measureLayout();

applyLanguage(lang);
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
document.querySelectorAll('.shapes [data-shape]').forEach((el,i)=>{
  el.addEventListener('click',()=>chime([261.63,329.63,392][i],.048));
});
$('#accentBtn')?.addEventListener('click',()=>chime(493.88,.042));
document.addEventListener('visibilitychange',()=>{
  if(playing && audio){
    if(document.hidden)audio.suspend();
    else audio.resume();
  }
});
