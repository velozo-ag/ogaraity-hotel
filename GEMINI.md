# GEMINI / ANTIGRAVITY GUIDELINES - APART OGARAITY HOTEL (GOYA, CORRIENTES)

Si estas leyendo este documento, acabas de ser inicializado como agente en el repositorio de `apart-ogaraity-hotel`. Este archivo centraliza todas las especificaciones tecnicas, reglas operativas, arquitectura Next.js y directrices visuales del proyecto (vertical `apart` / `hospitality`). Todo agente debe leer y respetar este documento antes de crear o modificar cualquier archivo.

---

## 1. REGLAS OPERATIVAS ESTRICTAS PARA AGENTES

1. **PROHIBICION TOTAL DE EMOJIS:** No utilices emojis en ninguna parte del proyecto: ni en el codigo fuente, ni en la interfaz de usuario, ni en textos visibles, ni en logs, ni en este `GEMINI.md`. Todo simbolo visual debe implementarse exclusivamente mediante `react-icons/pi`.
2. **PROHIBICION DE GUION LARGO (EM-DASH y EN-DASH):** No usar guiones largos en textos visibles ni en codigo. Usar punto, coma, barra `/` o guion corto `-`.
3. **EDICION DE ARCHIVOS NATIVA (WINDOWS ENCODING):** Esta terminantemente prohibido usar redirecciones o comandos de PowerShell (`Set-Content`, `Out-File`, `echo >`) para crear o editar archivos de codigo fuente o configuracion, ya que introducen BOM y corrompen archivos. Usar siempre las herramientas nativas de escritura y edicion.
4. **SIN COMANDOS DE BUILD, RUN O GIT NO SOLICITADOS:** No ejecutes `npm run dev`, `npm run build`, `npm start` ni comandos de Git (`git commit`, `git push`, `git status`, etc.) a menos que el usuario lo solicite de forma explicita. El usuario se encarga de levantar y versionar la aplicacion.
5. **POCOS COMENTARIOS:** El codigo debe ser limpio, directo y autoexplicativo. Evitar bloques JSDoc innecesarios o comentarios redundantes.
6. **CANAL DIRECTO SIN MENCIONAR OTAs:** Frente al huesped final nunca mencionar plataformas de terceros ni comisiones. Destacar siempre Tarifa Directa Oficial, desayuno artesanal incluido y atencion directa por sus duenos.
7. **ACTUALIZACION CONTINUA DE ESTE DOCUMENTO:** Cada vez que se agregue una ruta, componente, unidad o regla de negocio, actualizar este `GEMINI.md`.

---

## 2. STACK TECNOLOGICO Y ARQUITECTURA (NEXT.JS 16 + REACT 19)

- **Framework:** Next.js 16 (App Router)
- **Lenguaje:** JavaScript (ES6+, `.js` y `.jsx`). No utilizar TypeScript (`.ts` / `.tsx`).
- **UI Library:** React 19
  - **Server Components por defecto:** `layout.js`, `page.js`, `apartamentos/page.js`, `reservas/page.js`, `[slug]/page.js`, `not-found.js`, `sitemap.js`, `robots.js` y `Footer.jsx` son Server Components para maximizar SEO y LCP.
  - **Client Components (`"use client"`) aislados:** Solo en componentes con estado, observers o hooks de navegador (`Navbar.jsx`, `MobileStickyBar.jsx`, `Reveal.jsx`, `HeroMedia.jsx`, `HeroBookingCard.jsx`, `HomeShowcase.jsx`, `CatalogClient.jsx`, `UnitGallery.jsx`, `UnitActionsBar.jsx`, `UnitFloorplan.jsx`, `LocationMapLazy.jsx`, `LocationMap3D.jsx`, `BookingInquiryForm.jsx`, `DirectBookingFunnel.jsx`).
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/postcss`) configurado en `src/app/globals.css`.
- **Iconografia:** `react-icons/pi` (Phosphor Icons) exclusivamente.
- **Imagenes y Video:** `next/image` con formatos `avif`/`webp`, `images.qualities: [75, 80, 85, 90, 95]` y `allowedDevOrigins` en `next.config.mjs`. Las 4 fotografias verticales del predio se muestran en contenedores nativos `aspect-[3/4]`; en galerias horizontales `*_vertical_orig.jpg` se enmarcan con `object-contain` sobre fondo obsidiana `#121310` (sin filtros `blur` en CSS). El Hero reproduce `hero_loop_1080p.mp4` (~636 KB) en desktop y `hero_loop_720p.mp4` (~312 KB) en movil con desenfoque atmosferico pre-renderizado en el propio archivo y poster `hero_poster_1080p.jpg` (~40 KB), pausandose automaticamente fuera de viewport via `IntersectionObserver`.
- **MapLibre GL JS v6 + OSRM:** `LocationMapLazy.jsx` carga dinamicamente `LocationMap3D.jsx` (`ssr: false`) solo al acercarse a viewport (`rootMargin: 500px`), manteniendo un contenedor de altura fija (0px CLS) y `public/maplibre-gl-worker.js` sincronizado con `maplibre-gl@6.20.0`. Las rutas vehiculares reales se consultan en vivo contra OSRM hacia las coordenadas exactas verificadas (`-29.166071, -59.3325501`).
- **SEO tecnico:** `metadataBase`, `openGraph.images`, `twitter` card, JSON-LD `LodgingBusiness` con `aggregateRating` (`4.9` / `161`) en `layout.js`, mas `sitemap.js` y `robots.js`.
- **Alias de importacion:** `@/*` apunta a `./src/*` (`jsconfig.json`).

### Mapa de Archivos Clave
```text
public/
  maplibre-gl-worker.js          # Web Worker local de MapLibre GL JS (sincronizado con v6.20.0)
  images/
    hero/hero_loop_1080p.mp4, hero_loop_720p.mp4, hero_poster_1080p.jpg, hero_16x9.jpg
    logo/logo_oficial.png
    unidades/{slug}/principal_16x10.jpg, galeria_*_vertical_orig.jpg

src/
  app/
    icon.png                     # Favicon oficial circular transparente de Apart Ogaraity Hotel
    fonts/                       # Fuentes locales .woff2 activas en layout.js (Plus Jakarta Sans, JetBrains Mono)
    layout.js                    # RootLayout Server Component (Navbar y Footer persistentes + next/font/local + OG + JSON-LD LodgingBusiness + skip link)
    template.js                  # Transicion de pagina GPU-only (og-page-enter) en cada navegacion del App Router
    globals.css                  # Tailwind v4 + paleta hospitality calida (#121310 / #F9F8F4 / #F1EFE8) + acento oliva #7D7105 + keyframes de coreografia y micro-interacciones
    sitemap.js                   # Sitemap XML dinamico con portada, catalogo, reservas y fichas
    robots.js                    # Politica robots.txt apuntando al sitemap
    page.js                      # Portada: Hero video con HeroBookingCard + franja de 4 beneficios + Bento 3 unidades + Galeria vertical del predio + Mapa Como llegar OSRM + Resenas + FAQ + CTA cierre + MobileStickyBar
    apartamentos/page.js         # Catalogo filtrable con banner fotografico (Server wrapper que lee searchParams)
    reservas/page.js             # Pagina dedicada de Tarifa Directa (embudo 2 pasos + experiencia en 3 etapas + FAQ)
    [slug]/page.js               # Ficha de unidad (galeria con soporte vertical + croquis SVG sin puertas simuladas + mapa Como llegar + MobileStickyBar + generateStaticParams)
    not-found.js                 # Pagina 404
  components/
    layout/
      Navbar.jsx                 # Header sticky obsidiana #121310 con menu hamburguesa limpio en movil
      Footer.jsx                 # Footer limpio sobre blanco (Server Component)
      MobileStickyBar.jsx        # Barra inferior sticky solo en movil activada con IntersectionObserver (sin scroll listeners)
    ui/
      Reveal.jsx                 # Wrapper IntersectionObserver con soporte prefers-reduced-motion
    home/
      HeroMedia.jsx              # Video loop silenciado responsive (1080p desktop / 720p movil) con blur atmosferico y poster LCP
      HeroBookingCard.jsx        # Tarjeta flotante de Reserva Directa con chips rapidos de finde, bloqueo de fechas pasadas y calculo de noches
      HomeShowcase.jsx           # Bento asimetrico de 3 celdas exactas (sin huecos vacios) con filtro rapido
    catalog/
      CatalogClient.jsx          # Filtros de apartamentos con grilla adaptativa (1/2/3 columnas exactas) y consulta grupal WhatsApp
    unit/
      UnitGallery.jsx            # Visor principal scrolleable con soporte fotos verticales + collage derecho + miniatura croquis + lightbox
      UnitActionsBar.jsx         # Acciones directas de ficha (Croquis interactivo, Como llegar, WhatsApp directo, Copiar enlace)
      UnitFloorplan.jsx          # Croquis arquitectonico SVG limpio (capas Mobiliario/Sectores/Atardecer, zoom, foto real y consulta)
      LocationMapLazy.jsx        # Carga diferida con IntersectionObserver + next/dynamic (0 KB en bundle inicial y 0px CLS)
      LocationMap3D.jsx          # Mapa MapLibre de "Como llegar" con rutas reales OSRM (GPS usuario, RN 12, Centro Goya, Terminal, Aeropuerto), paso a paso de altura fija, Google Maps y Waze
      BookingInquiryForm.jsx     # Formulario sticky con bloqueo de fechas pasadas, calculo de noches y envio a WhatsApp
    booking/
      DirectBookingFunnel.jsx    # Embudo progresivo de tarifa directa en 2 pasos hacia WhatsApp
  data/
    apartments.js                # Configuracion Apart Ogaraity Hotel + gallery del predio + origenes OSRM verificados + resenas reales + FAQ + 3 categorias (OG-01 a OG-03)
```

---

## 3. IDENTIDAD VISUAL Y REGLAS DE DISENO (VERTICAL APART / HOSPITALITY CALIDA)

- **Paleta cromatica unificada (neutros calidos armonizados con el isotipo oficial):**
  - Navbar, Hero y cierre oscuro: Obsidiana calida `#121310` con bordes `border-white/10`
  - Lienzo principal: Piedra clara `#F9F8F4` (`surface: #F1EFE8`, texto `#141512`, muted `#55564E`, bordes `#E2E0D6`)
  - Acento institucional oliva dorado verificado de Ogaraity: `#7D7105` (hover `#5E5503`, soft `#F5F3DC`, acento luminoso sobre oscuro `#C2B117` / `#B0A008`)
- **Tipografia:**
  - Titulares y cuerpo: `Plus Jakarta Sans` (`--font-jakarta`) con jerarquia `font-semibold tracking-tight`
  - Codigos, fechas, distancias y metricas: `JetBrains Mono` (`--font-jetbrains`) con `.tabular-nums`
- **Geometria y Regla Anti-Slop:**
  - Geometria moderna hotelera consistente (`rounded-2xl` en fotos, tarjetas y mapa; `rounded-xl` en botones e inputs; `rounded-full` en pills).
  - Grilla exacta sin huecos vacios (Bento asimetrico 1+2 en portada, 3 columnas en catalogo completo).
  - Contencion de eyebrows (maximo 2 en toda la portada).
  - Conversion directa hacia WhatsApp (`5493777744653` / `03777 74-4653`) y correo oficial (`aparthotelogaraity@gmail.com`).
  - Politica de resenas: mostrar exclusivamente las 3 resenas reales verificadas de Google Maps y la calificacion oficial (`4.9`, `161 reseñas`).
