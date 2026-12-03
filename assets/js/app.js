// =========================================================================
// 1. RENDERIZADO DE TARJETAS Y FILTROS (Consume projectsData de projects-data.js)
// =========================================================================
const projectsGrid = document.getElementById('projects-grid');
const filterButtons = document.querySelectorAll('.filter-btn');

function renderProjects(filter = 'all') {
  if (!projectsGrid || typeof projectsData === 'undefined') return;

  const filtered = filter === 'all'
    ? projectsData
    : projectsData.filter(p => p.categories.includes(filter));

  projectsGrid.innerHTML = filtered.map(project => {
    const isFeaturedClass = (project.featured && filter === 'all') ? 'md:col-span-2' : '';
    const imageHeightClass = (project.featured && filter === 'all') ? 'h-56 sm:h-64' : 'h-48';

    const actionLink = project.liveUrl
      ? `<a href="${project.liveUrl}" target="_blank" class="inline-flex items-center gap-1.5 text-xs font-mono text-cyber-neon hover:underline font-bold">
           Sitio en vivo <span>↗</span>
         </a>`
      : `<a href="${project.repoUrl}" target="_blank" class="inline-flex items-center gap-1.5 text-xs font-mono text-purple-400 hover:underline font-bold">
           GitHub <span>↗</span>
         </a>`;

    return `
      <article class="spotlight-card bg-cyber-card border border-white/10 hover:border-cyber-neon/50 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between group ${isFeaturedClass}">
        <div>
          <a href="proyecto.html?id=${project.id}" class="block ${imageHeightClass} bg-black/70 overflow-hidden border-b border-white/10 relative">
            <img src="${project.cover}" alt="${project.title}" class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500">
            ${project.featured ? '<span class="absolute top-3 left-3 bg-black/85 backdrop-blur-md border border-cyber-neon/50 text-cyber-neon font-mono text-[10px] px-2.5 py-1 rounded-full">★ Proyecto Estelar</span>' : ''}
            <span class="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md border border-white/15 text-slate-200 font-mono text-[10px] px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
              Ver ${project.gallery.length} fotos y detalles →
            </span>
          </a>
          
          <div class="p-6 space-y-3">
            <div>
              <a href="proyecto.html?id=${project.id}" class="inline-block">
                <h3 class="text-lg sm:text-xl font-bold text-white group-hover:text-cyber-neon transition-colors">${project.title}</h3>
              </a>
              <p class="font-mono text-[11px] text-slate-400 mt-0.5">${project.subtitle}</p>
            </div>
            
            <p class="text-slate-300 text-xs sm:text-sm leading-relaxed">
              ${project.summary}
            </p>
            
            <div class="flex flex-wrap gap-1.5 pt-1 font-mono text-[11px]">
              ${project.tags.map(tag => `<span class="bg-white/[0.04] text-slate-300 border border-white/10 px-2 py-0.5 rounded-md">${tag}</span>`).join('')}
            </div>
          </div>
        </div>

        <div class="px-6 py-4 bg-white/[0.02] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-4">
            ${actionLink}
            <a href="proyecto.html?id=${project.id}" class="inline-flex items-center gap-1 text-xs font-mono text-slate-300 hover:text-white transition-colors">
              Galería (${project.gallery.length})
            </a>
          </div>
          <button data-drawer-id="${project.id}" class="open-drawer-btn font-mono text-xs bg-white/5 hover:bg-cyber-neon/15 text-slate-200 hover:text-cyber-neon border border-white/10 hover:border-cyber-neon/40 px-3 py-1.5 rounded-lg transition-all">
            Ver arquitectura →
          </button>
        </div>
      </article>
    `;
  }).join('');

  // Vincular botones del Drawer dinámicamente
  document.querySelectorAll('.open-drawer-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      openProjectDrawer(btn.getAttribute('data-drawer-id'));
    });
  });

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
  if (typeof projectsData === 'undefined') return;
  const project = projectsData.find(p => p.id === projectId);
  if (!project) return;

  const secondaryLink = project.liveUrl
    ? `<a href="${project.liveUrl}" target="_blank" class="text-center bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 font-bold py-2.5 px-4 rounded-xl text-xs font-mono transition-colors">Demo en Vivo ↗</a>`
    : `<a href="${project.repoUrl}" target="_blank" class="text-center bg-white/5 hover:bg-white/10 text-purple-300 border border-purple-500/30 font-bold py-2.5 px-4 rounded-xl text-xs font-mono transition-colors">GitHub ↗</a>`;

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
  'ayuda', 'sobre-mi', 'proyectos', 'arquitectura',
  'habilidades', 'certificaciones', 'limpiar',
  'ver dunder-mifflin', 'ver vita-sanctorum', 'ver reciclaje-cartago',
  'ver contratista', 'ver english-quest', 'ver invictus-dashboard'
];

const staticCommands = {
  'ayuda': `
    <div class="text-slate-300 space-y-1">
      <p class="text-emerald-400 font-bold">Comandos disponibles:</p>
      <p>• <span class="text-cyber-neon">sobre-mi</span>            - Resumen profesional y enfoque técnico</p>
      <p>• <span class="text-cyber-neon">proyectos</span>           - Lista de los 6 proyectos desarrollados</p>
      <p>• <span class="text-cyber-neon">ver &lt;proyecto&gt;</span>      - Abre el resumen técnico (ej: <span class="text-purple-400">ver dunder-mifflin</span>)</p>
      <p>• <span class="text-cyber-neon">arquitectura</span>        - Patrones en PHP, Oracle PL/SQL y MySQL</p>
      <p>• <span class="text-cyber-neon">habilidades</span>         - Stack tecnológico completo</p>
      <p>• <span class="text-cyber-neon">certificaciones</span>     - Credenciales Cisco, Scrum e idioma</p>
      <p>• <span class="text-rose-400">limpiar</span>             - Limpia la terminal</p>
    </div>
  `,
  'sobre-mi': `
    <div class="text-slate-300 space-y-1">
      <p class="text-emerald-400 font-bold">[PERFIL PROFESIONAL]</p>
      <p>Soy Eduardo Ramírez, estudiante de Ingeniería en Sistemas de la Computación (Universidad Fidélitas).</p>
      <p>Me especializo en arquitectura MVC con PHP 8 (PDO / OCI8), bases de datos relacionales (MySQL / Oracle PL/SQL / PostgreSQL), JavaScript y CSS moderno.</p>
    </div>
  `,
  'proyectos': `
    <div class="text-slate-300 space-y-1.5">
      <p class="text-emerald-400 font-bold">[6 PROYECTOS EN PORTAFOLIO]</p>
      <p>1. <span class="text-white font-bold">Dunder Mifflin IT</span> — PHP 8 (OCI8), Oracle PL/SQL, MVC 4 Capas, Gemini AI</p>
      <p>2. <span class="text-white font-bold">Vita Sanctorum</span> — PHP 8, MySQL (PDO), JS, CSS3, Gemini AI API</p>
      <p>3. <span class="text-white font-bold">Gestión de Reciclaje - Cartago</span> — PHP (PDO), MySQL, Leaflet.js, CSRF</p>
      <p>4. <span class="text-white font-bold">Sitio Web Contratista</span> — PHP, MySQL (PDO), Transacciones SQL</p>
      <p>5. <span class="text-white font-bold">English Quest</span> — PHP (PDO), MySQL, Sistema Gamificado</p>
      <p>6. <span class="text-white font-bold">Dashboard Deportivo Invictus</span> — API REST, MySQL, JavaScript</p>
      <p class="text-slate-400 pt-1">Tip: escribe <span class="text-cyber-neon">ver dunder-mifflin</span> para abrir su resumen técnico.</p>
    </div>
  `,
  'arquitectura': `
    <div class="text-slate-300 space-y-1">
      <p class="text-emerald-400 font-bold">[ARQUITECTURA &amp; BASES DE DATOS]</p>
      <p>• Encapsulamiento en paquetes Oracle PL/SQL (SYS_REFCURSOR, variables bind) y PDO en MySQL.</p>
      <p>• Seguridad mediante RBAC, control de sesiones, tokens CSRF y hashing BCRYPT.</p>
      <p>• Protección de API Keys delegando llamadas a Gemini AI desde endpoints en PHP.</p>
    </div>
  `,
  'habilidades': `
    <div class="text-slate-300 space-y-1">
      <p class="text-emerald-400 font-bold">[STACK TECNOLÓGICO]</p>
      <p>• <span class="text-white">Backend &amp; Datos:</span> PHP 8 (PDO / OCI8), Oracle PL/SQL, MySQL, PostgreSQL, Java</p>
      <p>• <span class="text-white">Frontend &amp; Estilos:</span> JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap</p>
      <p>• <span class="text-white">Herramientas:</span> Git, GitHub, Docker, APIs REST, Gemini AI, Scrum</p>
    </div>
  `,
  'certificaciones': `
    <div class="text-slate-300 space-y-1">
      <p class="text-emerald-400 font-bold">[CERTIFICACIONES &amp; IDIOMAS]</p>
      <p>• CCNA: Switching, Routing &amp; Wireless Essentials (Cisco)</p>
      <p>• Introduction to Networks &amp; Introduction to IoT (Cisco)</p>
      <p>• Scrum Fundamentals Certified (SCRUMstudy)</p>
      <p>• Idiomas: Español (Nativo) • Inglés (Intermedio B1)</p>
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
    const found = typeof projectsData !== 'undefined' ? projectsData.find(p => p.id === slug) : null;
    if (found) {
      appendTerminalLine(`<p class="text-emerald-400">Abriendo resumen técnico de <span class="font-bold">${found.title}</span>...</p>`);
      openProjectDrawer(found.id);
    } else {
      appendTerminalLine(`<p class="text-rose-400">Proyecto '${slug}' no encontrado. Opciones: dunder-mifflin, vita-sanctorum, reciclaje-cartago, contratista, english-quest, invictus-dashboard.</p>`);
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

document.addEventListener('DOMContentLoaded', () => {
  renderProjects('all');
  initSpotlight();
  
  appendTerminalLine(`<p class="text-slate-400">Sistema listo. <span class="text-cyber-neon">6 proyectos</span> indexados (incluyendo <span class="text-white">Dunder Mifflin IT</span> y <span class="text-white">Vita Sanctorum</span>).</p>`);
  appendTerminalLine(`<p class="text-slate-500">Haz clic en cualquier proyecto para abrir su galería o escribe <span class="text-cyber-neon">ayuda</span>.</p>`);
});