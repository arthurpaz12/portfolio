/* ------------------------------------------------------------------ *
 *  Arthur Paz, portfólio v2
 *  Conteúdo em 3 idiomas + revelação por scroll + entrada + imagens
 * ------------------------------------------------------------------ */

const copy = {
  en: {
    navWork:'Work', navAbout:'About', navContact:'Contact',
    role:'Web Developer & AI Automation Engineer',
    heroBody:'I build custom websites and systems, and turn manual processes into automations that run on their own, wiring language models into the tools a business already uses.',
    viewWork:'See the work', startConversation:'Let’s talk', scrollHint:'scroll',
    services:['Web development','Content automation','AI APIs & integrations','Data pipelines'],
    workEyebrow:'Selected work', workTitle:'Systems built to do useful work.',
    workIntro:'Four projects that turn slow, scattered processes into tools people can actually use.',
    problem:'The problem', solution:'The approach', how:'How it works', result:'What it enables', flow:'Process',
    toolkitEyebrow:'Toolkit', toolkitTitle:'The right tool for the job.',
    toolkitBody:'A practical mix of front-end, backend, models and integrations, chosen around the problem, not the trend.',
    aboutEyebrow:'About me', aboutTitle:'From the website to the system behind it.',
    aboutP1:'I’m Arthur, a web developer who also builds AI automation. I work across the whole thing: the website and the custom system, plus the behind-the-scenes that makes a process run on its own, always aimed at a business result.',
    aboutP2:'My base is web development and growth, SEO, retention and the full user journey. These days I pair that with LLMs in production: from the front-end and integrations to the backend that holds it together.',
    photoSlot:'photo · drop it at assets/arthur.jpg',
    profileFocus:'Focus', profileFocusValue:'Web + LLM workflows',
    profileBase:'Based in', profileBaseValue:'Porto Alegre, Brazil · remote',
    profileAvailability:'Availability', available:'Open to projects',
    contactEyebrow:'Let’s talk', contactTitle:'Have a process that should run itself?',
    contactBody:'A website, a system or an automation, tell me what’s eating your time and we’ll find where it helps.',
    emailMe:'Email me', footerNote:'Independent developer · Porto Alegre, Brazil · Remote projects', backToTop:'Back to top ↑',
    title:'Arthur Paz, Web Developer & AI Automation',
    tools:[
      ['Web & front-end','TypeScript · React · JavaScript · HTML / CSS · Vercel · Git'],
      ['Backend','Node.js · Python · Flask · PHP · REST APIs · Java'],
      ['AI & language models','Claude API · OpenAI GPT · Groq · Prompt engineering · Stable Diffusion · LoRA'],
      ['Automation','n8n · Pipeline design · Web scraping · API integration · Scheduling'],
    ],
    projects:[
      {title:'Auto Content Pipeline',type:'End-to-end AI video automation · Node.js',problem:'Producing and publishing a video can mean research, scripting, voice, editing, thumbnails and distribution, each handled separately.',solution:'A pipeline takes a topic through production stages and prepares video content for publishing across platforms.',how:'Thirteen connected stages cover research and scripting, text-to-speech, media assembly, thumbnail creation, publishing and analytics.',result:'A repeatable path from topic to finished video, with publishing and performance tracking in the same workflow.',flow:['Research','Script','Voice','Assemble','Publish'],tags:['Node.js','Claude','GPT','TTS','YouTube API','TikTok API','Sharp']},
      {title:'Content Research & Generation API',type:'Serverless AI automation · Python',problem:'Research and drafting can consume hours, leaving useful material scattered across notes and documents.',solution:'A serverless API collects source material, processes it with AI and writes organized results to Google Sheets.',how:'A Flask endpoint scrapes and cleans content, uses Groq and Claude, then syncs structured output to a spreadsheet.',result:'On-demand research and drafts delivered into a workspace the team already uses.',flow:['Collect','Clean','Process','Structure','Sync'],tags:['Python','Flask','BeautifulSoup','Groq','Claude','Google Sheets','Vercel']},
      {title:'Consistent AI Character Generation',type:'Generative image pipeline · ComfyUI + LoRA',problem:'A character can drift between generated images, making a consistent visual identity hard to maintain.',solution:'A custom image workflow uses a trained LoRA model to keep a character recognizable across scenes and poses.',how:'A curated dataset and custom LoRA training on Stable Diffusion XL feed a reusable ComfyUI workflow, including an AMD / ZLUDA setup.',result:'A documented, reusable workflow for generating a consistent character in different scenes.',flow:['Dataset','Train LoRA','Compose','Generate','Review'],tags:['ComfyUI','Stable Diffusion XL','LoRA','Python','AMD / ZLUDA']},
      {title:'Real-Time Market Monitoring & Alerts',type:'Data pipeline & dashboard · Python',problem:'Watching market data manually makes it difficult to track signals consistently across time.',solution:'A system collects exchange data, calculates technical indicators, presents a dashboard and sends Telegram alerts.',how:'A Python service uses ccxt and pandas, with Streamlit and Plotly for visualization and a Telegram bot for alerts.',result:'Ongoing market monitoring with a dashboard and alerts that surface notable changes.',flow:['Exchange data','Indicators','Dashboard','Signal','Telegram'],tags:['Python','ccxt','pandas','Streamlit','Plotly','Telegram Bot API']},
    ],
  },

  'pt-BR': {
    navWork:'Projetos', navAbout:'Sobre', navContact:'Contato',
    role:'Desenvolvedor web & automação com IA',
    heroBody:'Desenvolvo sites e sistemas sob medida e transformo processos manuais em automações que rodam sozinhas, ligando modelos de linguagem às ferramentas que a empresa já usa.',
    viewWork:'Ver os projetos', startConversation:'Vamos conversar', scrollHint:'role para ver',
    services:['Desenvolvimento web','Automação de conteúdo','APIs & integrações com IA','Pipelines de dados'],
    workEyebrow:'Projetos', workTitle:'Sistemas feitos para resolver problemas reais.',
    workIntro:'Quatro projetos que transformam processos lentos e dispersos em ferramentas que as pessoas conseguem usar.',
    problem:'O problema', solution:'A abordagem', how:'Como funciona', result:'O que possibilita', flow:'Etapas',
    toolkitEyebrow:'Ferramentas', toolkitTitle:'A ferramenta certa para cada tarefa.',
    toolkitBody:'Uma combinação prática de front-end, backend, modelos e integrações, escolhida pelo problema, não pela tendência.',
    aboutEyebrow:'Sobre mim', aboutTitle:'Do site ao sistema por trás dele.',
    aboutP1:'Sou Arthur, desenvolvedor web que também constrói automações com IA. Atuo no todo: o site e o sistema sob medida, mais os bastidores que fazem o processo rodar sozinho, sempre voltado ao resultado do negócio.',
    aboutP2:'Minha base é desenvolvimento web e crescimento, SEO, retenção e toda a jornada do usuário. Hoje junto isso a LLMs em produção: do front-end e das integrações ao backend que sustenta tudo.',
    photoSlot:'foto · trocar em assets/arthur.jpg',
    profileFocus:'Foco', profileFocusValue:'Web + fluxos com LLMs',
    profileBase:'Localização', profileBaseValue:'Porto Alegre, Brasil · remoto',
    profileAvailability:'Disponibilidade', available:'Aberto a projetos',
    contactEyebrow:'Vamos conversar', contactTitle:'Tem um processo que deveria funcionar sozinho?',
    contactBody:'Um site, um sistema ou uma automação, me conta o que está tomando seu tempo e a gente descobre onde isso ajuda.',
    emailMe:'Enviar e-mail', footerNote:'Desenvolvedor independente · Porto Alegre, Brasil · Projetos remotos', backToTop:'Voltar ao topo ↑',
    title:'Arthur Paz, Desenvolvedor web & automação com IA',
    tools:[
      ['Web & front-end','TypeScript · React · JavaScript · HTML / CSS · Vercel · Git'],
      ['Backend','Node.js · Python · Flask · PHP · APIs REST · Java'],
      ['IA e modelos de linguagem','Claude API · OpenAI GPT · Groq · Engenharia de prompts · Stable Diffusion · LoRA'],
      ['Automação','n8n · Desenho de pipelines · Web scraping · Integração de APIs · Agendamento'],
    ],
    projects:[
      {title:'Pipeline automatizado de conteúdo',type:'Automação de vídeo com IA de ponta a ponta · Node.js',problem:'Produzir e publicar um vídeo pode envolver pesquisa, roteiro, voz, edição, thumbnail e distribuição, cada etapa feita separadamente.',solution:'Um pipeline leva um tema pelas etapas de produção e prepara vídeos para publicação em diferentes plataformas.',how:'Treze etapas conectadas cobrem pesquisa e roteiro, voz sintetizada, montagem de mídia, criação de thumbnail, publicação e análise.',result:'Um caminho repetível do tema ao vídeo final, com publicação e acompanhamento de desempenho no mesmo fluxo.',flow:['Pesquisa','Roteiro','Voz','Montagem','Publicação'],tags:['Node.js','Claude','GPT','TTS','YouTube API','TikTok API','Sharp']},
      {title:'API de pesquisa e geração de conteúdo',type:'Automação de IA serverless · Python',problem:'Pesquisar e redigir conteúdo pode consumir horas, deixando informações úteis espalhadas por anotações e documentos.',solution:'Uma API serverless coleta fontes, processa o conteúdo com IA e organiza os resultados no Google Sheets.',how:'Um endpoint Flask coleta e limpa o conteúdo, usa Groq e Claude e sincroniza os dados estruturados com uma planilha.',result:'Pesquisas e rascunhos sob demanda, entregues no espaço de trabalho que a equipe já usa.',flow:['Coletar','Limpar','Processar','Estruturar','Sincronizar'],tags:['Python','Flask','BeautifulSoup','Groq','Claude','Google Sheets','Vercel']},
      {title:'Geração consistente de personagens com IA',type:'Pipeline de geração de imagens · ComfyUI + LoRA',problem:'A aparência de um personagem pode variar entre imagens geradas, dificultando manter uma identidade visual consistente.',solution:'Um fluxo de geração personalizado usa um modelo LoRA treinado para manter o personagem reconhecível em diferentes cenas e poses.',how:'Uma base de imagens curada e o treinamento de um LoRA próprio em Stable Diffusion XL alimentam um fluxo reutilizável no ComfyUI, incluindo configuração AMD / ZLUDA.',result:'Um processo documentado e reutilizável para criar imagens do mesmo personagem em diferentes cenas.',flow:['Imagens','Treinar LoRA','Compor','Gerar','Revisar'],tags:['ComfyUI','Stable Diffusion XL','LoRA','Python','AMD / ZLUDA']},
      {title:'Monitoramento de mercado e alertas em tempo real',type:'Pipeline de dados e dashboard · Python',problem:'Acompanhar dados de mercado manualmente dificulta observar sinais de forma consistente ao longo do tempo.',solution:'Um sistema coleta dados de exchanges, calcula indicadores técnicos, apresenta um dashboard e envia alertas pelo Telegram.',how:'Um serviço Python usa ccxt e pandas, com Streamlit e Plotly para visualização e um bot do Telegram para os alertas.',result:'Monitoramento contínuo com dashboard e alertas que destacam mudanças relevantes.',flow:['Dados da exchange','Indicadores','Dashboard','Sinal','Telegram'],tags:['Python','ccxt','pandas','Streamlit','Plotly','Telegram Bot API']},
    ],
  },

  es: {
    navWork:'Proyectos', navAbout:'Sobre mí', navContact:'Contacto',
    role:'Desarrollador web & automatización con IA',
    heroBody:'Desarrollo sitios y sistemas a medida y convierto procesos manuales en automatizaciones que funcionan solas, conectando modelos de lenguaje con las herramientas que la empresa ya usa.',
    viewWork:'Ver proyectos', startConversation:'Hablemos', scrollHint:'desliza',
    services:['Desarrollo web','Automatización de contenido','APIs e integraciones con IA','Pipelines de datos'],
    workEyebrow:'Proyectos', workTitle:'Sistemas diseñados para resolver problemas reales.',
    workIntro:'Cuatro proyectos que convierten procesos lentos y dispersos en herramientas que las personas pueden usar.',
    problem:'El problema', solution:'El enfoque', how:'Cómo funciona', result:'Qué permite', flow:'Etapas',
    toolkitEyebrow:'Herramientas', toolkitTitle:'La herramienta adecuada para cada tarea.',
    toolkitBody:'Una combinación práctica de front-end, backend, modelos e integraciones, elegida según el problema y no la tendencia.',
    aboutEyebrow:'Sobre mí', aboutTitle:'Del sitio al sistema que lo sostiene.',
    aboutP1:'Soy Arthur, desarrollador web que también construye automatización con IA. Trabajo en todo: el sitio y el sistema a medida, más lo que pasa detrás para que un proceso funcione solo, siempre orientado a un resultado de negocio.',
    aboutP2:'Mi base es el desarrollo web y el crecimiento, SEO, retención y todo el recorrido del usuario. Hoy lo combino con LLMs en producción: desde el front-end y las integraciones hasta el backend que lo sostiene.',
    photoSlot:'foto · cambiar en assets/arthur.jpg',
    profileFocus:'Enfoque', profileFocusValue:'Web + flujos con LLMs',
    profileBase:'Ubicación', profileBaseValue:'Porto Alegre, Brasil · remoto',
    profileAvailability:'Disponibilidad', available:'Disponible para proyectos',
    contactEyebrow:'Hablemos', contactTitle:'¿Hay un proceso que debería funcionar solo?',
    contactBody:'Un sitio, un sistema o una automatización, cuéntame qué te quita tiempo y vemos dónde ayuda.',
    emailMe:'Escríbeme', footerNote:'Desarrollador independiente · Porto Alegre, Brasil · Proyectos remotos', backToTop:'Volver arriba ↑',
    title:'Arthur Paz, Desarrollador web & automatización con IA',
    tools:[
      ['Web & front-end','TypeScript · React · JavaScript · HTML / CSS · Vercel · Git'],
      ['Backend','Node.js · Python · Flask · PHP · API REST · Java'],
      ['IA y modelos de lenguaje','Claude API · OpenAI GPT · Groq · Ingeniería de prompts · Stable Diffusion · LoRA'],
      ['Automatización','n8n · Diseño de pipelines · Web scraping · Integración de API · Programación'],
    ],
    projects:[
      {title:'Pipeline automatizado de contenido',type:'Automatización integral de video con IA · Node.js',problem:'Producir y publicar un video puede incluir investigación, guion, voz, edición, miniaturas y distribución, cada paso por separado.',solution:'Un pipeline lleva un tema por las etapas de producción y prepara videos para publicarlos en distintas plataformas.',how:'Trece etapas conectadas cubren investigación y guion, voz sintética, montaje de medios, creación de miniaturas, publicación y analítica.',result:'Un proceso repetible desde el tema hasta el video final, con publicación y seguimiento del rendimiento en el mismo flujo.',flow:['Investigar','Guion','Voz','Montaje','Publicar'],tags:['Node.js','Claude','GPT','TTS','YouTube API','TikTok API','Sharp']},
      {title:'API de investigación y generación de contenido',type:'Automatización de IA serverless · Python',problem:'La investigación y la redacción pueden llevar horas y dejar información útil dispersa entre notas y documentos.',solution:'Una API serverless recopila fuentes, procesa el contenido con IA y organiza los resultados en Google Sheets.',how:'Un endpoint Flask recopila y limpia contenido, utiliza Groq y Claude y sincroniza los datos estructurados con una hoja de cálculo.',result:'Investigación y borradores bajo demanda, entregados en el espacio de trabajo que el equipo ya utiliza.',flow:['Recopilar','Limpiar','Procesar','Estructurar','Sincronizar'],tags:['Python','Flask','BeautifulSoup','Groq','Claude','Google Sheets','Vercel']},
      {title:'Generación consistente de personajes con IA',type:'Pipeline de generación de imágenes · ComfyUI + LoRA',problem:'La apariencia de un personaje puede cambiar entre imágenes generadas y dificultar la consistencia visual.',solution:'Un flujo de imagen personalizado usa un modelo LoRA entrenado para mantener reconocible al personaje en distintas escenas y poses.',how:'Un conjunto de imágenes curado y el entrenamiento de un LoRA propio con Stable Diffusion XL alimentan un flujo reutilizable en ComfyUI, incluida una configuración AMD / ZLUDA.',result:'Un proceso documentado y reutilizable para generar imágenes del mismo personaje en diferentes escenas.',flow:['Imágenes','Entrenar LoRA','Componer','Generar','Revisar'],tags:['ComfyUI','Stable Diffusion XL','LoRA','Python','AMD / ZLUDA']},
      {title:'Monitoreo de mercado y alertas en tiempo real',type:'Pipeline de datos y dashboard · Python',problem:'Seguir los datos del mercado manualmente dificulta observar señales de forma constante a lo largo del tiempo.',solution:'Un sistema recopila datos de exchanges, calcula indicadores técnicos, muestra un dashboard y envía alertas por Telegram.',how:'Un servicio Python usa ccxt y pandas, con Streamlit y Plotly para visualizar y un bot de Telegram para las alertas.',result:'Monitoreo continuo con dashboard y alertas que destacan los cambios relevantes.',flow:['Datos del exchange','Indicadores','Dashboard','Señal','Telegram'],tags:['Python','ccxt','pandas','Streamlit','Plotly','Telegram Bot API']},
    ],
  },
};

/* ---------------------------- rendering ---------------------------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const projectHost  = $('#projects');
const toolkitHost  = $('#toolkit');
const servicesHost = $('#hero-services');

const projImages = [
  ['assets/project-1a.jpg','assets/project-1b.jpg'],
  ['assets/project-2.jpg'],
  ['assets/project-3.jpg'],
  ['assets/project-4.jpg'],
];
function renderProjects(t){
  projectHost.innerHTML = t.projects.map((p, i) => {
    const imgs = projImages[i] || [];
    const media = imgs.length > 1
      ? `<div class="case-media multi"><span class="case-no">0${i+1}</span>${imgs.map(s => `<img class="shot" src="${s}" alt="" loading="lazy">`).join('')}</div>`
      : `<div class="case-media"><span class="case-no">0${i+1}</span><img class="shot cover" src="${imgs[0]||''}" alt="" loading="lazy"></div>`;
    return `
    <article class="case reveal" data-reveal>
      ${media}
      <div class="case-body">
        <p class="case-type">${p.type}</p>
        <h3 class="case-title display">${p.title}</h3>
        <div class="case-grid">
          <div><h4>${t.problem}</h4><p>${p.problem}</p></div>
          <div><h4>${t.solution}</h4><p>${p.solution}</p></div>
          <div><h4>${t.how}</h4><p>${p.how}</p></div>
          <div><h4>${t.result}</h4><p class="is-result">${p.result}</p></div>
        </div>
        <div class="case-flow"><span class="flow-label">${t.flow}</span>${p.flow.map(s => `<span class="flow-step">${s}</span>`).join('<span class="flow-arrow">→</span>')}</div>
        <div class="case-tags">${p.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
      </div>
    </article>`;
  }).join('');
}
function renderToolkit(t){
  toolkitHost.innerHTML = t.tools.map(g => `
    <section class="tool-group reveal" data-reveal><h3>${g[0]}</h3><p>${g[1]}</p></section>`).join('');
}
function renderServices(t){
  if (!servicesHost) return;
  servicesHost.innerHTML = t.services.map(s => `<li>${s}</li>`).join('');
}

/* ---------------------------- locale ------------------------------- */
const getLocale = () => {
  const q = new URLSearchParams(location.search).get('lang');
  if (copy[q]) return q;
  const saved = localStorage.getItem('ap-locale');
  if (copy[saved]) return saved;
  const nav = (navigator.language || 'en');
  if (nav.startsWith('pt')) return 'pt-BR';
  if (nav.startsWith('es')) return 'es';
  return 'en';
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
  renderServices(t); renderProjects(t); renderToolkit(t);
  loadPhotos(); observeReveals();
  localStorage.setItem('ap-locale', locale);
  if (updateUrl){
    const url = new URL(location.href);
    locale === 'en' ? url.searchParams.delete('lang') : url.searchParams.set('lang', locale);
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
playEntrance();
onScroll();
