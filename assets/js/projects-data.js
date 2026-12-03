// =========================================================================
// BASE DE DATOS CENTRALIZADA DE PROYECTOS (6 PROYECTOS)
// =========================================================================
const projectsData = [
  {
    id: 'dunder-mifflin',
    title: 'Dunder Mifflin — Scranton Branch IT',
    subtitle: 'Sistema Corporativo de Gestión de TI & Mesa de Ayuda (MVC 4 Capas)',
    featured: true,
    categories: ['php', 'db', 'ai'],
    cover: 'assets/img/dunder-mifflin/dunder-portada.png',
    gallery: [
      { src: 'assets/img/dunder-mifflin/dunder-portada.png', caption: 'Acceso al sistema con autenticación y control de roles (RBAC)' },
      { src: 'assets/img/dunder-mifflin/dunder-1.png', caption: 'Dashboard Ejecutivo con indicadores operativos en tiempo real' },
      { src: 'assets/img/dunder-mifflin/dunder-2.png', caption: 'Hub de Catálogos Maestros y exportación de reportes gerenciales en PDF' },
      { src: 'assets/img/dunder-mifflin/dunder-3.png', caption: 'Agente IA de Catálogos integrado con Gemini API' },
      { src: 'assets/img/dunder-mifflin/dunder-4.png', caption: 'Agente IA de Equipos para gestión de hardware en lenguaje natural' },
      { src: 'assets/img/dunder-mifflin/dunder-5.png', caption: 'Agente IA de Taller y diagnósticos técnicos automatizados' }
    ],
    liveUrl: null,
    repoUrl: 'https://github.com/Eduardora21',
    summary: 'Sistema web corporativo para la gestión y mantenimiento de equipos de TI en sucursal, desarrollado bajo arquitectura MVC en 4 capas con PHP 8+ (OCI8), Oracle Database (PL/SQL), Docker y agentes modulares con Gemini API.',
    tags: ['PHP 8 (OCI8)', 'Oracle PL/SQL', 'MVC 4 Capas', 'Gemini AI', 'Docker', 'RBAC'],
    // Resumen ágil para el Drawer lateral
    drawerSummary: {
      architecture: [
        'Arquitectura MVC en 4 capas con Front Controller único (public/index.php)',
        'Encapsulamiento total en 9 paquetes Oracle PL/SQL (SYS_REFCURSOR y variables bind)',
        'Middleware RBAC para perfiles Administrador, Técnico IT y Recursos Humanos',
        '3 Oficinas IA (Gemini API) que traducen lenguaje natural a JSON validado'
      ],
      highlight: 'Cero SQL directo desde PHP: toda persistencia pasa por paquetes PL/SQL con bajas lógicas y cierres atómicos en cadena.'
    },
    // Información extendida estructurada para proyecto.html
    fullDetails: {
      problemAndSolution: 'Diseñado para centralizar el ciclo de vida del inventario tecnológico, órdenes de mantenimiento y reparaciones en taller de una sucursal corporativa. Resuelve la integridad de datos delegando el 100% de la lógica transaccional a Oracle Database mediante paquetes PL/SQL encapsulados.',
      architectureLayers: [
        'Capa de Presentación: Interfaces responsivas con HTML5, CSS3, JavaScript y manual operativo interactivo con buscador en tiempo real.',
        'Enrutamiento y Seguridad: Front Controller con control de sesiones, hashing BCRYPT y middleware de permisos por rol.',
        'Lógica de Aplicación: Servicios PHP 8+ con extensión OCI8, generación dual de respaldos (.json + .html) y validación estricta de respuestas de Gemini API.',
        'Persistencia Oracle PL/SQL: 9 paquetes almacenados (PKG_CATALOGOS, PKG_EQUIPOS, PKG_TALLER, etc.), vistas analíticas (V_RESUMEN_*) y funciones almacenadas (FN_*).'
      ],
      modules: [
        'Dashboard Ejecutivo configurable dinámicamente mediante persistencia JSON.',
        'Catálogos Maestros 2x2 (Empleados, Departamentos, Roles) y reportes PDF.',
        'Inventario de hardware con validación de número de serie único y baja lógica.',
        'Órdenes de mantenimiento por prioridad, asignaciones y Taller con cálculo de costos.',
        'Oficinas IA modulares (Catálogos, Equipos y Taller) conectadas a Gemini API.',
        'Bandeja de notificaciones por destinatario y módulo de respaldos duales.'
      ]
    }
  },
  {
    id: 'vita-sanctorum',
    title: 'Vita Sanctorum',
    subtitle: 'Plataforma Web del Santoral Católico + Gemini AI',
    featured: true,
    categories: ['php', 'db', 'ai'],
    cover: 'assets/img/vitan-sanctorum/vitan-portada.png',
    gallery: [
      { src: 'assets/img/vitan-sanctorum/vitan-portada.png', caption: 'Página principal con santoral del día y buscador histórico' },
      { src: 'assets/img/vitan-sanctorum/vitan-1.png', caption: 'Calendario litúrgico y estadísticas de festividades' },
      { src: 'assets/img/vitan-sanctorum/vitan-2.png', caption: 'Explorador de patronazgos y categorización de santos' },
      { src: 'assets/img/vitan-sanctorum/vitan-3.png', caption: 'Ficha biográfica detallada con virtudes y contexto histórico' },
      { src: 'assets/img/vitan-sanctorum/vitan-4.png', caption: 'Módulo de generación de reflexiones espirituales con Gemini AI' }
    ],
    liveUrl: 'https://vita-sanctorum.kesug.com/',
    repoUrl: null,
    summary: 'Plataforma web para consultar biografías, festividades y patronazgos de santos, con panel administrativo CRUD, base de datos relacional e integración de Gemini AI para generar reflexiones sobre virtudes.',
    tags: ['PHP 8', 'MySQL (PDO)', 'JavaScript', 'CSS3', 'Gemini API'],
    drawerSummary: {
      architecture: [
        'Frontend (HTML/CSS/JS) solicita reflexión espiritual vía Fetch API',
        'Endpoint PHP actúa como proxy seguro ocultando la API Key',
        'Conexión a Google Gemini AI para generar contenido contextual',
        'Persistencia en MySQL mediante consultas preparadas PDO'
      ],
      highlight: 'Protección de credenciales en el servidor y panel administrativo completo con control de sesiones e imágenes.'
    },
    fullDetails: {
      problemAndSolution: 'Digitaliza la consulta de registros biográficos, patronazgos y fechas litúrgicas en una interfaz moderna y rápida, enriqueciendo la lectura mediante reflexiones generadas dinámicamente por inteligencia artificial.',
      architectureLayers: [
        'Frontend: Diseño oscuro editorial con tarjetas interactivas y consumo asíncrono mediante Fetch API.',
        'Endpoint Proxy PHP: Intermediario seguro que sanitiza parámetros y comunica el servidor con Google Gemini API.',
        'Panel Administrativo: Autenticación protegida y CRUD completo para gestión de santos, categorías e imágenes.',
        'Base de Datos MySQL: Consultas preparadas con PDO para prevenir inyección SQL.'
      ],
      modules: [
        'Buscador y filtrado dinámico por festividades, épocas y patronazgos.',
        'Generador de reflexiones sobre virtudes y enseñanzas impulsado por Gemini AI.',
        'Gestor administrativo de biografías y carga de retratos.'
      ]
    }
  },
  {
    id: 'reciclaje-cartago',
    title: 'Gestión de Reciclaje - Cartago',
    subtitle: 'Plataforma Municipal, Mapa Interactivo Leaflet & Blog Educativo',
    featured: false,
    categories: ['php', 'db'],
    cover: 'assets/img/reciclaje-cartago/reciclaje_cartago-portada.png',
    gallery: [
      { src: 'assets/img/reciclaje-cartago/reciclaje_cartago-portada.png', caption: 'Portal ciudadano de gestión de reciclaje en Cartago' },
      { src: 'assets/img/reciclaje-cartago/reciclaje_cartago-1.png', caption: 'Mapa interactivo con Leaflet para ubicación de puntos de acopio' },
      { src: 'assets/img/reciclaje-cartago/reciclaje_cartago-2.png', caption: 'Detalle de centro de acopio, horarios y materiales aceptados' },
      { src: 'assets/img/reciclaje-cartago/reciclaje_cartago-3.png', caption: 'Blog educativo con filtrado en cliente y ranking de Top lecturas' },
      { src: 'assets/img/reciclaje-cartago/reciclaje_cartago-4.png', caption: 'Formulario ciudadano de recolección a domicilio y reportes con folio' }
    ],
    liveUrl: 'https://reciclajecartago.great-site.net/',
    repoUrl: null,
    summary: 'Plataforma web municipal para el cantón de Cartago con mapa interactivo de puntos de acopio (Leaflet), blog educativo con filtros dinámicos, solicitudes de recolección a domicilio y panel administrativo protegido con CSRF.',
    tags: ['PHP (PDO)', 'MySQL', 'Leaflet.js', 'Bootstrap', 'CSRF Security'],
    drawerSummary: {
      architecture: [
        'Backend PHP/PDO con tokens CSRF, sesiones seguras y registro de errores (error_log)',
        'Mapa interactivo con Leaflet renderizando coordenadas lat/lng desde MySQL',
        'JS modular externo con caché controlada por filemtime() (sin scripts inline)',
        'Panel admin protegido para CRUD de centros, materiales, blog y reportes'
      ],
      highlight: 'Arquitectura modular limpia sin JavaScript inline, validación MIME de imágenes (getimagesize) y generación automática de folios.'
    },
    fullDetails: {
      problemAndSolution: 'Conecta a los ciudadanos del cantón de Cartago con los puntos de acopio y campañas de reciclaje mediante geolocalización, educación ambiental y un canal formal de solicitudes de recolección con trazabilidad por folio.',
      architectureLayers: [
        'Seguridad y Configuración: Conexión PDO encapsulada (config/database.php), control de sesiones, tokens CSRF y middleware adminEnSesion().',
        'Frontend Modular: Vistas Bootstrap apoyadas por archivos JS independientes (/public/js/) con control de caché automático vía filemtime().',
        'Geolocalización: Integración de Leaflet.js alimentada por coordenadas (lat, lng) y relaciones punto_material.',
        'Gestión de Contenidos y Reportes: Subida segura de imágenes validando tamaño y tipo MIME real con getimagesize().'
      ],
      modules: [
        'Mapa interactivo de puntos de acopio y filtrado por tipo de material valorizable.',
        'Blog ambiental con Top lecturas, búsqueda en tiempo real y filtrado por categorías.',
        'Formulario ciudadano dual (recolección a domicilio o reporte/sugerencia) con validación de teléfono de 8 dígitos y generación de folio.',
        'Bandeja administrativa para gestión de estados (pendiente, en_proceso, resuelto, cerrado).'
      ]
    }
  },
  {
    id: 'contratista',
    title: 'Sitio Web para Contratista',
    subtitle: 'Portafolio de Obras Civiles & Gestor Administrativo',
    featured: false,
    categories: ['php', 'db'],
    cover: 'assets/img/contratista/contratista-portada.png',
    gallery: [
      { src: 'assets/img/contratista/contratista-portada.png', caption: 'Página principal con propuesta de valor y acceso a proyectos' },
      { src: 'assets/img/contratista/contratista-1.png', caption: 'Catálogo dinámico de proyectos de construcción ejecutados' },
      { src: 'assets/img/contratista/contratista-2.png', caption: 'Vista detallada de obra civil con galería y especificaciones' },
      { src: 'assets/img/contratista/contratista-3.png', caption: 'Asistente interactivo de consultas y cotización rápida' },
      { src: 'assets/img/contratista/contratista-4.png', caption: 'Sección de servicios especializados y contacto directo' }
    ],
    liveUrl: 'https://ramirez-contratista.great-site.net/',
    repoUrl: null,
    summary: 'Aplicación web corporativa para servicios de construcción y obra civil, con autenticación administrativa y gestión de proyectos con carga de imágenes mediante transacciones SQL en MySQL.',
    tags: ['PHP', 'MySQL (PDO)', 'Transacciones SQL', 'CSS3'],
    drawerSummary: {
      architecture: [
        'Galería pública dinámica alimentada desde base de datos MySQL',
        'Módulo de autenticación con hashing seguro de contraseñas',
        'Transacciones PDO (beginTransaction / commit / rollBack)',
        'Sincronización atómica entre subida de archivos y registros SQL'
      ],
      highlight: 'Uso de transacciones SQL para garantizar integridad y evitar registros huérfanos si falla la carga de imágenes.'
    },
    fullDetails: {
      problemAndSolution: 'Brinda presencia digital profesional para un maestro de obras y contratista civil, permitiendo actualizar el catálogo de proyectos realizados sin tocar código gracias a un panel administrativo seguro.',
      architectureLayers: [
        'Interfaz Pública: Diseño corporativo responsivo con catálogo dinámico de obras y widget de atención.',
        'Seguridad Administrativa: Acceso restringido con contraseñas encriptadas y validación de sesiones.',
        'Persistencia Transaccional: Operaciones PDO envueltas en transacciones atómicas para sincronizar archivos físicos y base de datos.'
      ],
      modules: [
        'Portafolio visual de proyectos filtrable y detalle por obra.',
        'Panel CRUD administrativo para creación, edición y eliminación de proyectos.',
        'Widget interactivo de consultas frecuentes y contacto directo.'
      ]
    }
  },
  {
    id: 'english-quest',
    title: 'English Quest',
    subtitle: 'Plataforma Educativa Gamificada para Niños',
    featured: false,
    categories: ['php', 'db', 'ai'],
    cover: 'assets/img/english-quest/english_quest-portada.jpg',
    gallery: [
      { src: 'assets/img/english-quest/english_quest-portada.jpg', caption: 'Panel principal de aventura con niveles, XP y sistema de vidas' },
      { src: 'assets/img/english-quest/english-1.jpg', caption: 'Módulo interactivo de ejercicios y desafíos de vocabulario' },
      { src: 'assets/img/english-quest/english-2.jpg', caption: 'Gestión administrativa de lecciones y contenido educativo' },
      { src: 'assets/img/english-quest/english-3.jpg', caption: 'Pantalla de inicio de sesión temática (Hero Login)' },
      { src: 'assets/img/english-quest/english-4.jpg', caption: 'Registro de nuevos estudiantes con creación de perfil de héroe' }
    ],
    liveUrl: null,
    repoUrl: 'https://github.com/Eduardora21/english-quest',
    summary: 'Plataforma web gamificada para el aprendizaje de inglés infantil con control de roles, sistema de experiencia (XP), niveles, vidas y progreso dinámico persistido en MySQL.',
    tags: ['PHP (PDO)', 'MySQL', 'JavaScript', 'CSS3', 'Gamificación'],
    drawerSummary: {
      architecture: [
        'Control de acceso basado en roles (Estudiante / Administrador)',
        'Motor de gamificación: cálculo de experiencia (XP), niveles y vidas',
        'Persistencia en tiempo real del avance por lección en MySQL',
        'Interfaz temática infantil enfocada en retención y aprendizaje'
      ],
      highlight: 'Lógica de progresión por niveles, penalización/recuperación de vidas y arquitectura backend limpia en PHP con PDO.'
    },
    fullDetails: {
      problemAndSolution: 'Transforma el aprendizaje de vocabulario y gramática básica en inglés para niños en una experiencia tipo videojuego RPG, aumentando la motivación mediante recompensas inmediatas.',
      architectureLayers: [
        'Autenticación y Roles: Separación clara de permisos entre estudiantes (jugadores) y administradores de contenido.',
        'Motor de Gamificación: Cálculo dinámico de puntos de experiencia (XP), subida de nivel y control de vidas.',
        'Persistencia MySQL: Almacenamiento del historial de lecciones completadas y estadísticas del estudiante mediante PDO.'
      ],
      modules: [
        'Sistema de registro e inicio de sesión temático.',
        'Tablero de progreso con barra de XP, nivel actual y contador de vidas.',
        'Módulo administrativo para gestión de retos y preguntas.'
      ]
    }
  },
  {
    id: 'invictus-dashboard',
    title: 'Dashboard Deportivo - Invictus',
    subtitle: 'Sistema Web de Gestión de Club Deportivo',
    featured: false,
    categories: ['node', 'db'],
    cover: 'assets/img/invictus/invictus-portada.jpg',
    gallery: [
      { src: 'assets/img/invictus/invictus-portada.jpg', caption: 'Vista general de gestión de partidos, alineación y pizarra táctica' },
      { src: 'assets/img/invictus/invictus-1.jpg', caption: 'Módulo de gestión de plantilla de jugadores y estados' },
      { src: 'assets/img/invictus/invictus-2.jpg', caption: 'Pizarra táctica interactiva para planificación de encuentros' },
      { src: 'assets/img/invictus/invictus-3.jpg', caption: 'Configuración de formaciones y asignación de posiciones en cancha' },
      { src: 'assets/img/invictus/invictus-4.jpg', caption: 'Control administrativo de pagos y mensualidades del club' }
    ],
    liveUrl: null,
    repoUrl: 'https://github.com/Eduardora21/invictus-dashboard',
    summary: 'Sistema web Full-Stack para la administración integral de un club de fútbol: plantilla de jugadores, inventario deportivo, control de pagos y pizarra táctica interactiva.',
    tags: ['MySQL', 'JavaScript', 'CSS3 / Bootstrap', 'Node.js / Express'],
    drawerSummary: {
      architecture: [
        'Interfaz web responsiva con pizarra táctica interactiva en JS',
        'Base de datos relacional en MySQL para jugadores, cuotas e inventario',
        'Comunicación asíncrona cliente-servidor mediante API REST',
        'Gestión centralizada de registros administrativos del club'
      ],
      highlight: 'Modelado relacional para control financiero de mensualidades e inventario junto a una pizarra táctica visual.'
    },
    fullDetails: {
      problemAndSolution: 'Centraliza la operación administrativa y deportiva de un club de fútbol amateur, reemplazando hojas de cálculo dispersas por un sistema unificado de pagos, inventario y planificación táctica.',
      architectureLayers: [
        'Frontend Interactivo: Interfaz responsiva con pizarra táctica dinámica en JavaScript para ubicar jugadores.',
        'API REST: Endpoints estructurados en Node.js / Express para operaciones CRUD.',
        'Base de Datos MySQL: Esquema relacional para socios/jugadores, historial de pagos e inventario.'
      ],
      modules: [
        'Registro y administración de plantilla de jugadores.',
        'Pizarra táctica interactiva con selección de formaciones.',
        'Control de pagos de mensualidades e inventario de equipamiento.'
      ]
    }
  }
];