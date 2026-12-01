# Guía y Prompt Maestro para Imágenes de Portafolio (IngNavs & Google Play)

> **Uso rápido:** Copia el **Prompt para Agente (Antigravity / Copilot)** de la Sección 3 dentro de cualquier proyecto y ejecútalo. El agente leerá el código/README del proyecto actual para adaptar colores, pantallas y temática automáticamente, sin necesidad de editar el prompt manualmente.

---

## 1. Medidas y Especificaciones Técnicas

| Uso | Resolución recomendada | Relación | Notas |
| :--- | :--- | :--- | :--- |
| **Tarjeta Web IngNavs & PWA (`manifest.json`)** | `1920 × 1080 px` o `1280 × 720 px` | `16:9` | `object-fit: cover` con altura `250px` en tarjeta |
| **Capturas Google Play Store (Android)** | `1920 × 1080 px` (horizontal) / `1080 × 1920 px` (vertical) | `16:9` / `9:16` | PNG o JPG sin transparencia ni bordes redondeados |
| **Gráfico de Funciones (Play Store)** | `1024 × 500 px` | `~2:1` | Reutilizable recortando el `16:9` si hay 15% de margen |

### Requisitos de calidad
- **Zona segura (Safe Zone):** Dejar **15% de margen libre** en todos los bordes (especialmente arriba y abajo) para evitar recortes en tarjetas web o en `1024 × 500`.
- **Sin badges en esquinas:** No incluir etiquetas ni logos pegados en las esquinas (IngNavs ya superpone `★ Caso de Éxito` y el overlay al hacer hover).
- **Formato y peso:** `.png` o `.jpg` optimizado, idealmente **< 250 KB** por imagen.
- **Cero texto ilegible o marcas de agua.**

---

## 2. Características Visuales del Diseño
1. **Mockup en perspectiva:** Laptop moderno + smartphone flotando mostrando la interfaz real/representativa del proyecto (no pantallazos planos).
2. **Identidad acorde al proyecto:** Paleta de colores, iconografía y módulos visuales coherentes con el sector de la app (ej. agro, salud, comercio, educación, IA, VR, IoT).
3. **Estética SaaS / Estudio:** Fondo limpio minimalista (oscuro o degradado suave) con iluminación de estudio y sombras sutiles.

---

## 3. Prompt para Agente (Antigravity / Copilot) — Listo para copiar

Copia y pega este bloque dentro del proyecto donde quieras generar la imagen:

```markdown
Analiza el proyecto actual (README.md, package.json, estilos/colores principales y componentes/pantallas clave) y genera una imagen promocional profesional para portafolio web y Google Play Store siguiendo exactamente estas especificaciones:

1. **Composición:** Mockup de estudio con un laptop moderno y un smartphone flotando en perspectiva suave, centrados en el encuadre, mostrando una interfaz limpia y de alto contraste acorde a las funcionalidades reales de este proyecto.
2. **Identidad visual:** Usa el nombre, la temática, el sector y la paleta de colores real del proyecto actual. Incluye elementos visuales representativos de sus módulos principales (por ejemplo: gráficos, mapas, catálogos, calendarios, chat IA o vistas 3D según corresponda).
3. **Fondo:** Degradado minimalista de estudio limpio y profesional (acorde a la marca del proyecto), con iluminación ambiental sutil y sombras suaves.
4. **Reglas técnicas obligatorias:**
   - Relación de aspecto: **16:9 horizontal** (`1920x1080` o `1280x720`).
   - Dejar un **15% de margen de seguridad (safe zone)** libre alrededor de todos los bordes.
   - **NO** colocar texto largo, marcas de agua, bordes redondeados externos ni badges en las esquinas.
   - Estilo: fotografía de producto SaaS + presentación UI/UX moderna, nitidez 4K.
5. **Salida:** Guarda la imagen resultante en alta calidad (PNG o JPG) e indícame la ruta donde quedó guardada.
```

---

## 4. Prompt Directo para Generadores de Imagen (si lo usas sin agente)

Si prefieres pegarlo directamente en un generador de imágenes, reemplaza únicamente lo que está entre `[CORCHETES]`:

```text
Professional SaaS and mobile app showcase mockup for "[NOMBRE_DEL_PROYECTO]", a [DESCRIPCION_CORTA] in the [SECTOR] industry. Sleek modern laptop and floating smartphone centered in frame displaying a clean, high-contrast UI dashboard and mobile screen with [ELEMENTOS_UI_CLAVE]. Studio product photography meets modern UI/UX presentation, [PALETA_DE_COLORES] color scheme, clean minimalist gradient studio background, soft ambient lighting and subtle shadows. 16:9 widescreen aspect ratio, 15% safe margin around all edges, ultra-sharp 4K render, no watermarks, no corner badges, no rounded outer frame, suitable for web portfolio and Google Play Store graphics.
```

---

## 5. Nombres exactos para reemplazar en `Ing_Navs/public/Projects/`

Cada tarjeta soporta **dos imágenes** con transición automática al pasar el mouse:
- **Imagen principal (Banner con logo):** usa el nombre exacto de la lista (ej. `Usocoello.png` o `Grupo_Ceiba.jpg`).
- **Imagen secundaria (Mockup 3D en hover):** usa el mismo nombre + **`m` minúscula** antes de la extensión (ej. `Usocoellom.png` o `Grupo_Ceibam.jpg`).

Guárdalas en `c:\Users\57312\Documents\Tecnoparque\Ing_Navs\public\Projects\` manteniendo la misma extensión del archivo listado:

### Software Empresarial
- `Usocoello.png`
- `RedTecnoparque.png`
- `Previnnova.png`
- `Komerizo.png`
- *(Ya tienen imagen: `InmoSoft.jpg`, `Grupo_Ceiba.jpg`)*

### Salud y Deporte
- `MediHogar.png`
- *(Ya tienen imagen: `Esencia_Viva.jpg`, `Scouting_Goal.jpg`)*

### Comercio y Turismo
- `Asoempubli.png`
- `Turismo_Cajamarca.png`
- `Arakaffeto.png`
- `Mis_Colecciones.png`
- *(Ya tienen imagen: `LujoReal.jpg`, `keki.jpg`)*

### Educación, IA y 3D
- `Paz_y_Region.png`
- `Chatbot_Mia.png`
- `FAC_WebGL.png`
- `FAC_Ensamble_VR.png`
- `WasteV4_VR.png`
- `LakIA.png`
- *(Ya tienen imagen: `Atomic_Ed_Vision.jpg`, `Learn_AI.jpg`)*

### FinTech y Movilidad
- *(Ya tienen imagen: `my_Finanzas_App.jpg`, `sena_bus.jpg`)*

### Herramientas e IoT
- `Confirmar.png`
- `Generador_QR.png`
- `Control_Gafas_EIHFA.png`

### Promt

Analiza este proyecto (README, dependencias, módulos principales, paleta de colores y logotipo existente en el repositorio) y genera todo el paquete de imágenes necesario para publicarlo en Google Play Store y en la web de portafolio de desarrollador (IngNavs).

Usa Python + Pillow en un entorno virtual temporal (sin modificar las dependencias del proyecto) y guarda todos los archivos dentro de la carpeta `play_store_assets/`:

### Parte 1: Assets para Google Play Store
1. `00_app_icon_512x512.png` (512 × 512 px, PNG 32-bit): Ícono principal basado en el logo del proyecto.
2. `01_feature_graphic_1024x500.png` (1024 × 500 px, PNG): Gráfico de funciones con logo, nombre de la app, propuesta de valor y 4 chips de características reales.
3. `phone_screenshots_1080x1920/` (6 capturas verticales 1080 × 1920 px, PNG): Mockups de smartphone mostrando los 6 módulos/flujos principales reales del sistema con titular promocional arriba y UI coherente con la paleta del proyecto.
4. `tablet_screenshots_1920x1200/` (1 captura horizontal 1920 × 1200 px, PNG): Vista ejecutiva adaptada a pantalla amplia de tablet.

### Parte 2: Imágenes para Portafolio de Desarrollador (IngNavs) en `play_store_assets/ingnavs_portfolio/`
Genera 2 imágenes en formato `.jpg` optimizado con peso estrictamente menor a **250 KB** cada una, estética SaaS / Estudio (fondo limpio minimalista oscuro o degradado suave con iluminación de estudio y sombras sutiles), paleta acorde al sector de la app, **15% de margen libre (Safe Zone)** en todos los bordes (especialmente arriba y abajo para evitar recortes en tarjetas web o `1024 × 500`), **cero badges o logos en las esquinas** (el portafolio ya superpone etiquetas y overlays) y **cero texto ilegible o marcas de agua**:
1. `01_ingnavs_mockup_perspectiva.jpg` (1280 × 800 px, < 250 KB): Mockup en perspectiva 3D de un laptop moderno + smartphone flotando mostrando la interfaz representativa del proyecto (no pantallazos planos), con sombras suaves y 100% dentro de la zona segura del 15%.
2. `02_ingnavs_banner_principal.jpg` (1024 × 500 px, < 250 KB): Banner principal con el logo de la app, nombre, descripción breve de qué trata y 4 características principales, todo centrado dentro de la zona segura del 15%.

Al finalizar, verifica visualmente las imágenes generadas y reporta las rutas y tamaños en KB de cada archivo.