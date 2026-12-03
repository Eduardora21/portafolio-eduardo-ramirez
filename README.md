# 💻 Eduardo Ramírez — Portafolio Web & Engineering Workspace

Portafolio web interactivo diseñado bajo una estética de consola de desarrollo (*Cyber-Terminal & Bento Grid*), enfocado en mostrar proyectos de arquitectura web, bases de datos relacionales e integración de inteligencia artificial.

🔗 **Demo en vivo:** [https://eduardora21.github.io/portfolio-futurista/]

---

## ✨ Características Principales

- **Consola Interactiva Real:** Terminal funcional en JavaScript puro con historial de navegación (`↑` / `↓`), autocompletado con `Tab`, botones de acceso rápido y comandos dinámicos (`ver <proyecto>`, `arquitectura`, `habilidades`, etc.).
- **Base de Datos Centralizada en Cliente:** Arquitectura desacoplada (`projects-data.js`) que alimenta dinámicamente tanto la vista principal como los paneles de resumen técnico (*Drawer*) y las páginas individuales de detalle.
- **Vista Dedicada por Proyecto (`proyecto.html?id=...`):** Enrutamiento mediante parámetros URL con galería de imágenes, visor ampliado (*Lightbox*) navegable por teclado y desglose de arquitectura por capas.
- **Bento Grid & Micro-interacciones:** Diseño asimétrico con efecto *spotlight* dinámico, filtros por stack tecnológico, copiado rápido de correo y tarjeta de presentación digital con QR hacia GitHub.

---

## 🛠️ Stack Tecnológico

- **Frontend & UI:** HTML5, CSS3, Tailwind CSS, JavaScript (ES6+ modular sin dependencias pesadas).
- **Tecnologías representadas en proyectos:** PHP 8 (`PDO` / `OCI8`), Oracle Database (`PL/SQL`), MySQL, PostgreSQL, Leaflet.js, Bootstrap y Google Gemini API.
- **Despliegue:** GitHub Pages (100% estático y desacoplado).

---

## 📂 Estructura del Proyecto

```text
portfolio-futurista/
├── index.html                  # Vista principal (Hero, Consola, Proyectos, Bento Grid y Tarjeta QR)
├── proyecto.html               # Plantilla dinámica de caso de estudio y galería Lightbox
├── README.md                   # Documentación del repositorio
└── assets/
    ├── css/
    │   └── style.css           # Estilos personalizados, cuadrícula técnica, spotlight y animaciones
    ├── js/
    │   ├── projects-data.js    # Fuente de datos estructurada de los 6 proyectos
    │   ├── app.js              # Lógica de consola, filtros, Drawer lateral y utilidades
    │   └── project-detail.js   # Renderizado dinámico de proyecto.html y visor Lightbox
    ├── docs/
    │   └── Eduardo_Ramirez_CV.pdf
    └── img/
        ├── favicon.png
        ├── dunder-mifflin/     # Capturas de Dunder Mifflin — Scranton Branch IT
        ├── vitan-sanctorum/    # Capturas de Vita Sanctorum
        ├── reciclaje-cartago/  # Capturas de Gestión de Reciclaje - Cartago
        ├── contratista/        # Capturas de Sitio Web para Contratista
        ├── english-quest/      # Capturas de English Quest
        └── invictus/           # Capturas de Dashboard Deportivo - Invictus