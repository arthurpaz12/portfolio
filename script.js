/* ------------------------------------------------------------------ *
 *  Arthur Paz, portfólio v2
 *  Conteúdo em 3 idiomas + revelação por scroll + entrada + imagens
 * ------------------------------------------------------------------ */

// Repositórios pessoais. O link só aparece se o repositório estiver público
// (a checagem é feita na API do GitHub). Projetos da empresa não têm link.
const REPOS = {
  prospector:'arthurpaz12/prospector-maps',
  market:    'arthurpaz12/crypto-trade-analyzer',
};
const publicRepos = {};
async function checkRepos(){
  await Promise.all(Object.entries(REPOS).map(async ([key, repo]) => {
    try { publicRepos[key] = (await fetch(`https://api.github.com/repos/${repo}`)).ok; }
    catch { publicRepos[key] = false; }
  }));
  renderProjects(copy[locale]); observeReveals();
}

const copy = {
  'pt-BR': {
    navWork:'Projetos', navExperience:'Experiência', navAbout:'Sobre', navContact:'Contato',
    downloadCv:'Baixar currículo',
    expEyebrow:'Experiência', expTitle:'Onde eu trabalho.',
    experience:[
      {when:'desde jan. 2026',role:'Desenvolvedor Full-Stack & Automação',org:'Crossover Digital · grupo Tihee',text:'Todo o software interno: plataforma em React, TypeScript e Supabase, APIs em Python e cron jobs na Vercel.'},
      {when:'desde jul. 2026',role:'Desenvolvedor Full-Stack',org:'Boose Software Engineering · PJ',text:'Sites, dashboards e automações sob medida para pequenas empresas.'},
      {when:'jun. 2025 a jan. 2026',role:'Analista de SEO',org:'Tihee',text:'Porta de entrada na empresa, antes de assumir o desenvolvimento.'},
      {when:'2023 a abr. 2027',role:'Análise e Desenvolvimento de Sistemas',org:'Estácio · graduação',text:'Tecnólogo, com conclusão prevista para abril de 2027.'},
    ],
    role:'Desenvolvedor Full-Stack',
    heroBody:'Construo sistemas web, APIs e automações que rodam em produção, do banco de dados ao deploy. Hoje mantenho sozinho todo o software interno da Crossover.',
    viewWork:'Ver os projetos', startConversation:'Entrar em contato', scrollHint:'role para ver',
    workEyebrow:'Projetos', workTitle:'Sistemas em produção, não só demos.',
    workIntro:'Dois sistemas que uso todo dia na empresa e dois projetos próprios. O código da empresa é privado.',
    problem:'O problema', solution:'A solução', how:'Como funciona', result:'Resultado', flow:'Fluxo', link:'Ver no GitHub', privateNote:'Código da empresa (privado)',
    toolkitEyebrow:'Stack', toolkitTitle:'O que uso no dia a dia.',
    toolkitBody:'Tecnologias que estão em produção nos sistemas acima.',
    aboutEyebrow:'Sobre mim', aboutTitle:'Do banco de dados ao deploy.',
    aboutP1:'Sou Arthur, desenvolvedor full-stack em Porto Alegre. Na Crossover, empresa do grupo Tihee, criei do zero e mantenho sozinho todo o software interno: uma plataforma em React, TypeScript e Supabase com cron jobs na Vercel, e APIs em Python que integram e-mail, anúncios, WordPress e LLMs.',
    aboutP2:'Também desenvolvo sistemas sob medida como PJ e curso Análise e Desenvolvimento de Sistemas na Estácio, com conclusão em abril de 2027.',
    photoSlot:'foto · trocar em assets/arthur.jpg',
    profileFocus:'Foco', profileFocusValue:'Full-stack, APIs e automação',
    profileBase:'Localização', profileBaseValue:'Porto Alegre, RS · remoto ou híbrido',
    profileAvailability:'Disponibilidade', available:'Disponível para vagas',
    contactEyebrow:'Contato', contactTitle:'Procurando um dev full‑stack?',
    contactBody:'Estou disponível para vagas de desenvolvedor full-stack, backend ou automação, remotas ou híbridas em Porto Alegre.',
    emailMe:'Enviar e-mail', footerNote:'Desenvolvedor Full-Stack · Porto Alegre, RS', backToTop:'Voltar ao topo ↑',
    title:'Arthur Paz, Desenvolvedor Full-Stack',
    tools:[
      ['Backend','Python (Flask) · Node.js · PHP · REST APIs · GraphQL · Webhooks'],
      ['Frontend','TypeScript · React · JavaScript · HTML5 · CSS3 · Tailwind CSS'],
      ['Banco de dados','SQL · PostgreSQL (Supabase) · MySQL'],
      ['Infra e deploy','Vercel (serverless e cron jobs) · Cloudflare · Docker · Git e GitHub'],
      ['Automação e IA','n8n · Google Apps Script · APIs de LLMs (Claude, Groq)'],
      ['Qualidade e CMS','Vitest · Pull requests · WordPress (REST API e WPGraphQL)'],
    ],
    projects:[
      {metrics:['28 mil linhas','249 commits','cron a cada 1 min'],key:'platform',title:'Crossover Ops Platform',type:'Plataforma interna em produção · TypeScript',problem:'A operação usava seis ferramentas separadas, e problemas de entrega nas campanhas de e-mail só eram percebidos horas depois.',solution:'Uma plataforma única com login e permissões por usuário, onde cron jobs fazem o trabalho do dia a dia e a equipe só olha as exceções.',how:'React 19 e TypeScript no frontend, Supabase (PostgreSQL, Auth e RLS) no banco e 21 endpoints serverless na Vercel. As regras de negócio têm unit tests e os jobs rodam a cada 1 e 5 minutos.',result:'Campanhas, warm-up de domínios, monitoramento de entrega e ROI automatizados em três países. Cerca de 28 mil linhas e 249 commits.',flow:['Dashboard','API serverless','Regras testadas','Supabase','Cron jobs'],tags:['TypeScript','React','Supabase','PostgreSQL','Vercel','Vitest','REST APIs']},
      {metrics:['3 países','REST + GraphQL','fallback entre LLMs'],key:'wordpress',title:'Publicação automatizada em WordPress',type:'API em produção · Python',problem:'Cada artigo exigia pesquisar a fonte, escrever, montar o HTML, achar imagem e publicar à mão em vários sites.',solution:'Uma API que faz o scraping da fonte, gera o texto com LLMs e publica no site e no idioma certos, controlada por uma planilha do Google.',how:'Flask serverless na Vercel, fallback entre Groq e Claude, imagens do Pexels e publicação via WordPress REST API ou WPGraphQL nos sites headless.',result:'Publicação em vários sites do Brasil, da Argentina e do México sem trabalho manual por artigo.',flow:['Planilha','Scraping','LLM','Imagem','WordPress'],tags:['Python','Flask','WordPress','WPGraphQL','Google Sheets','Vercel']},
      {metrics:['zero dependências','modo demo','limite de quota'],key:'prospector',title:'Prospector Maps',type:'Web app · Node.js',problem:'Achar empresas sem site e não perder o momento certo de fazer o follow-up.',solution:'Busca empresas no Google Maps, dá um score para cada uma e guia a conversa no WhatsApp por um funil configurável.',how:'Node.js sem dependências, Google Places API (New) com contador de quota e frontend em JavaScript puro. Roda em modo demo sem chave.',result:'Uma fila diária de prospecção priorizada, dentro do free tier da API.',flow:['Busca','Score','Fila do dia','Mensagem','Follow-up'],tags:['Node.js','Google Places API','JavaScript','HTML','CSS']},
      {metrics:['24 pares × 7 timeframes','out-of-sample','alertas 24/7'],key:'market',title:'Monitor de mercado com validação estatística',type:'Pipeline de dados · Python',problem:'Estratégias que parecem ótimas no backtest costumam falhar com dados novos.',solution:'Um laboratório que busca padrões, valida em dados que o modelo nunca viu e só então gera alertas.',how:'ccxt e pandas para os dados, validação out-of-sample, backtest das regras reais de saída, interface Broker com paper trading e dashboard em Streamlit.',result:'Monitoramento 24/7 com alertas no Telegram só para os padrões que passaram na validação.',flow:['Dados','Indicadores','Validação','Sinal','Telegram'],tags:['Python','pandas','ccxt','Streamlit','Plotly','Telegram Bot API']},
    ],
  },

  es: {
    navWork:'Proyectos', navExperience:'Experiencia', navAbout:'Sobre mí', navContact:'Contacto',
    downloadCv:'Descargar CV (PT)',
    expEyebrow:'Experiencia', expTitle:'Dónde trabajo.',
    experience:[
      {when:'desde ene. 2026',role:'Desarrollador Full-Stack y Automatización',org:'Crossover Digital · grupo Tihee',text:'Todo el software interno: plataforma en React, TypeScript y Supabase, APIs en Python y cron jobs en Vercel.'},
      {when:'desde jul. 2026',role:'Desarrollador Full-Stack',org:'Boose Software Engineering · freelancer',text:'Sitios, dashboards y automatizaciones a medida para pequeñas empresas.'},
      {when:'jun. 2025 a ene. 2026',role:'Analista SEO',org:'Tihee',text:'Mi entrada a la empresa, antes de asumir el desarrollo.'},
      {when:'2023 a abr. 2027',role:'Análisis y Desarrollo de Sistemas',org:'Estácio · grado',text:'Tecnicatura, con egreso previsto para abril de 2027.'},
    ],
    role:'Desarrollador Full-Stack',
    heroBody:'Construyo sistemas web, APIs y automatizaciones que funcionan en producción, desde la base de datos hasta el deploy. Hoy mantengo solo todo el software interno de Crossover.',
    viewWork:'Ver proyectos', startConversation:'Contacto', scrollHint:'desliza',
    workEyebrow:'Proyectos', workTitle:'Sistemas en producción, no solo demos.',
    workIntro:'Dos sistemas que uso todos los días en la empresa y dos proyectos propios. El código de la empresa es privado.',
    problem:'El problema', solution:'La solución', how:'Cómo funciona', result:'Resultado', flow:'Flujo', link:'Ver en GitHub', privateNote:'Código de la empresa (privado)',
    toolkitEyebrow:'Stack', toolkitTitle:'Lo que uso en el día a día.',
    toolkitBody:'Tecnologías que están en producción en los sistemas de arriba.',
    aboutEyebrow:'Sobre mí', aboutTitle:'De la base de datos al deploy.',
    aboutP1:'Soy Arthur, desarrollador full-stack en Porto Alegre. En Crossover, empresa del grupo Tihee, creé desde cero y mantengo solo todo el software interno: una plataforma en React, TypeScript y Supabase con cron jobs en Vercel, y APIs en Python que integran e-mail, anuncios, WordPress y LLMs.',
    aboutP2:'También desarrollo sistemas a medida como freelancer y estudio Análisis y Desarrollo de Sistemas en Estácio, con egreso en abril de 2027.',
    photoSlot:'foto · cambiar en assets/arthur.jpg',
    profileFocus:'Enfoque', profileFocusValue:'Full-stack, APIs y automatización',
    profileBase:'Ubicación', profileBaseValue:'Porto Alegre, Brasil · remoto o híbrido',
    profileAvailability:'Disponibilidad', available:'Disponible para empleo',
    contactEyebrow:'Contacto', contactTitle:'¿Buscas un dev full‑stack?',
    contactBody:'Estoy disponible para puestos de desarrollador full-stack, backend o automatización, remotos o híbridos en Porto Alegre.',
    emailMe:'Escríbeme', footerNote:'Desarrollador Full-Stack · Porto Alegre, Brasil', backToTop:'Volver arriba ↑',
    title:'Arthur Paz, Desarrollador Full-Stack',
    tools:[
      ['Backend','Python (Flask) · Node.js · PHP · REST APIs · GraphQL · Webhooks'],
      ['Frontend','TypeScript · React · JavaScript · HTML5 · CSS3 · Tailwind CSS'],
      ['Base de datos','SQL · PostgreSQL (Supabase) · MySQL'],
      ['Infra y deploy','Vercel (serverless y cron jobs) · Cloudflare · Docker · Git y GitHub'],
      ['Automatización e IA','n8n · Google Apps Script · APIs de LLMs (Claude, Groq)'],
      ['Calidad y CMS','Vitest · Pull requests · WordPress (REST API y WPGraphQL)'],
    ],
    projects:[
      {metrics:['28 mil líneas','249 commits','cron cada 1 min'],key:'platform',title:'Crossover Ops Platform',type:'Plataforma interna en producción · TypeScript',problem:'La operación usaba seis herramientas separadas y los problemas de entrega en las campañas de e-mail se detectaban horas después.',solution:'Una plataforma única con login y permisos por usuario, donde los cron jobs hacen el trabajo diario y el equipo solo revisa las excepciones.',how:'React 19 y TypeScript en el frontend, Supabase (PostgreSQL, Auth y RLS) como base de datos y 21 endpoints serverless en Vercel. Las reglas de negocio tienen unit tests y los jobs corren cada 1 y 5 minutos.',result:'Campañas, warm-up de dominios, monitoreo de entrega y ROI automatizados en tres países. Unas 28 mil líneas y 249 commits.',flow:['Dashboard','API serverless','Reglas testeadas','Supabase','Cron jobs'],tags:['TypeScript','React','Supabase','PostgreSQL','Vercel','Vitest','REST APIs']},
      {metrics:['3 países','REST + GraphQL','fallback entre LLMs'],key:'wordpress',title:'Publicación automatizada en WordPress',type:'API en producción · Python',problem:'Cada artículo exigía investigar la fuente, escribir, armar el HTML, buscar imagen y publicar a mano en varios sitios.',solution:'Una API que hace scraping de la fuente, genera el texto con LLMs y publica en el sitio y el idioma correctos, controlada por una hoja de Google.',how:'Flask serverless en Vercel, fallback entre Groq y Claude, imágenes de Pexels y publicación vía WordPress REST API o WPGraphQL en los sitios headless.',result:'Publicación en varios sitios de Brasil, Argentina y México sin trabajo manual por artículo.',flow:['Hoja de cálculo','Scraping','LLM','Imagen','WordPress'],tags:['Python','Flask','WordPress','WPGraphQL','Google Sheets','Vercel']},
      {metrics:['cero dependencias','modo demo','límite de cuota'],key:'prospector',title:'Prospector Maps',type:'Web app · Node.js',problem:'Encontrar empresas sin sitio web y no perder el momento justo para el seguimiento.',solution:'Busca empresas en Google Maps, les da un score y guía la conversación por WhatsApp con un embudo configurable.',how:'Node.js sin dependencias, Google Places API (New) con contador de cuota y frontend en JavaScript puro. Funciona en modo demo sin clave.',result:'Una fila diaria de prospección priorizada, dentro del free tier de la API.',flow:['Búsqueda','Score','Fila del día','Mensaje','Seguimiento'],tags:['Node.js','Google Places API','JavaScript','HTML','CSS']},
      {metrics:['24 pares × 7 timeframes','out-of-sample','alertas 24/7'],key:'market',title:'Monitor de mercado con validación estadística',type:'Pipeline de datos · Python',problem:'Las estrategias que parecen muy buenas en el backtest suelen fallar con datos nuevos.',solution:'Un laboratorio que busca patrones, los valida con datos que el modelo nunca vio y solo entonces genera alertas.',how:'ccxt y pandas para los datos, validación out-of-sample, backtest de las reglas reales de salida, interfaz Broker con paper trading y dashboard en Streamlit.',result:'Monitoreo 24/7 con alertas en Telegram solo para los patrones que pasaron la validación.',flow:['Datos','Indicadores','Validación','Señal','Telegram'],tags:['Python','pandas','ccxt','Streamlit','Plotly','Telegram Bot API']},
    ],
  },
};

/* ---------------------------- rendering ---------------------------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const projectHost  = $('#projects');
const toolkitHost  = $('#toolkit');

// Imagem de cada projeto (sem imagem, o card mostra o diagrama do fluxo)
const projImages = {
  prospector: {src:'assets/project-prospector.jpg', alt:'Tela do Prospector Maps em modo demo, com a fila de empresas e o score de cada uma'},
  market:     {src:'assets/project-4.jpg', alt:'Dashboard do monitor de mercado com gráfico de candles, indicadores e sinais'},
};
function renderProjects(t){
  projectHost.innerHTML = t.projects.map((p, i) => {
    const img = projImages[p.key];
    const media = img
      ? `<div class="case-media"><span class="case-no">0${i+1}</span><img class="shot cover" src="${img.src}" alt="${img.alt}" loading="lazy"></div>`
      : `<div class="case-media diagram" role="img" aria-label="${p.title}: ${p.flow.join(', ')}"><span class="case-no">0${i+1}</span><ol>${p.flow.map(s => `<li>${s}</li>`).join('')}</ol><p>${t.privateNote}</p></div>`;
    const link = publicRepos[p.key] ? `<a class="case-link" href="https://github.com/${REPOS[p.key]}" target="_blank" rel="noopener noreferrer">${t.link} ↗</a>` : '';
    return `
    <article class="case reveal" data-reveal>
      ${media}
      <div class="case-body">
        <p class="case-type">${p.type}</p>
        <h3 class="case-title display">${p.title}</h3>
        ${p.metrics ? `<ul class="case-metrics">${p.metrics.map(m => `<li>${m}</li>`).join('')}</ul>` : ''}
        <div class="case-grid">
          <div><h4>${t.problem}</h4><p>${p.problem}</p></div>
          <div><h4>${t.solution}</h4><p>${p.solution}</p></div>
          <div><h4>${t.how}</h4><p>${p.how}</p></div>
          <div><h4>${t.result}</h4><p class="is-result">${p.result}</p></div>
        </div>
        <div class="case-flow"><span class="flow-label">${t.flow}</span>${p.flow.map(s => `<span class="flow-step">${s}</span>`).join('<span class="flow-arrow">→</span>')}</div>
        <div class="case-tags">${p.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
        ${link}
      </div>
    </article>`;
  }).join('');
}
const timelineHost = $('#timeline');
function renderTimeline(t){
  timelineHost.innerHTML = t.experience.map(e => `
    <li class="tl-item reveal" data-reveal>
      <p class="tl-when">${e.when}</p>
      <div><h3>${e.role}</h3><p class="tl-org">${e.org}</p><p>${e.text}</p></div>
    </li>`).join('');
}
function renderToolkit(t){
  toolkitHost.innerHTML = t.tools.map(g => `
    <section class="tool-group reveal" data-reveal><h3>${g[0]}</h3><p>${g[1]}</p></section>`).join('');
}

/* ---------------------------- locale ------------------------------- */
const getLocale = () => {
  const q = new URLSearchParams(location.search).get('lang');
  if (copy[q]) return q;
  const saved = localStorage.getItem('ap-locale');
  if (copy[saved]) return saved;
  const nav = (navigator.language || 'pt');
  if (nav.startsWith('es')) return 'es';
  return 'pt-BR';
};
let locale = getLocale();

function setLocale(next, updateUrl = true){
  if (!copy[next]) return;
  locale = next;
  const t = copy[locale];
  document.documentElement.lang = locale;
  $$('[data-i18n]').forEach(el => { const v = t[el.dataset.i18n]; if (v !== undefined) el.innerHTML = v; });
  $$('[data-locale]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.locale === locale)));
  document.title = t.title;
  const meta = $('meta[name="description"]'); if (meta) meta.content = t.heroBody;
  renderProjects(t); renderTimeline(t); renderToolkit(t);
  loadPhotos(); observeReveals();
  localStorage.setItem('ap-locale', locale);
  if (updateUrl){
    const url = new URL(location.href);
    locale === 'pt-BR' ? url.searchParams.delete('lang') : url.searchParams.set('lang', locale);
    history.replaceState({}, '', url);
  }
}

/* ---------------------- scroll reveal + entrance ------------------- */
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let revealObserver;

function observeReveals(){
  const items = $$('[data-reveal]:not(.in)');
  if (reduceMotion){ items.forEach(el => el.classList.add('in')); return; }
  if (!revealObserver){
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); revealObserver.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
  }
  const vh = innerHeight * 0.92;
  items.forEach(el => {
    if (el.getBoundingClientRect().top < vh) el.classList.add('in'); // already in view → show now
    else revealObserver.observe(el);
  });
}

function playEntrance(){
  const anim = $$('.hero-anim');
  if (reduceMotion){ anim.forEach(el => el.classList.add('in')); return; }
  requestAnimationFrame(() => requestAnimationFrame(() => anim.forEach(el => el.classList.add('in'))));
}

/* ---------------------------- images ------------------------------ */
function loadPhotos(){
  $$('.photo-slot[data-asset]').forEach(slot => {
    if (slot.classList.contains('has-img')) return;
    const src = slot.dataset.asset;
    const img = new Image();
    img.onload = () => { slot.style.backgroundImage = `url("${src}")`; slot.classList.add('has-img'); };
    img.src = src;
  });
}

/* ---------------------------- header ------------------------------ */
const header = $('.site-header');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 40);

/* ---------------------------- boot -------------------------------- */
$$('[data-locale]').forEach(b => b.addEventListener('click', () => setLocale(b.dataset.locale)));
addEventListener('scroll', onScroll, { passive: true });

setLocale(locale, false);
checkRepos();
playEntrance();
onScroll();
