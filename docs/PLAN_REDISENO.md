# Plan de rediseño de ricardonieblas.com

Este documento es para Claude Duet. Contiene todo lo necesario para implementar el rediseño de principio a fin sin haber visto ninguna conversación previa. Escrito el 22 de diciembre de 2026 a partir de una revisión del repo (commit `373cb35`), la carpeta local, Vercel y Supabase (solo lectura).

## 0. Reglas que no se negocian

1. **No modifiques `README.md`.** Es el perfil de GitHub de Ricardo y se queda byte por byte como está. Comprueba al final: `git diff main -- README.md` no debe mostrar nada.
2. **No hagas push ni despliegues.** Trabaja con commits locales en la rama `rediseno`. Ricardo revisa y sube.
3. **No escribas en la base de datos de producción** (ni datos ni esquema). Si hiciera falta SQL, déjalo en `supabase/migrations/` sin aplicar.
4. **No inventes** clientes, testimonios, cifras ni resultados. Los demos se etiquetan como proyectos conceptuales.
5. **No toques `src/app/ashleys-cafe/`, `the-forge/` ni `vessel-and-vine/`.** Son los demos publicados y el del café tiene un detalle intencional.
6. **No modifiques nada en la carpeta de iCloud** (ver sección 3). Solo lectura.
7. Si existe `NOTAS-PRIVADAS.md` en la raíz local, léelo antes de empezar y **nunca lo agregues a git**. Este repo es público.

## 1. Preparación

```bash
git fetch origin
git switch -c rediseno origin/claude/project-thread-478afa   # o desde main, si este plan ya se fusionó
npm install
```

Crea `.env.local` con `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` (con `vercel env pull` o desde el panel de Supabase, proyecto `nieblas008's Project`). Antes de cambiar nada, corre `npm run lint` y `npm run build` y anota los errores que ya existían.

Esta es una versión de Next.js (16.2) con cambios respecto a versiones anteriores: el middleware vive en `src/proxy.ts`. Consulta la documentación actual antes de escribir código de framework.

## 2. Qué hay hoy

| Parte | Estado |
|---|---|
| Stack | Next.js 16.2.1, React 19, Tailwind 4, TypeScript, Supabase SSR, lucide-react, next-themes |
| Sitio | `/en` y `/es` con Hero, Sobre mí, Servicios, Portafolio, Testimonios, Contacto. Textos en `src/dictionaries/` |
| Admin | `/admin` (proyectos, testimonios, mensajes) sobre Supabase |
| Datos | Tablas `projects` (3 filas), `testimonials` (1), `messages` (0). RLS activo |
| Demos | `/ashleys-cafe`, `/the-forge`, `/vessel-and-vine` |
| Hosting | Vercel, proyecto `nieblas008`, `main` = producción, dominio `ricardonieblas.com` |
| Automatización | `.github/workflows/snake.yml` publica cada día la animación del README en la rama `output` |

La carpeta local `/Users/user/Developer/nieblas008` coincide con `main` (solo difiere por archivos `.DS_Store` ignorados).

### Problemas encontrados (todos se arreglan en este rediseño)

1. `src/proxy.ts` antepone `/en` o `/es` a `robots.txt`, `sitemap.xml`, `site.webmanifest` y a imágenes `.webp`, `.avif`, `.gif`. Exclúyelos del prefijo.
2. El selector de idioma y el de tema solo aparecen en desarrollo (`isDev` en `Navbar.tsx`). El de idioma debe verse siempre.
3. El mensaje de éxito del formulario sale en inglés en `/es` y dice "Thank you for reaching out, Ricardo" (le habla al visitante con el nombre de Ricardo). Muévelo a los diccionarios y corrígelo. Muestra también un error claro si el envío falla.
4. Hay un testimonio de prueba publicado y visible. En código, muestra testimonios solo si hay **2 o más** publicados. No borres la fila.
5. Los botones prometen "Agendar estrategia gratuita" pero solo bajan al formulario.
6. El título y la descripción (`metadata`) están en inglés para ambos idiomas y no hay Open Graph ni `hreflang`.
7. `sitemap.ts` no incluye todos los demos ni las alternativas de idioma.
8. Cada push de la rama `output` crea un despliegue de vista previa que falla en Vercel (uno diario). Solución: en `snake.yml`, antes de publicar, escribe `dist/vercel.json` con `{"git":{"deploymentEnabled":false}}`.
9. `package.json` se llama `temp_app`. Cámbialo a `ricardonieblas-com`.
10. `AnimatedBackground.tsx` (rejilla en canvas detrás de todo) se elimina: la dirección nueva tiene un solo elemento animado.

## 3. Lo que se rescata del diseño de cobre y óxido ("Patina")

Está en `~/Library/Mobile Documents/com~apple~CloudDocs/Desktop/Developer/nieblas008/design_handoff_ricardonieblas/` (`DESIGN_BRIEF.md`, `Home.dc.html`, `Case Study.dc.html`). Léelo si tienes acceso; si no, esta sección basta. Esa carpeta de iCloud también guarda una implementación más nueva que nunca se subió y parece incompleta: **no copies código de ahí ni la modifiques**.

**Se conserva:**
- Una sola idea visual que justifica todo, con un único elemento protagonista.
- Banda de contraste a todo lo ancho, con bordes duros, para dar ritmo.
- Color de acento en 5% de la pantalla como máximo; el texto corrido nunca va en color.
- Orden narrativo: propuesta, servicios, trabajo, cómo trabajo, sobre mí, contacto.
- Etiquetas honestas "Cliente" y "Proyecto conceptual", con páginas de caso de estudio (antes, problema, qué construí, resultado).
- WhatsApp como acción principal en `/es` y agendar llamada en `/en`.
- Formulario con etiquetas reales, nombre del negocio y presupuesto en la moneda del idioma.
- Reglas de texto: primera persona, sin signos de exclamación, sin rayas largas, sin cifras inventadas.
- Movimiento de 120 a 280 ms, respetando `prefers-reduced-motion`.

**Se descarta:** la paleta cobre y verdigrís, el shader WebGL de oxidación, el modo solo oscuro, quitar la base de datos, y la banda de estadísticas de terceros.

## 4. Dirección de diseño: "Superposición"

**Idea.** En cómputo cuántico, algo puede ser muchas posibilidades hasta que se observa. El negocio de un cliente todavía no tiene su sitio: hay muchos posibles. Cuando escribe el nombre de su negocio, las posibilidades colapsan en una: la suya. El visitante no lee que Ricardo hace sitios; lo ve ocurrir con su propio nombre.

Cómo expresa a Ricardo sin copiar a nadie: la claridad y el aire de Apple, la caja de pregunta directa de Perplexity, la sensación de taller que arma algo frente a ti (Iron Man), la historia por capítulos y un secreto escondido (twenty one pilots), la física como concepto (cuántica) y el tono honesto de Claude. **No uses** logotipos, colores, nombres, frases ni tipografías de esas marcas.

### 4.1 El elemento protagonista: el compositor en vivo

- A la izquierda: titular y un campo grande, "¿Cómo se llama tu negocio?", con 5 giros como opciones (café, barbería, tienda, consultorio, servicios).
- A la derecha: un teléfono con un sitio de muestra hecho en HTML y CSS.
- Antes de escribir, el teléfono muestra varias versiones superpuestas, tenues y desfasadas. Al escribir o elegir giro, convergen en una sola y nítida en menos de 600 ms, con el nombre del visitante.
- Debajo del teléfono: "Muestra armada con una plantilla. El tuyo se diseña desde cero."
- Botón: "Quiero este punto de partida". Lleva al contacto con nombre y giro ya escritos.
- Todo ocurre en el navegador. Sin IA, sin llamadas a red y sin guardar nada hasta que el visitante envíe el formulario.
- Usa `textContent` / render normal de React para el nombre (nunca HTML crudo), máximo 40 caracteres.
- En móvil: campo arriba, teléfono abajo. Con movimiento reducido: cambio instantáneo, sin capas. Sin JavaScript: se ve una muestra fija.

```
┌──────────────────────────────────────────────────────────┐
│ Ricardo Nieblas      Trabajo  Precios  Sobre mí   ES/EN  │
├──────────────────────────────────────────────────────────┤
│ Tu próximo sitio web,               ┌────────────┐       │
│ antes de pagarlo.                   │  (capas    │░      │
│                                     │  que se    │░░     │
│ [ ¿Cómo se llama tu negocio?    ]   │  vuelven   │░      │
│ (Café) (Barbería) (Tienda) (…)      │  una)      │       │
│ [Hablemos por WhatsApp]             └────────────┘       │
└──────────────────────────────────────────────────────────┘
```

### 4.2 Tokens

| Token | Valor | Uso |
|---|---|---|
| `--paper` | `#FBFCFE` | Fondo principal (blanco frío) |
| `--ink` | `#0B1020` | Texto |
| `--muted` | `#545C73` | Texto secundario |
| `--cobalt` | `#2450D6` | Acento: botones, enlaces, foco. Es el azul que ya usa el README |
| `--deep` | `#0A1240` | Banda de precios a todo lo ancho |
| `--violet` | `#7A5CFF` | Solo en las capas superpuestas del compositor |

Comprueba contraste AA en todas las combinaciones. Tema claro por defecto; modo oscuro opcional solo si queda igual de cuidado (recomendación: dejarlo para después y quitar `next-themes`).

**Tipografía** (con `next/font`): Bricolage Grotesque para títulos, Instrument Sans para texto. Escala: 17/20/24/32/48/72 px, con `clamp()` en títulos. Alineado a la izquierda. Sin etiquetas en mayúsculas encima de cada sección, sin flechas en botones, sin numeración decorativa (solo en los pasos, que sí son secuencia).

**Forma.** Mucho espacio en blanco. No conviertas todo en tarjetas iguales: servicios y precios van en filas y columnas separadas por espacio y líneas finas. Radios: 14 px en campos y botones, 36 px en el teléfono.

### 4.3 Página de inicio, en orden

1. **Hero** con el compositor.
2. **Trabajo.** Primero clientes reales, después conceptos, cada uno con captura propia (no fotos de stock). Bastet Cat Café es el primer caso si el sitio está publicado; verifica en Vercel y no afirmes resultados. Ricardo debe confirmar que el cliente autoriza mostrarlo.
3. **Precios** (banda `--deep`). Ver sección 5.
4. **Cómo trabajo.** Cuatro pasos: conversación, propuesta con precio fijo, diseño y construcción con vista previa, publicación y cuidado mensual.
5. **Sobre mí.** Foto real y un párrafo en primera persona: desarrollador en Tijuana, atiende a ambos lados de la frontera. Debajo, "Versiones de este sitio": v1 (la de cristal), v2 (cobre, nunca se publicó), v3 (esta). Es historia real y muestra cómo itera.
6. **Preguntas frecuentes.** Cuánto tarda, de quién es el sitio y el dominio, qué pasa si dejo el mantenimiento, cómo se paga (50% al iniciar, 50% al publicar).
7. **Contacto.** WhatsApp o llamada, correo y formulario.

**Detalle escondido** (uno solo, pequeño): si alguien escribe "Ricardo" en el compositor, las capas no colapsan y aparece "No puedo observarme a mí mismo. Prueba con tu negocio."

Rutas nuevas: `/[lang]/work/[slug]` para casos y `/[lang]/privacy` (aviso de privacidad sencillo: qué se guarda del formulario y para qué).

### 4.4 Textos base

| | Español (tú) | Inglés |
|---|---|---|
| Titular | Tu próximo sitio web, antes de pagarlo. | See your next website before you pay for it. |
| Subtítulo | Escribe el nombre de tu negocio. Luego hablamos del de verdad. | Type your business name. Then let's talk about the real one. |
| Principal | Hablemos por WhatsApp | Book a 15-minute call |
| Éxito del formulario | Recibí tu mensaje. Te respondo en un día hábil. | I got your message. I'll reply within one business day. |

"Antes de pagarlo" promete una vista previa: inclúyela en el proceso (paso 3) y en las preguntas frecuentes. Si no hay enlace de agenda (Cal.com o similar), en `/en` la acción principal es el formulario. El número de WhatsApp está en `git show a8dc77b:src/lib/site.ts`; confirma que ese archivo lo tiene antes de usarlo. Correo: `hello@ricardonieblas.com` (el del README).

## 5. Oferta y precios

Recomendación inicial. Todo vive en un solo archivo (`src/content/pricing.ts`) para que Ricardo lo cambie en un minuto. Como referencia externa, una guía de 2026 ubica a freelancers junior entre 1,500 y 4,000 USD por proyecto ([Pitchsite](https://pitchsite.io/guides/web-design-pricing)).

| Plan | Desde | Incluye | Entrega | Mantenimiento mensual |
|---|---|---|---|---|
| Presencia | 1,000 USD / 18,000 MXN | Una página, hasta 6 secciones, móvil, WhatsApp, SEO básico | 2 semanas | 60 USD / 1,100 MXN |
| Negocio | 2,200 USD / 40,000 MXN | Hasta 6 páginas, bilingüe, panel para editar, reservas o catálogo | 4 semanas | 120 USD / 2,200 MXN |
| Sistema | 4,500 USD / 80,000 MXN | Citas, pagos, clientes y panel a la medida | Según alcance | desde 250 USD / 4,500 MXN |

El mantenimiento debe decir qué compra: alojamiento vigilado, respaldos, actualizaciones de seguridad, cambios de contenido (1 h, 3 h y 6 h al mes según plan) y tiempo de respuesta. Los servicios de terceros del cliente (dominio, planes de hosting y base de datos) se cobran aparte o van en cuentas del cliente.

## 6. Cómo implementarlo

Haz un commit por fase. Al final de cada una: `npm run lint && npm run build`.

1. **Base.** Arreglos 1, 8 y 9 de la sección 2. Tokens y fuentes en `globals.css` sin afectar los CSS de los demos.
2. **Estructura.** Diccionarios nuevos en `en.json` y `es.json` (mismas claves, con tipos; quita los `dict: any`). Componentes en `src/components/sections/`. Navegación y pie nuevos con selector de idioma visible.
3. **Compositor.** `src/components/composer/` (cliente), con las plantillas de muestra como datos. CSS para la superposición; sin librerías de animación.
4. **Trabajo y casos.** Sigue leyendo `projects` de Supabase. El texto largo de los casos va en `src/content/work/`. Genera capturas reales de los demos con Playwright y guárdalas en `public/work/`.
5. **Precios, proceso, sobre mí, preguntas, privacidad.**
6. **Contacto.** La tabla `messages` solo tiene `name`, `email`, `message`: agrega negocio, giro y presupuesto como líneas al inicio de `message`, sin cambiar el esquema. Valida en el servidor (longitudes, formato de correo) y agrega un campo trampa contra bots. Mueve `submitContactForm` fuera de las acciones del admin.
7. **Admin.** No cambies su diseño. Aplica lo que indique `NOTAS-PRIVADAS.md` sobre el panel.
8. **SEO.** `metadata` por idioma, `hreflang`, imagen Open Graph, sitemap completo, datos estructurados `ProfessionalService`.
9. **Calidad y entrega.**

## 7. Criterios de aceptación

- [ ] `README.md` sin cambios.
- [ ] `npm run lint` y `npm run build` sin errores nuevos.
- [ ] `/en`, `/es`, los 3 demos, `/admin/login`, `/robots.txt`, `/sitemap.xml` y `/site.webmanifest` responden sin error.
- [ ] Capturas con Playwright a 390, 820 y 1440 px en ambos idiomas, revisadas una por una, sin desbordes.
- [ ] Teclado completo, foco visible, contraste AA, movimiento reducido respetado.
- [ ] Lighthouse móvil: rendimiento ≥ 90, accesibilidad ≥ 95, SEO ≥ 95.
- [ ] El compositor no hace peticiones de red.
- [ ] No envíes mensajes de prueba a la base de producción; prueba el formulario simulando la acción del servidor.
- [ ] Todo en commits locales en `rediseno`, sin push.
- [ ] Deja `docs/ENTREGA.md` con qué se hizo, capturas, decisiones tomadas y pendientes de Ricardo.

## 8. Decisiones tomadas por recomendación (Ricardo puede cambiarlas)

Tema claro; azul cobalto; tuteo en español; precios visibles; sin modo oscuro por ahora; sin analítica adicional a la de Vercel; un solo detalle escondido.

## 9. Pendientes de Ricardo (no bloquean la implementación)

- Vercel: el plan Hobby es solo para uso personal o no comercial ([términos, sección 4](https://vercel.com/terms)). Antes de vender desde el sitio, pasar a Pro.
- Supabase: los proyectos gratuitos se pausan tras una semana de poca actividad ([documentación](https://supabase.com/kb/faqs/platform/free-project-pausing)). Considerar Pro para este y para sitios de clientes.
- Confirmar que `hello@ricardonieblas.com` recibe correo y cuál es el WhatsApp correcto.
- Permiso de Bastet Cat Café para aparecer como caso.
- Despublicar el testimonio de prueba desde `/admin`.
- Crear enlace de agenda si quiere llamadas.
- Revisar precios.

### Ideas para conseguir clientes, fuera del código

- Elegir dos giros locales (por ejemplo cafés y barberías, donde ya hay demos) y enviar a cada negocio su muestra hecha con el compositor.
- Perfil de Google Business en Tijuana con el sitio enlazado.
- Pedir a cada cliente entregado un testimonio y una recomendación.
