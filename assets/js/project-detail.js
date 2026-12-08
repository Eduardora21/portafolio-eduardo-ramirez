// =========================================================================
// LÓGICA DE DETALLE DE PROYECTO Y LIGHTBOX (proyecto.html)
// =========================================================================
const container = document.getElementById('project-detail-container');
const breadcrumb = document.getElementById('nav-breadcrumb');
let currentProject = null;
let currentImageIndex = 0;

function getAllProjects() {
  const main = typeof projectsData !== 'undefined' ? projectsData : [];
  const internship = typeof internshipProjectsData !== 'undefined' ? internshipProjectsData : [];
  // Evitar duplicados si el Módulo de Rentabilidad está referenciado en ambos
  const map = new Map();
  [...internship, ...main].forEach(item => {
    if (!map.has(item.id)) map.set(item.id, item);
  });
  return Array.from(map.values());
}

function getProjectIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id') || 'mecsa-rentabilidad';
}

function renderProjectDetail() {
  const allProjects = getAllProjects();
  if (!container || allProjects.length === 0) return;

  const projectId = getProjectIdFromUrl();
  const index = allProjects.findIndex(p => p.id === projectId);
  currentProject = index !== -1 ? allProjects[index] : allProjects[0];
  const currentIdx = index !== -1 ? index : 0;

  document.title = `${currentProject.title} | Eduardo Ramírez`;
  if (breadcrumb) breadcrumb.textContent = `/proyectos/${currentProject.id}`;

  const prevProject = allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  const actionButtons = `
    ${currentProject.badge ? `
      <span class="bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-mono text-xs px-4 py-2.5 rounded-xl font-bold inline-flex items-center">
        ${currentProject.badge}
      </span>
    ` : ''}
    ${currentProject.liveUrl ? `
      <a href="${currentProject.liveUrl}" target="_blank" class="bg-cyber-neon hover:bg-sky-300 text-black font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm font-mono transition-all shadow-[0_0_20px_rgba(0,240,255,0.25)] inline-flex items-center gap-2">
        Visitar Sitio en Vivo <span>↗</span>
      </a>
    ` : ''}
    ${currentProject.repoUrl ? `
      <a href="${currentProject.repoUrl}" target="_blank" class="bg-cyber-card hover:bg-cyber-elevated text-purple-300 border border-purple-500/40 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-mono transition-all inline-flex items-center gap-2">
        Ver Repositorio GitHub <span>↗</span>
      </a>
    ` : ''}
  `;

  const mainImage = currentProject.gallery[0];
  const extraImages = currentProject.gallery.slice(1);

  container.innerHTML = `
    <!-- CABECERA DEL PROYECTO -->
    <header class="space-y-5 border-b border-white/10 pb-8">
      <div class="flex flex-wrap items-center gap-2.5">
        ${currentProject.featured ? '<span class="bg-cyber-neon/15 border border-cyber-neon/40 text-cyber-neon font-mono text-xs px-3 py-1 rounded-full font-bold">★ Proyecto Destacado</span>' : ''}
        <span class="font-mono text-xs text-slate-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
          ${currentProject.gallery.length} evidencias visuales
        </span>
      </div>

      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div class="space-y-2 max-w-3xl">
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            ${currentProject.title}
          </h1>
          <p class="font-mono text-sm sm:text-base text-purple-400">
            ${currentProject.subtitle}
          </p>
        </div>

        <div class="flex flex-wrap gap-3 shrink-0">
          ${actionButtons}
        </div>
      </div>

      <div class="flex flex-wrap gap-2 pt-2 font-mono text-xs">
        ${currentProject.tags.map(tag => `<span class="tech-tag">${tag}</span>`).join('')}
      </div>
    </header>

    <!-- GALERÍA VISUAL: PORTADA + CAPTURAS ADICIONALES -->
    <section class="space-y-5">
      <div class="flex items-center justify-between">
        <h2 class="text-xl font-bold text-white flex items-center gap-2">
          <span class="text-cyber-neon font-mono">01.</span> Galería &amp; Evidencias
        </h2>
        <span class="font-mono text-xs text-slate-400">Haz clic en cualquier imagen para ampliar</span>
      </div>

      <!-- Imagen Principal (Portada) -->
      <div data-lightbox-index="0" class="lightbox-trigger group cursor-pointer bg-cyber-card border border-white/10 hover:border-cyber-neon/50 rounded-2xl overflow-hidden shadow-2xl transition-all">
        <div class="relative bg-black/80 max-h-[480px] overflow-hidden flex items-center justify-center">
          <img src="${mainImage.src}" alt="${mainImage.caption}" class="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500">
          <div class="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md border border-white/15 text-xs font-mono text-cyber-neon px-3 py-1.5 rounded-lg">
            🔍 Ampliar vista principal
          </div>
        </div>
        <div class="px-5 py-3.5 bg-white/[0.02] border-t border-white/10 flex items-center justify-between text-xs">
          <span class="text-slate-200 font-medium">${mainImage.caption}</span>
          <span class="font-mono text-slate-500">Evidencia 01</span>
        </div>
      </div>

      <!-- Grid de Capturas Adicionales -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${Math.min(extraImages.length, 4)} gap-4">
        ${extraImages.map((img, idx) => {
          const realIndex = idx + 1;
          return `
            <div data-lightbox-index="${realIndex}" class="lightbox-trigger group cursor-pointer bg-cyber-card border border-white/10 hover:border-cyber-neon/50 rounded-xl overflow-hidden flex flex-col justify-between transition-all">
              <div class="h-44 bg-black/70 overflow-hidden relative">
                <img src="${img.src}" alt="${img.caption}" class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300">
              </div>
              <div class="p-3 bg-white/[0.02] border-t border-white/10">
                <p class="text-[11px] text-slate-300 line-clamp-2 leading-snug">${img.caption}</p>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>

    <!-- INFORMACIÓN TÉCNICA ESTRUCTURADA -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
      
      <!-- Contexto y Arquitectura (7 cols) -->
      <div class="lg:col-span-7 space-y-6">
        <div class="bg-cyber-card border border-white/10 rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 class="text-lg font-bold text-white flex items-center gap-2">
            <span class="text-cyber-neon font-mono">02.</span> Contexto &amp; Solución Técnica
          </h2>
          <p class="text-sm text-slate-300 leading-relaxed">
            ${currentProject.fullDetails.problemAndSolution}
          </p>
        </div>

        <div class="bg-cyber-card border border-white/10 rounded-2xl p-6 sm:p-7 space-y-4">
          <h2 class="text-lg font-bold text-white flex items-center gap-2">
            <span class="text-purple-400 font-mono">03.</span> Arquitectura &amp; Implementación
          </h2>
          <div class="space-y-3">
            ${currentProject.fullDetails.architectureLayers.map((layer, i) => `
              <div class="p-3.5 rounded-xl bg-black/50 border border-white/10 flex items-start gap-3 text-xs sm:text-sm">
                <span class="font-mono font-bold text-cyber-neon mt-0.5">0${i + 1}</span>
                <span class="text-slate-200 leading-relaxed">${layer}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Módulos Funcionales (5 cols) -->
      <div class="lg:col-span-5">
        <div class="bg-cyber-card border border-white/10 rounded-2xl p-6 sm:p-7 space-y-4 sticky top-24">
          <h2 class="text-lg font-bold text-white flex items-center gap-2">
            <span class="text-emerald-400 font-mono">04.</span> Entregables &amp; Módulos
          </h2>
          <ul class="space-y-3 text-xs sm:text-sm text-slate-300">
            ${currentProject.fullDetails.modules.map(mod => `
              <li class="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <span class="text-emerald-400 font-bold mt-0.5">✓</span>
                <span class="leading-relaxed">${mod}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      </div>

    </section>

    <!-- NAVEGACIÓN ENTRE PROYECTOS -->
    <nav class="pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
      <a href="proyecto.html?id=${prevProject.id}" class="bg-cyber-card hover:bg-cyber-elevated border border-white/10 hover:border-cyber-neon/40 p-4 rounded-xl transition-all flex flex-col gap-1">
        <span class="text-slate-500">← Anterior</span>
        <span class="text-white font-bold text-sm">${prevProject.title}</span>
      </a>

      <a href="proyecto.html?id=${nextProject.id}" class="bg-cyber-card hover:bg-cyber-elevated border border-white/10 hover:border-cyber-neon/40 p-4 rounded-xl transition-all flex flex-col sm:items-end gap-1">
        <span class="text-slate-500">Siguiente →</span>
        <span class="text-white font-bold text-sm">${nextProject.title}</span>
      </a>
    </nav>
  `;

  document.querySelectorAll('.lightbox-trigger').forEach(el => {
    el.addEventListener('click', () => {
      const imgIdx = parseInt(el.getAttribute('data-lightbox-index'), 10);
      openLightbox(imgIdx);
    });
  });
}

// =========================================================================
// CONTROL DEL LIGHTBOX
// =========================================================================
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCounter = document.getElementById('lightbox-counter');
const btnCloseLightbox = document.getElementById('btn-close-lightbox');
const btnPrevLightbox = document.getElementById('btn-prev-lightbox');
const btnNextLightbox = document.getElementById('btn-next-lightbox');

function openLightbox(index) {
  if (!currentProject || !lightboxModal) return;
  currentImageIndex = index;
  updateLightboxView();
  lightboxModal.classList.remove('hidden');
  lightboxModal.classList.add('flex');
}

function closeLightbox() {
  if (!lightboxModal) return;
  lightboxModal.classList.add('hidden');
  lightboxModal.classList.remove('flex');
}

function changeLightboxImage(step) {
  if (!currentProject) return;
  const total = currentProject.gallery.length;
  currentImageIndex = (currentImageIndex + step + total) % total;
  updateLightboxView();
}

function updateLightboxView() {
  const item = currentProject.gallery[currentImageIndex];
  lightboxImg.src = item.src;
  lightboxCaption.textContent = item.caption;
  lightboxCounter.textContent = `${currentImageIndex + 1} / ${currentProject.gallery.length}`;
}

if (btnCloseLightbox) btnCloseLightbox.addEventListener('click', closeLightbox);
if (btnPrevLightbox) btnPrevLightbox.addEventListener('click', () => changeLightboxImage(-1));
if (btnNextLightbox) btnNextLightbox.addEventListener('click', () => changeLightboxImage(1));

if (lightboxModal) {
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });
}

document.addEventListener('keydown', (e) => {
  if (!lightboxModal || lightboxModal.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') changeLightboxImage(1);
  if (e.key === 'ArrowLeft') changeLightboxImage(-1);
});

document.addEventListener('DOMContentLoaded', renderProjectDetail);