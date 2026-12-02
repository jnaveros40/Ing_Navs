# Roadmap de Evolución: IngNavs (De Portafolio Personal a Marca / Estudio de Software)

> **Objetivo:** Transformar la aplicación actual (portafolio personal de *Juan Naveros*) en la plataforma oficial de la marca **IngNavs**, actualizando identidad, textos (ES/EN), secciones corporativas y un catálogo de proyectos clasificado por categorías.
>
> **Cómo usar este documento:** Edita libremente las casillas (`[x]` incluir / `[ ]` excluir), cambia categorías o tacha los proyectos que **no** se puedan publicar por confidencialidad o estado. Cuando termines de ajustarlo, lo ejecutamos paso a paso sobre el código.

---

## 1. Migración de Identidad: Juan Naveros → IngNavs

Auditoría completa de los archivos donde actualmente aparece el nombre personal o el tono en primera persona ("soy", "mi", "domino"):

### 1.1 Metadatos, SEO y PWA
- [X] [`public/index.html`](public/index.html)
  - `<title>`: Cambiar `"Juan Naveros - Portafolio Professional | Ingeniero de Software"` → `"IngNavs | Desarrollo de Software & Soluciones Digitales"`
  - `<meta name="description">`, `og:title`, `og:description`, `twitter:title`, `twitter:description`: Migrar de *"Portafolio profesional de Juan Naveros"* a descripción de marca **IngNavs**.
  - `<meta name="author">`: `"IngNavs"`
  - `og:url`: Actualizar de `https://jnaveros40.github.io/Ing_Navs` → `https://ingnavs.vercel.app` (o dominio definitivo).
- [x] [`public/manifest.json`](public/manifest.json)
  - `"name"` y `"description"`: Actualizar a marca **IngNavs** (ej. `"IngNavs - Soluciones Digitales & Software"`).
- [x] [`src/components/PWAInstallPrompt.js`](src/components/PWAInstallPrompt.js)
  - Línea 87: `alt="Juan Naveros Portafolio"` → `alt="IngNavs"`.
  - Textos en `LanguageContext.js` (`installPortfolio`, `installDescription`): *"Instala la app de IngNavs para acceso rápido..."*.

### 1.2 Header y Hero ([`src/components/Header.js`](src/components/Header.js))
- [x] `alt="Juan Naveros Logo"` (línea 23) y `alt="Juan Naveros"` (línea 59) → `alt="IngNavs"`.
- [x] Estandarizar el nombre en el navbar: `"IngNavs"` (actualmente `"Ing Navs"`).
- [x] `heroTitle` / `heroSubtitle` / `heroDescription` (en `LanguageContext.js`):
  - **Antes:** *"Hola, soy Juan Naveros"* / *"Ingeniero de Software & Desarrollador Full Stack"*
  - **Propuesta:** *"IngNavs — Ingeniería de Software a la Medida"* / *"Desarrollo Web, Apps Móviles, PWA y Sistemas Empresariales"* / *"Diseñamos y construimos soluciones digitales modernas, escalables y orientadas a resultados para empresas y emprendimientos."*

### 1.3 Sección Nosotros ([`src/components/About.js`](src/components/About.js))
- [x] Cambiar título *"Sobre mí"* → *"Sobre IngNavs"* / *"Quiénes Somos"*.
- [x] Reescribir `aboutLead`, `aboutParagraph1`, `aboutParagraph2` de primera persona singular (*"Soy..."*, *"Cuando no estoy programando..."*) a voz de marca (*"En IngNavs..."*, enfoque en arquitectura, calidad, automatización, IA y experiencia de usuario).
- [x] Actualizar métricas (`about-stats`):
  - Años de experiencia (`3+` o `4+`)
  - Proyectos completados (actualizar de `15+` al total real que definamos abajo)
  - Tecnologías dominadas (`15+` / `20+`)

### 1.4 Stack Tecnológico ([`src/components/Skills.js`](src/components/Skills.js))
- [x] Cambiar subtítulo *"Tecnologías y herramientas que domino"* → *"Nuestro Stack Tecnológico"* / *"Tecnologías con las que construimos"*.
- [x] Actualizar tarjetas resumen (`experienceText`, `technologiesText`) a tono de marca.

### 1.5 Experiencia y Educación ([`src/components/Experience.js`](src/components/Experience.js) & [`src/components/Education.js`](src/components/Education.js))
> **Decisión pendiente:** Estas dos secciones actualmente corresponden a la hoja de vida individual de Juan Naveros. Elige cómo quieres enfocarlas para la marca:
- [x] **Opción A (Recomendada para agencia/marca):**
  - Convertir **Experiencia** en **"Trayectoria & Sectores"** o **"Cómo Trabajamos / Servicios"** (ej. Desarrollo Web & PWA, Software Empresarial, Integración IoT/IA, Consultoría Tecnológica).
  - Convertir **Educación** en **"Liderazgo & Respaldo Técnico"** (presentando a *Juan Naveros — Fundador & Lead Software Engineer*, su ingeniería y certificaciones como sello de garantía de IngNavs).
- [ ] **Opción B:** Ocultar `Education.js` de la página principal y dejar solo una sección breve de **Fundador / Equipo**.

### 1.6 Contacto ([`src/components/Contact.js`](src/components/Contact.js))
- [x] Mensaje predeterminado de WhatsApp (líneas 29–31): Cambiar *"Hola Juan, me interesa conocer más sobre tus servicios..."* → *"Hola IngNavs, me interesa cotizar un proyecto / conocer más sobre sus servicios..."*.
- [x] `contactTitle` / `followMe` / `messageSent`: Pasar a plural (*"Contáctanos"*, *"Síguenos en"*, *"¡Mensaje enviado! Nuestro equipo te contactará pronto."*).
- [x] Revisar correo (`ingnavs2000@gmail.com` o correo corporativo si se crea uno) y enlaces sociales (GitHub, LinkedIn, Instagram).
- [ ] *(Opcional técnico)* El formulario de contacto actualmente solo muestra un `alert()` en consola; definir si se conecta a **EmailJS**, **Formspree** o envío directo a WhatsApp.
Envio directo a Whastapp con la informacion del formulario

---

## 2. Nueva Clasificación de Proyectos ([`src/components/Projects.js`](src/components/Projects.js))

Se implementará una **barra de filtros interactiva** en la parte superior de la sección de Proyectos (`Todos` + las 6 categorías con contador de proyectos) y un diseño actualizado de tarjetas.

### Categorías propuestas
1. **Software Empresarial y Gestión** (`enterprise`)
2. **Salud, Bienestar y Deporte** (`healthSports`)
3. **Comercio, Turismo y Marcas** (`commerceTourism`)
4. **Educación, IA y Simulación 3D** (`edTechAI`)
5. **FinTech y Movilidad** (`fintechMobility`)
6. **Herramientas, Automatización e IoT** (`toolsIoT`)

---

### 2.1 Catálogo Editable de Proyectos

> Marca con `[x]` los proyectos que **SÍ** deben aparecer en IngNavs y deja `[ ]` en los que **NO** se pueden publicar o prefieres omitir. También puedes moverlos de categoría o ajustar su estado (`ready` / `inDevelopment`).

#### 🏢 1. Software Empresarial y Gestión (`enterprise`)
- [x] **InmoSofts** *(ya registrado)* — `https://inmosofts.vercel.app/` — Estado: `ready`
- [x] **Grupo Ceiba Colombia** *(ya registrado)* — `https://grupoceibacolombia.com.co/` — Estado: `ready`
- [x] **Lujo Real** *(ya registrado)* — Actualizar URL a `https://lujo-real-green.vercel.app` (o verificar dominio) — Estado actual: `inDevelopment`
- [x] **Usocoello** (`usocoello`) — `https://usocoello.vercel.app` — *(Por confirmar si se puede publicar)*
- [x] **RedTecnoparque** (`RedTecnoparque`) — `https://redtecnoparque.vercel.app` — *(Por confirmar si se puede publicar)*
- [x] **Previnnova** (`Previnnova`) — `https://previnnova.vercel.app`
- [x] **Asoempubli** (`asoempubli`) — `https://asoempubli.vercel.app`
- [x] **Confirmar** (`confirmar`) — `https://appconfirmacion.vercel.app`
- [x ] **Komerizo** (`komerizo`) — `https://komerizo.vercel.app`
- [ ] **Inmobiliaria Vite** (`Inmobiliaria_vite`) — `https://inmobiliaria-rho-eight.vercel.app` *(Revisar si es distinto a InmoSofts o es una versión nueva)*

#### 🏥 2. Salud, Bienestar y Deporte (`healthSports`)
- [x] **Esencia Viva** *(ya registrado)* — `https://esencia-viva.vercel.app/` — Estado: `ready`
- [x] **Scouting Goal** *(ya registrado)* — `https://scoutingoal.vercel.app/` — Estado: `ready`
- [ x] **MediHogar** (`medihogar`) — `https://medihogar-sable.vercel.app`
- [ ] **Salud Oportuna** (`salud_oportuna`) — `https://salud-oportuna.vercel.app`

#### 🛍️ 3. Comercio, Turismo y Marcas (`commerceTourism`)
- [] **Chocolat** *(ya registrado)* — `https://chocolat-inky.vercel.app` (en GitHub figura `https://chocolat-steel.vercel.app`, verificar cuál es la principal) — Estado: `ready`
- [x] **Keki** *(ya registrado)* — Actualizar `liveUrl: "#"` → `https://keki-app.vercel.app` — Estado actual: `inDevelopment`
- [ x] **Turismo Cajamarca** (`turismo_cajamarca`) — `https://turismo-cajamarca.vercel.app`
- [x ] **Arakaffeto** (`arakaffeto`) — `https://arakaffeto.vercel.app`
- [x ] **Mis Colecciones App** (`mis_colecciones_app`) — `https://miscoleccionesapp.vercel.app`
- [ ] **Jhon Polo 2027** (`jhon_polo_2027`) — `https://jhonpolo2027.vercel.app`

#### 🤖 4. Educación, IA y Simulación 3D (`edTechAI`)
- [x] **Atomic Ed Vision** *(ya registrado)* — `https://atomic-ed-vision.vercel.app/` — Estado: `ready`
- [x] **Learn AI** *(ya registrado)* — `https://learn-ai-nu-seven.vercel.app/` — Estado actual: `inDevelopment`
- [x ] **Paz y Región Unibagué** (`paz_region_unibague`) — `https://pazregionunibague-sepia.vercel.app`
- [x ] **Chatbot Mia** (`chatbotmia`) — `https://chatbotmia-rho.vercel.app`
- [x ] **FAC WebGL** (`fac_webgl`) — `https://fac-webgl.vercel.app`
- [ x] **Proyectos Unity / RA / Python (sin demo web):** `AtomicEdVisionRA`, `Fac_ensamble`, `WasteV4`, `simulador_altura`, `LakIA` *(solo si quieres mostrarlos como casos sin botón de "Ver aplicativo" o con video/captura)*

#### 💳 5. FinTech y Movilidad (`fintechMobility`)
- [x] **JN Finanza Web** *(ya registrado)* — `https://jn-finanza-web.vercel.app/` — Estado: `ready`
- [x] **SENA Bus** *(ya registrado)* — `https://bus-sena.vercel.app/` — Estado: `ready`

#### ⚙️ 6. Herramientas, Automatización e IoT (`toolsIoT`)
- [x ] **Generador QR** (`generadorQR`) — `https://generador-qr-plum.vercel.app`
- [ ] **Código Base** (`codigo_base`) — `https://codigo-base.vercel.app`
- [x ] **Control Gafas EIHFA** (`control_gafas_eihfa`) — *(C++ / Hardware)*
- [x ] **IBAL Scraper** (`ibal-scraper`) — *(Automatización / Scraping)*

---

## 3. Plan de Ejecución (Siguientes Pasos)

1. **Revisión del Roadmap (Tú):** Marcar/desmarcar proyectos en la sección 2.1, definir Opción A o B para Experiencia/Educación, y confirmar textos/datos de contacto de la marca.
2. **Inspección técnica de los repos elegidos:** Leer `package.json` y `README.md` en GitHub de cada proyecto marcado para extraer stack real, descripción (ES/EN) y capturas de pantalla para `public/Projects/`.
3. **Actualización de Traducciones e Identidad:** Editar `LanguageContext.js`, `index.html`, `manifest.json`, `Header.js`, `About.js`, `Skills.js`, `Experience.js`/`Education.js`, `Contact.js` y `PWAInstallPrompt.js`.
4. **Implementación de Clasificación en `Projects.js` y `Projects.css`:** Agregar pestañas de filtro por categoría con contadores, tarjetas actualizadas y enlaces verificados.
5. **Verificación y Deploy:** Probar la app localmente (`npm start` / `npm run build`) y hacer commit + push a GitHub (`jnaveros40/Ing_Navs`).
