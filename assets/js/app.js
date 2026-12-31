// =========================================================================
// 1. RENDERIZADO DE CARRUSEL ESTELAR (CON AUTOPLAY Y FLECHAS RESALTADAS)
// =========================================================================
const featuredWrapper = document.getElementById('featured-carousel-wrapper');
const featuredContainer = document.getElementById('featured-carousel');
const projectsGrid = document.getElementById('projects-grid');
const filterButtons = document.querySelectorAll('.filter-btn');

let currentSlideIndex = 0;
let carouselAutoplayTimer = null;
let isCarouselHovered = false;

function getMainPortfolioProjects() {
  const rentabilidad = typeof internshipProjectsData !== 'undefined'
    ? internshipProjectsData.find(p => p.id === 'mecsa-rentabilidad')
    : null;
  const baseProjects = typeof projectsData !== 'undefined' ? projectsData : [];
  return rentabilidad ? [rentabilidad, ...baseProjects] : baseProjects;
}

function getAllSearchableProjects() {
  const main = typeof projectsData !== 'undefined' ? projectsData : [];
  const internship = typeof internshipProjectsData !== 'undefined' ? internshipProjectsData : [];
  const map = new Map();
  [...internship, ...main].forEach(item => {
    if (!map.has(item.id)) map.set(item.id, item);
  });
  return Array.from(map.values());
}

function getProjectActionLink(project) {
  if (project.liveUrl) {
    return `<a href="${project.liveUrl}" target="_blank" class="inline-flex items-center gap-1.5 text-xs font-mono text-cyber-neon hover:underline font-bold">
      Sitio en vivo <span>↗</span>
    </a>`;
  }
  if (project.repoUrl) {
    return `<a href="${project.repoUrl}" target="_blank" class="inline-flex items-center gap-1.5 text-xs font-mono text-purple-400 hover:underline font-bold">
      GitHub <span>↗</span>
    </a>`;
  }
  if (project.badge) {
    return `<span class="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 font-semibold">
      ● ${project.badge}
    </span>`;
  }
  return '';
}

function startCarouselAutoplay(featuredList) {
  stopCarouselAutoplay();
  if (!featuredList || featuredList.length <= 1) return;

  carouselAutoplayTimer = setInterval(() => {
    if (!isCarouselHovered) {
      currentSlideIndex = (currentSlideIndex + 1) % featuredList.length;
      renderFeaturedCarousel(featuredList, false);
    }
  }, 6000);
}

function stopCarouselAutoplay() {
  if (carouselAutoplayTimer) {
    clearInterval(carouselAutoplayTimer);
    carouselAutoplayTimer = null;
  }
}

function renderFeaturedCarousel(featuredList, resetTimer = true) {
  if (!featuredContainer || featuredList.length === 0) return;

  const project = featuredList[currentSlideIndex];
  const ribbonLabel = project.id === 'mecsa-rentabilidad'
    ? '★ Experiencia Corporativa · Grupo Mecsa'
    : '★ Proyecto Estelar';

  featuredContainer.innerHTML = `
    <article class="spotlight-card bg-cyber-card border border-cyber-neon/40 rounded-2xl overflow-hidden shadow-[0_0_35px_rgba(0,240,255,0.1)] transition-all">
      <!-- Barra superior de control del Carrusel con flechas resaltadas -->
      <div class="bg-black/90 px-5 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
        <span class="text-cyber-neon font-bold">${ribbonLabel}</span>
        
        <div class="flex items-center gap-3.5 ml-auto">
          <div class="flex items-center gap-1.5">
            ${featuredList.map((_, idx) => `
              <button data-slide-to="${idx}" aria-label="Ir al proyecto ${idx + 1}" class="carousel-dot h-2.5 rounded-full transition-all ${idx === currentSlideIndex ? 'w-7 bg-cyber-neon shadow-[0_0_10px_#00f0ff]' : 'w-2.5 bg-white/30 hover:bg-white/60'}"></button>
            `).join('')}
          </div>
          <span class="text-slate-300 font-bold text-xs">${currentSlideIndex + 1} / ${featuredList.length}</span>
          <div class="flex items-center gap-2">
            <button id="carousel-prev" aria-label="Proyecto anterior" title="Anterior" class="w-9 h-9 rounded-xl bg-cyber-neon/15 hover:bg-cyber-neon text-cyber-neon hover:text-black border border-cyber-neon/50 hover:border-cyber-neon shadow-[0_0_15px_rgba(0,240,255,0.2)] flex items-center justify-center text-base font-extrabold transition-all">
              ←
            </button>
            <button id="carousel-next" aria-label="Siguiente proyecto" title="Siguiente" class="w-9 h-9 rounded-xl bg-cyber-neon/15 hover:bg-cyber-neon text-cyber-neon hover:text-black border border-cyber-neon/50 hover:border-cyber-neon shadow-[0_0_15px_rgba(0,240,255,0.2)] flex items-center justify-center text-base font-extrabold transition-all">
              →
            </button>
          </div>
        </div>
      </div>

      <!-- Diseño horizontal compacto (Imagen izquierda + Info derecha) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <a href="proyecto.html?id=${project.id}" class="lg:col-span-5 block h-52 sm:h-60 lg:h-auto bg-black/70 overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10 relative group">
          <img src="${project.cover}" alt="${project.title}" class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500">
          <span class="absolute bottom-3 right-3 bg-black/85 backdrop-blur-md border border-white/15 text-slate-200 font-mono text-[10px] px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
            Ver ${project.gallery.length} evidencias →
          </span>
        </a>

        <div class="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div class="space-y-2.5">
            <div>
              <a href="proyecto.html?id=${project.id}" class="inline-block">
                <h3 class="text-xl sm:text-2xl font-bold text-white hover:text-cyber-neon transition-colors">${project.title}</h3>
              </a>
              <p class="font-mono text-xs text-purple-400 mt-0.5">${project.subtitle}</p>
            </div>

            <p class="text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-3">
              ${project.summary}
            </p>

            <div class="flex flex-wrap gap-1.5 pt-1 font-mono text-[11px]">
              ${project.tags.map(tag => `<span class="bg-white/[0.04] text-slate-300 border border-white/10 px-2 py-0.5 rounded-md">${tag}</span>`).join('')}
            </div>
          </div>

          <div class="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-4">
              ${getProjectActionLink(project)}
              <a href="proyecto.html?id=${project.id}" class="inline-flex items-center gap-1 text-xs font-mono text-slate-300 hover:text-white transition-colors">
                Galería (${project.gallery.length})
              </a>
            </div>
            <button data-drawer-id="${project.id}" class="open-drawer-btn font-mono text-xs bg-cyber-neon/10 hover:bg-cyber-neon text-cyber-neon hover:text-black border border-cyber-neon/40 px-3.5 py-1.5 rounded-lg transition-all font-bold">
              Ver arquitectura →
            </button>
          </div>
        </div>
      </div>
    </article>
  `;

  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentSlideIndex = (currentSlideIndex - 1 + featuredList.length) % featuredList.length;
      renderFeaturedCarousel(featuredList, true);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentSlideIndex = (currentSlideIndex + 1) % featuredList.length;
      renderFeaturedCarousel(featuredList, true);
    });
  }

  document.querySelectorAll('.carousel-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      currentSlideIndex = parseInt(dot.getAttribute('data-slide-to'), 10);
      renderFeaturedCarousel(featuredList, true);
    });
  });

  bindDrawerButtons();
  initSpotlight();

  if (resetTimer) {
    startCarouselAutoplay(featuredList);
  }
}

if (featuredContainer) {
  featuredContainer.addEventListener('mouseenter', () => {
    isCarouselHovered = true;
  });
  featuredContainer.addEventListener('mouseleave', () => {
    isCarouselHovered = false;
  });
}

function bindDrawerButtons() {
  document.querySelectorAll('.open-drawer-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      openProjectDrawer(btn.getAttribute('data-drawer-id'));
    });
  });
}

function renderProjects(filter = 'all') {
  if (!projectsGrid) return;

  const portfolioList = getMainPortfolioProjects();
  let gridList = [];

  if (filter === 'all') {
    const featuredList = portfolioList.filter(p => p.featured);
    gridList = portfolioList.filter(p => !p.featured);

    if (featuredWrapper) featuredWrapper.classList.remove('hidden');
    renderFeaturedCarousel(featuredList, true);
  } else {
    stopCarouselAutoplay();
    if (featuredWrapper) featuredWrapper.classList.add('hidden');
    gridList = portfolioList.filter(p => p.categories.includes(filter));
  }

  projectsGrid.innerHTML = gridList.map(project => `
    <article class="spotlight-card bg-cyber-card border border-white/10 hover:border-cyber-neon/50 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between group">
      <div>
        <a href="proyecto.html?id=${project.id}" class="block h-44 bg-black/70 overflow-hidden border-b border-white/10 relative">
          <img src="${project.cover}" alt="${project.title}" class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500">
          <span class="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md border border-white/15 text-slate-200 font-mono text-[10px] px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
            Ver ${project.gallery.length} fotos →
          </span>
        </a>
        
        <div class="p-5 space-y-2.5">
          <div>
            <a href="proyecto.html?id=${project.id}" class="inline-block">
              <h3 class="text-lg font-bold text-white group-hover:text-cyber-neon transition-colors">${project.title}</h3>
            </a>
            <p class="font-mono text-[11px] text-slate-400 mt-0.5">${project.subtitle}</p>
          </div>
          
          <p class="text-slate-300 text-xs leading-relaxed line-clamp-3">
            ${project.summary}
          </p>
          
          <div class="flex flex-wrap gap-1.5 pt-1 font-mono text-[11px]">
            ${project.tags.map(tag => `<span class="bg-white/[0.04] text-slate-300 border border-white/10 px-2 py-0.5 rounded-md">${tag}</span>`).join('')}
          </div>
        </div>
      </div>

      <div class="px-5 py-3.5 bg-white/[0.02] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3.5">
          ${getProjectActionLink(project)}
          <a href="proyecto.html?id=${project.id}" class="inline-flex items-center gap-1 text-xs font-mono text-slate-300 hover:text-white transition-colors">
            Galería (${project.gallery.length})
          </a>
        </div>
        <button data-drawer-id="${project.id}" class="open-drawer-btn font-mono text-xs bg-white/5 hover:bg-cyber-neon/15 text-slate-200 hover:text-cyber-neon border border-white/10 hover:border-cyber-neon/40 px-3 py-1.5 rounded-lg transition-all">
          Ver arquitectura →
        </button>
      </div>
    </article>
  `).join('');

  bindDrawerButtons();
  initSpotlight();
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

// =========================================================================
// 2. DRAWER LATERAL RESUMIDO (VISTA RÁPIDA DE ARQUITECTURA)
// =========================================================================
const drawer = document.getElementById('project-drawer');
const drawerBackdrop = document.getElementById('project-drawer-backdrop');
const drawerContent = document.getElementById('drawer-content');

function openProjectDrawer(projectId) {
  const allProjects = getAllSearchableProjects();
  const project = allProjects.find(p => p.id === projectId);
  if (!project) return;

  let secondaryLink = '';
  if (project.liveUrl) {
    secondaryLink = `<a href="${project.liveUrl}" target="_blank" class="text-center bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 font-bold py-2.5 px-4 rounded-xl text-xs font-mono transition-colors">Demo en Vivo ↗</a>`;
  } else if (project.repoUrl) {
    secondaryLink = `<a href="${project.repoUrl}" target="_blank" class="text-center bg-white/5 hover:bg-white/10 text-purple-300 border border-purple-500/30 font-bold py-2.5 px-4 rounded-xl text-xs font-mono transition-colors">GitHub ↗</a>`;
  }

  drawerContent.innerHTML = `
    <div class="flex items-center justify-between border-b border-white/10 pb-4">
      <span class="font-mono text-xs text-cyber-neon">RESUMEN TÉCNICO // ${project.id.toUpperCase()}</span>
      <button id="btn-close-drawer" class="text-slate-400 hover:text-white font-mono text-sm px-2.5 py-1 rounded-lg bg-white/5">✕ Cerrar</button>
    </div>

    <div class="rounded-xl overflow-hidden border border-white/10 h-44 bg-black">
      <img src="${project.cover}" alt="${project.title}" class="w-full h-full object-cover object-top">
    </div>

    <div class="space-y-1.5">
      <h3 class="text-xl font-bold text-white">${project.title}</h3>
      <p class="text-xs font-mono text-purple-400">${project.subtitle}</p>
    </div>

    <div class="space-y-2.5">
      <h4 class="font-mono text-xs font-bold text-cyber-neon uppercase tracking-wider">Arquitectura Clave</h4>
      <div class="space-y-2">
        ${project.drawerSummary.architecture.map((step, i) => `
          <div class="flex items-start gap-3 p-2.5 rounded-xl bg-black/50 border border-white/10 text-xs">
            <span class="font-mono font-bold text-cyber-neon">0${i + 1}</span>
            <span class="text-slate-200 leading-relaxed">${step}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-200 leading-relaxed">
      <strong class="font-mono text-emerald-400 block mb-1">Punto Destacado:</strong>
      ${project.drawerSummary.highlight}
    </div>

    <div class="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
      <a href="proyecto.html?id=${project.id}" class="flex-1 text-center bg-cyber-neon hover:bg-sky-300 text-black font-bold py-2.5 px-4 rounded-xl text-xs font-mono transition-colors shadow-[0_0_15px_rgba(0,240,255,0.2)]">
        Abrir ficha completa (${project.gallery.length} fotos) →
      </a>
      ${secondaryLink}
    </div>
  `;

  const closeBtn = document.getElementById('btn-close-drawer');
  if (closeBtn) closeBtn.addEventListener('click', closeProjectDrawer);

  drawerBackdrop.classList.remove('hidden');
  setTimeout(() => {
    drawerBackdrop.classList.remove('opacity-0');
    drawer.classList.remove('translate-x-full');
  }, 10);
}

function closeProjectDrawer() {
  drawer.classList.add('translate-x-full');
  drawerBackdrop.classList.add('opacity-0');
  setTimeout(() => {
    drawerBackdrop.classList.add('hidden');
  }, 300);
}

if (drawerBackdrop) {
  drawerBackdrop.addEventListener('click', closeProjectDrawer);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeProjectDrawer();
});

// =========================================================================
// 3. CONSOLA INTERACTIVA CON HISTORIAL Y AUTOCOMPLETADO TAB
// =========================================================================
const terminalScreen = document.getElementById('terminal-screen');
const commandInput = document.getElementById('command-input');
let commandHistory = [];
let historyIndex = -1;

const availableCommands = [
  'ayuda', 'sobre-mi', 'pasantia', 'proyectos', 'arquitectura',
  'habilidades', 'certificaciones', 'limpiar',
  'ver mecsa-rentabilidad', 'ver pararrayos-cr', 'ver mecsa-el-salvador',
  'ver mecsa-asfaltos', 'ver dunder-mifflin', 'ver vita-sanctorum',
  'ver reciclaje-cartago', 'ver contratista', 'ver english-quest',
  'ver invictus-dashboard'
];

const staticCommands = {
  'ayuda': `
    <div class="text-slate-300 space-y-1">
      <p class="text-emerald-400 font-bold">Comandos disponibles:</p>
      <p>• <span class="text-cyber-neon">sobre-mi</span>            - Perfil profesional y enfoque técnico</p>
      <p>• <span class="text-cyber-neon">pasantia</span>            - Logros como Pasante TI en Grupo Mecsa (Sept - Dic 2026)</p>
      <p>• <span class="text-cyber-neon">proyectos</span>           - Lista de sistemas y proyectos desarrollados</p>
      <p>• <span class="text-cyber-neon">ver &lt;proyecto&gt;</span>      - Abre el resumen técnico (ej: <span class="text-purple-400">ver mecsa-rentabilidad</span>)</p>
      <p>• <span class="text-cyber-neon">habilidades</span>         - Stack tecnológico completo</p>
      <p>• <span class="text-cyber-neon">certificaciones</span>     - Credenciales Cisco, Scrum y Universidad Mecsa</p>
      <p>• <span class="text-rose-400">limpiar</span>             - Limpia la terminal</p>
    </div>
  `,
  'sobre-mi': `
    <div class="text-slate-300 space-y-1">
      <p class="text-emerald-400 font-bold">[PERFIL PROFESIONAL]</p>
      <p>Soy Eduardo Ramírez, estudiante de Ingeniería en Sistemas de la Computación (Universidad Fidélitas) con experiencia práctica en Grupo Mecsa.</p>
      <p>Trabajo con PHP, PostgreSQL, MySQL, Oracle PL/SQL, JavaScript, CSS moderno y herramientas de BI (Power BI y Looker Studio).</p>
    </div>
  `,
  'pasantia': `
    <div class="text-slate-300 space-y-1.5">
      <p class="text-emerald-400 font-bold">[PASANTÍA TI — GRUPO MECSA (SEPT – DIC 2026)]</p>
      <p>• <span class="text-white font-bold">Módulo de Rentabilidad:</span> Desarrollo en PHP y PostgreSQL para control de costos ofertados vs. reales (entregado vía Pull Request).</p>
      <p>• <span class="text-white font-bold">Portales Corporativos:</span> Pararrayos CR (producción en Hostinger + Bitrix), Mecsa El Salvador (Figma + PHP/Docker) y Mecsa Asfaltos (Figma).</p>
      <p>• <span class="text-white font-bold">Analítica &amp; Documentación:</span> 10 tableros en Power BI / Looker Studio sobre SQL y documentación funcional de 4 sistemas internos.</p>
      <p class="text-slate-400 pt-1">Tip: escribe <span class="text-cyber-neon">ver mecsa-rentabilidad</span> o <span class="text-cyber-neon">ver pararrayos-cr</span> para ver evidencias.</p>
    </div>
  `,
  'proyectos': `
    <div class="text-slate-300 space-y-1.5">
      <p class="text-emerald-400 font-bold">[7 PROYECTOS DESTACADOS]</p>
      <p>1. <span class="text-white font-bold">Módulo de Rentabilidad (Grupo Mecsa)</span> — PHP, PostgreSQL, Pull Request</p>
      <p>2. <span class="text-white font-bold">Dunder Mifflin IT</span> — PHP 8 (OCI8), Oracle PL/SQL, MVC 4 Capas, Gemini AI</p>
      <p>3. <span class="text-white font-bold">Vita Sanctorum</span> — PHP 8, MySQL (PDO), JS, CSS3, Gemini AI API</p>
      <p>4. <span class="text-white font-bold">Gestión de Reciclaje - Cartago</span> — PHP (PDO), MySQL, Leaflet.js, CSRF</p>
      <p>5. <span class="text-white font-bold">Sitio Web Contratista</span> — PHP, MySQL (PDO), Transacciones SQL</p>
      <p>6. <span class="text-white font-bold">English Quest</span> — PHP (PDO), MySQL, Sistema Gamificado</p>
      <p>7. <span class="text-white font-bold">Dashboard Deportivo Invictus</span> — API REST, MySQL, JavaScript</p>
    </div>
  `,
  'arquitectura': `
    <div class="text-slate-300 space-y-1">
      <p class="text-emerald-400 font-bold">[ARQUITECTURA &amp; BASES DE DATOS]</p>
      <p>• Encapsulamiento en Oracle PL/SQL (SYS_REFCURSOR), PDO en MySQL y modelado en PostgreSQL.</p>
      <p>• Seguridad mediante RBAC, control de sesiones, tokens CSRF y hashing BCRYPT.</p>
      <p>• Integración de APIs (Gemini AI y Bitrix CRM) desde endpoints PHP en servidor.</p>
    </div>
  `,
  'habilidades': `
    <div class="text-slate-300 space-y-1">
      <p class="text-emerald-400 font-bold">[STACK TECNOLÓGICO]</p>
      <p>• <span class="text-white">Backend &amp; Datos:</span> PHP 8 (PDO / OCI8), PostgreSQL, MySQL, Oracle PL/SQL, Java</p>
      <p>• <span class="text-white">Frontend &amp; Diseño:</span> JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap, Figma</p>
      <p>• <span class="text-white">Analítica &amp; Tools:</span> Power BI, Looker Studio, Git/GitHub, Docker, Bitrix CRM, Scrum</p>
    </div>
  `,
  'certificaciones': `
    <div class="text-slate-300 space-y-1">
      <p class="text-emerald-400 font-bold">[CERTIFICACIONES &amp; FORMACIÓN]</p>
      <p>• CCNA: Switching, Routing &amp; Wireless + Intro to Networks &amp; IoT (Cisco)</p>
      <p>• Scrum Fundamentals Certified (SCRUMstudy)</p>
      <p>• Especialización Interna Grupo Mecsa: Power BI, Looker Studio, SQL con OVER, ETL PostgreSQL y Ciberseguridad SGSI</p>
    </div>
  `
};

function appendTerminalLine(html) {
  if (!terminalScreen) return;
  const div = document.createElement('div');
  div.innerHTML = html;
  terminalScreen.appendChild(div);
  terminalScreen.scrollTop = terminalScreen.scrollHeight;
}

function runCommand(rawCmd) {
  const cleanCmd = rawCmd.trim().toLowerCase();
  if (!cleanCmd) return;

  commandHistory.push(cleanCmd);
  historyIndex = commandHistory.length;

  if (cleanCmd === 'limpiar' || cleanCmd === 'clear') {
    terminalScreen.innerHTML = '<p class="text-slate-500">Terminal limpia. Escribe <span class="text-cyber-neon">ayuda</span> para ver comandos.</p>';
    return;
  }

  appendTerminalLine(`<span class="text-cyber-neon font-bold">&gt;</span> <span class="text-white">${cleanCmd}</span>`);

  if (cleanCmd.startsWith('ver ')) {
    const slug = cleanCmd.replace('ver ', '').trim();
    const found = getAllSearchableProjects().find(p => p.id === slug);
    if (found) {
      appendTerminalLine(`<p class="text-emerald-400">Abriendo resumen técnico de <span class="font-bold">${found.title}</span>...</p>`);
      openProjectDrawer(found.id);
    } else {
      appendTerminalLine(`<p class="text-rose-400">Proyecto '${slug}' no encontrado. Escribe <span class="text-cyber-neon">proyectos</span> o <span class="text-cyber-neon">pasantia</span> para ver los IDs.</p>`);
    }
    return;
  }

  if (staticCommands[cleanCmd]) {
    appendTerminalLine(staticCommands[cleanCmd]);
  } else {
    appendTerminalLine(`<p class="text-rose-400">Comando no reconocido: '${cleanCmd}'. Escribe <span class="text-cyber-neon">ayuda</span>.</p>`);
  }
}

document.querySelectorAll('.cmd-pill, #btn-clear-terminal').forEach(btn => {
  btn.addEventListener('click', () => {
    runCommand(btn.getAttribute('data-cmd'));
  });
});

if (commandInput) {
  commandInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      runCommand(commandInput.value);
      commandInput.value = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        commandInput.value = commandHistory[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        commandInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        commandInput.value = '';
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = commandInput.value.trim().toLowerCase();
      if (!val) return;
      const match = availableCommands.find(c => c.startsWith(val));
      if (match) commandInput.value = match;
    }
  });
}

// =========================================================================
// 4. UTILIDADES (COPIAR CORREO, SPOTLIGHT, REVEAL, FORMULARIO)
// =========================================================================
const copyEmailBtn = document.getElementById('copy-email-btn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', () => {
    navigator.clipboard.writeText('ramirezreynosae@gmail.com').then(() => {
      const label = document.getElementById('copy-email-text');
      label.textContent = '¡Correo copiado!';
      label.classList.add('text-emerald-400');
      setTimeout(() => {
        label.textContent = 'Copiar correo';
        label.classList.remove('text-emerald-400');
      }, 2000);
    });
  });
}

function initSpotlight() {
  document.querySelectorAll('.spotlight-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = this.name.value;
    const email = this.email.value;
    const message = this.message.value;

    const subject = encodeURIComponent(`Contacto Portafolio - ${name}`);
    const body = encodeURIComponent(`Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`);
    
    formStatus.textContent = 'Abriendo cliente de correo...';
    formStatus.className = 'text-xs font-mono text-center font-bold text-cyber-neon block';
    
    window.location.href = `mailto:ramirezreynosae@gmail.com?subject=${subject}&body=${body}`;
    this.reset();
  });
}

// =========================================================================
// 5. AGENTE IA - WIDGET DE CHAT CON GEMINI REAL
// =========================================================================
const aiChatToggle = document.getElementById('ai-chat-toggle');
const aiChatBox = document.getElementById('ai-chat-box');
const aiChatClose = document.getElementById('ai-chat-close');
const aiMessagesContainer = document.getElementById('ai-messages-container');
const aiUserInput = document.getElementById('ai-user-input');
const aiSendBtn = document.getElementById('ai-send-btn');

const WORKER_URL = "https://eduardo-gemini-ai.ramirezreynosae.workers.dev";

let chatHistory = [];

const MASCOT_AVATAR_SVG = `
  <svg viewBox="0 0 120 82" class="w-4 h-auto" aria-hidden="true">
    <polygon points="22,42 14,10 44,28" fill="#111119" stroke="#00f0ff" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="98,42 106,10 76,28" fill="#111119" stroke="#00f0ff" stroke-width="5" stroke-linejoin="round"/>
    <rect x="18" y="26" width="84" height="52" rx="22" fill="#111119" stroke="#00f0ff" stroke-width="5"/>
    <rect x="28" y="38" width="64" height="28" rx="12" fill="#09090e"/>
    <circle cx="44" cy="52" r="6" fill="#00f0ff"/>
    <circle cx="76" cy="52" r="6" fill="#00f0ff"/>
  </svg>
`;

if (aiChatToggle && aiChatBox) {
  aiChatToggle.addEventListener('click', () => {
    aiChatBox.classList.toggle('hidden');
    aiChatBox.classList.toggle('flex');
    if (aiChatBox.classList.contains('flex') && aiUserInput) {
      aiUserInput.focus();
    }
  });
}

if (aiChatClose && aiChatBox) {
  aiChatClose.addEventListener('click', () => {
    aiChatBox.classList.add('hidden');
    aiChatBox.classList.remove('flex');
  });
}

function formatAiText(text) {
  return text
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+)\)/g, '<a href="$2" target="_blank" class="text-cyber-neon underline hover:text-sky-300">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="font-mono text-[11px] bg-black/40 text-cyber-neon px-1 py-0.5 rounded">$1</code>')
    .replace(/^\*\s+/gm, '• ')
    .replace(/\n/g, '<br>');
}

function appendAiMessage(role, text) {
  if (!aiMessagesContainer) return;
  const isUser = role === 'user';
  const div = document.createElement('div');
  div.className = `flex items-start gap-2 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : ''}`;
  
  const formattedContent = isUser ? text : formatAiText(text);

  div.innerHTML = `
    <div class="w-6 h-6 shrink-0 rounded-full flex items-center justify-center text-xs ${isUser ? 'bg-purple-500/20 border border-purple-500/50 text-purple-300' : 'bg-cyber-bg border border-cyber-neon/40'}">
      ${isUser ? '👤' : MASCOT_AVATAR_SVG}
    </div>
    <div class="p-2.5 rounded-2xl text-xs leading-relaxed ${isUser ? 'bg-cyber-purple/20 border border-purple-500/30 text-slate-100' : 'bg-white/[0.04] border border-white/5 text-slate-200'}">
      ${formattedContent}
    </div>
  `;
  aiMessagesContainer.appendChild(div);
  aiMessagesContainer.scrollTop = aiMessagesContainer.scrollHeight;
}

async function sendAiMessage(messageText) {
  if (!messageText.trim() || !aiMessagesContainer) return;

  appendAiMessage('user', messageText);
  if (aiUserInput) aiUserInput.value = '';

  const typingDiv = document.createElement('div');
  typingDiv.className = 'flex items-start gap-2 max-w-[85%] typing-indicator';
  typingDiv.innerHTML = `
    <div class="w-6 h-6 shrink-0 rounded-full bg-cyber-bg border border-cyber-neon/40 flex items-center justify-center">${MASCOT_AVATAR_SVG}</div>
    <div class="p-2.5 rounded-2xl bg-white/[0.04] border border-white/5 text-slate-400 text-xs flex items-center gap-1.5">
      <span class="w-1.5 h-1.5 rounded-full bg-cyber-neon animate-bounce" style="animation-delay: 0s"></span>
      <span class="w-1.5 h-1.5 rounded-full bg-cyber-neon animate-bounce" style="animation-delay: 0.2s"></span>
      <span class="w-1.5 h-1.5 rounded-full bg-cyber-neon animate-bounce" style="animation-delay: 0.4s"></span>
    </div>
  `;
  aiMessagesContainer.appendChild(typingDiv);
  aiMessagesContainer.scrollTop = aiMessagesContainer.scrollHeight;

  try {
    const res = await fetch(WORKER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: messageText, history: chatHistory })
    });

    const data = await res.json();
    typingDiv.remove();

    if (data.reply) {
      appendAiMessage('model', data.reply);
      chatHistory.push({ role: 'user', text: messageText });
      chatHistory.push({ role: 'model', text: data.reply });
    } else {
      appendAiMessage('model', 'Lo siento, hubo un problema al obtener la respuesta.');
    }
  } catch (err) {
    typingDiv.remove();
    appendAiMessage('model', 'No pude comunicarme con el asistente. Verifica la conexión o el Worker.');
  }
}

if (aiSendBtn && aiUserInput) {
  aiSendBtn.addEventListener('click', () => {
    sendAiMessage(aiUserInput.value);
  });

  aiUserInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      sendAiMessage(aiUserInput.value);
    }
  });
}

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('ai-suggest-btn')) {
    sendAiMessage(e.target.textContent);
    e.target.remove();
  }
});

// =========================================================================
// 6. MASCOTA INTERACTIVA (INICIA EN EL CENTRO Y SALTA A LA ESQUINA)
// =========================================================================
function initConsoleMascot() {
  const mascot = document.getElementById('console-mascot');
  if (!mascot) return;

  const pupils = mascot.querySelectorAll('.mascot-pupil');
  const maxMove = 3.2;

  document.addEventListener('mousemove', (e) => {
    const rect = mascot.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    const angle = Math.atan2(deltaY, deltaX);
    const distance = Math.min(maxMove, Math.hypot(deltaX, deltaY) / 45);

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    pupils.forEach(pupil => {
      pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  });

  mascot.addEventListener('click', () => {
    if (!mascot.classList.contains('is-corner')) {
      mascot.classList.add('is-corner');
      runCommand('ayuda');
    } else {
      mascot.classList.remove('is-corner');
    }
  });
}

// =========================================================================
// 7. INICIALIZACIÓN
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  renderProjects('all');
  initSpotlight();
  initConsoleMascot();
  
  appendTerminalLine(`<p class="text-slate-300">Workspace inicializado • <span class="text-cyber-neon">7 proyectos</span> y experiencia en <span class="text-white">Grupo Mecsa</span> cargados.</p>`);
  appendTerminalLine(`<p class="text-slate-500">Escribe <span class="text-cyber-neon">ayuda</span> o <span class="text-cyber-neon">pasantia</span> para explorar los comandos disponibles.</p>`);
});