# Landa — Diseño UI/UX

## Principio de Diseño

> Landa transmite UNA cosa: SEGURIDAD.
> "Si sigues estos pasos, lo vas a lograr."
> 
> No somos dramáticos. No somos motivacionales exagerados.
> No somos un coach que grita "¡TÚ PUEDES!" cada 5 segundos.
>
> Somos el amigo que ya pasó por esto, que te dice con calma:
> "Tranquilo. Haz esto, luego esto, luego esto. Así funciona. Así se cumple."
>
> El tono es RESPETUOSO con el proceso (es serio, es importante),
> pero SEGURO de que se puede lograr si se hace bien.
> Sin dramas. Sin exageraciones. Sin falsas promesas.
> Solo claridad, orden, y la certeza de que vas por buen camino.

---

## Personalidad Visual

| Atributo | Qué significa en diseño |
|----------|------------------------|
| **Seguro** | El usuario siente que si sigue los pasos, lo logra. Sin dudas. |
| **Respetuoso** | No exagera, no dramatiza. Trata al usuario como adulto. |
| **Claro** | Un solo camino visible. Sin ruido, sin distracciones. |
| **Confiable** | Cada dato tiene fuente. Cada paso está verificado. |
| **Sobrio** | No es un coach motivacional. No grita. Habla con calma y certeza. |

---

## Paleta de Colores

### Colores principales

| Color | Hex | Uso | Significado |
|-------|-----|-----|------------|
| **Azul profundo** | `#1B2B5E` | Texto principal, headers, navbar | Confianza, profesionalismo, Alemania |
| **Naranja cálido** | `#F27127` | CTAs, botones primarios, highlights | Energía, acción, calidez latina |
| **Blanco** | `#FFFFFF` | Fondo principal | Limpieza, claridad |
| **Gris suave** | `#F5F7FA` | Fondo secundario, cards | Descanso visual |
| **Gris texto** | `#6B7280` | Texto secundario, descripciones | Legibilidad sin peso |

### Colores de estado

| Color | Hex | Uso |
|-------|-----|-----|
| **Verde éxito** | `#10B981` | Pasos completados, validaciones OK, "estás listo" |
| **Amarillo warning** | `#F59E0B` | Alertas suaves, tips, "revisa esto" |
| **Rojo crítico** | `#EF4444` | Errores, items faltantes críticos, "⚠️ sin esto te devuelven" |
| **Azul info** | `#3B82F6` | Links, información adicional, fuentes |

### Por qué estos colores:
- **Azul profundo** → genera confianza (bancos, seguros, gobierno alemán usa azul)
- **Naranja cálido** → energía latina, acción, diferencia de los competidores fríos/corporativos
- **Combinación** → serio pero accesible. No es un gobierno, no es un juego. Es un aliado confiable.

---

## Tipografía

| Nivel | Fuente | Peso | Tamaño | Uso |
|-------|--------|------|--------|-----|
| Headings (H1) | **Inter** | Bold (700) | 32px | Títulos de sección |
| Headings (H2) | Inter | Semi-bold (600) | 24px | Sub-títulos |
| Headings (H3) | Inter | Semi-bold (600) | 20px | Cards, items |
| Body | Inter | Regular (400) | 16px | Texto general |
| Small | Inter | Regular (400) | 14px | Descripciones, metadata |
| Caption | Inter | Medium (500) | 12px | Labels, badges, fechas |

**¿Por qué Inter?**
- Gratis (Google Fonts)
- Diseñada para pantallas
- Excelente legibilidad en todos los tamaños
- Soporta TODOS los alfabetos que necesitamos (latino, cirílico, árabe, hindi)
- La usan: GitHub, Figma, Linear — apps de referencia en UX

---

## Componentes UI

### Cards (tarjetas)

```
┌─────────────────────────────────────────────┐
│                                             │
│  📄 Título del paso                         │
│                                             │
│  Descripción breve de qué se trata          │
│  este paso y qué necesitas hacer.           │
│                                             │
│  ⏱️ Estimado: 3-5 días                      │
│                                             │
│  [Ver detalle →]                            │
│                                             │
└─────────────────────────────────────────────┘

Estilo:
- Fondo: blanco
- Borde: 1px #E5E7EB
- Border-radius: 12px
- Shadow: suave (0 2px 8px rgba(0,0,0,0.05))
- Padding: 24px
- Hover: shadow más pronunciada + translate Y -2px
```

### Botones

```
[Botón Primario]     → Fondo naranja (#F27127), texto blanco, bold
                       Border-radius: 8px, padding: 12px 24px
                       Hover: naranja más oscuro

[Botón Secundario]   → Borde azul (#1B2B5E), fondo transparente, texto azul
                       Hover: fondo azul suave

[Botón Ghost]        → Sin borde, texto azul, underline en hover
```

### Checklist Item

```
┌─────────────────────────────────────────────────┐
│ ☐  Foto biométrica 3.5x4.5cm                   │
│    Fondo blanco, sin lentes, reciente (<6 meses)│
│    ⚠️ CRÍTICO — sin esto te devuelven           │
│    [Ver ejemplo correcto →]                     │
└─────────────────────────────────────────────────┘

Cuando se marca:
┌─────────────────────────────────────────────────┐
│ ✅  Foto biométrica 3.5x4.5cm          ✓ Listo │
│    ──────── (texto con opacity 0.6) ──────────  │
└─────────────────────────────────────────────────┘
```

### Progress Bar (barra de progreso)

```
Tu progreso: Chancenkarte

████████████░░░░░░░░░  60% completado (6/10 pasos)

Paso actual: Agendar cita en la embajada
```

### Alert / Warning Banner

```
┌─ ⚠️ ─────────────────────────────────────────────┐
│                                                   │
│  Hay DOS listas de documentos.                    │
│  Necesitas AMBAS completas para tu cita.          │
│                                                   │
│  [Ver Lista A (Portal de Citas)]                  │
│  [Ver Lista B (Expediente Migratorio)]            │
│                                                   │
└───────────────────────────────────────────────────┘

Fondo: #FEF3C7 (amarillo suave)
Borde izquierdo: 4px #F59E0B
Border-radius: 8px
```

### Success State (cuando completa algo)

```
┌─────────────────────────────────────────────────┐
│                                                 │
│  🎉                                             │
│                                                 │
│  ¡Checklist completa!                           │
│  Tienes todos los documentos para tu cita.      │
│  Ve tranquilo — estás preparado.                │
│                                                 │
│  "Cada paso, bien hecho." ✓                     │
│                                                 │
└─────────────────────────────────────────────────┘

Fondo: #ECFDF5 (verde suave)
Borde: 1px #10B981
Icono animado (confetti sutil)
```

---

## Layout Principal

### Navegación (Sidebar en web, Tab bar en móvil)

**Web (desktop):**
```
┌──────────┬──────────────────────────────────────────┐
│          │                                          │
│  [Logo]  │  Contenido principal                     │
│          │                                          │
│  🧭 Mi Visa│                                        │
│  🗺️ Roadmap│                                        │
│  ✅ Checks │                                        │
│  💰 Finanzas│                                       │
│  ❓ FAQ     │                                       │
│  📊 Informes│                                       │
│  📁 Docs    │                                       │
│  🔔 Alertas │                                       │
│          │                                          │
│  ─────── │                                          │
│  ⚙️ Config │                                        │
│  👤 Perfil │                                        │
│          │                                          │
└──────────┴──────────────────────────────────────────┘
```

**Móvil (tab bar inferior):**
```
┌─────────────────────────────────────────────┐
│                                             │
│  [Contenido principal — una pantalla]       │
│                                             │
│                                             │
│                                             │
├─────────────────────────────────────────────┤
│  🗺️      ✅      💰      ❓      👤        │
│ Roadmap  Checks  Finanzas  FAQ   Perfil    │
└─────────────────────────────────────────────┘
```

---

## Pantallas Principales

### 1. Landing Page (primer contacto)

```
┌─────────────────────────────────────────────────────────────┐
│  [Logo Landa]                    [Idioma ▼] [Entrar]        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│        Migra a Alemania sin sorpresas.                      │
│        Cada paso, bien hecho.                               │
│                                                             │
│        [Ilustración: persona con maleta                     │
│         mirando un camino claro con checkmarks]             │
│                                                             │
│        [🚀 Descubrir mi visa ideal — Gratis]                │
│                                                             │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  Lo que te evitas con Landa:                                │
│                                                             │
│  ❌ "Llegué sin la foto"     → ✅ Checklist que no olvida nada │
│  ❌ "Bloqueé dinero muy temprano" → ✅ Timeline inteligente │
│  ❌ "Pagué €600 a un asesor"  → ✅ Todo por €14.99/mes    │
│                                                             │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  [Screenshots de la app: selector, roadmap, checklist]      │
│                                                             │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  "Ojalá hubiera tenido esto hace 6 meses."                 │
│  — Desarrollador colombiano, proceso Chancenkarte           │
│                                                             │
│  [🚀 Empezar gratis]                                        │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 2. Selector de Visa

```
┌─────────────────────────────────────────────────────────────┐
│  🧭 Encontremos tu visa ideal                               │
│                                                             │
│  Pregunta 3 de 10                                           │
│  ████████░░░░░░░░░░░  30%                                   │
│                                                             │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  ¿Cuántos años de experiencia laboral tienes               │
│   en tu campo profesional?                                  │
│                                                             │
│  ┌─────────────────────────────┐                            │
│  │  ○  Menos de 2 años         │                            │
│  ├─────────────────────────────┤                            │
│  │  ○  2 a 5 años              │  ← más puntos Chancenkarte│
│  ├─────────────────────────────┤                            │
│  │  ○  Más de 5 años           │  ← máximo puntaje         │
│  └─────────────────────────────┘                            │
│                                                             │
│  💡 La experiencia suma puntos para la Chancenkarte.        │
│     Con 5+ años, ya tienes 3 puntos solo por esto.         │
│                                                             │
│  [← Anterior]                        [Siguiente →]         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 3. Resultado del Selector

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  🎯 Tu visa recomendada:                                    │
│                                                             │
│  ┌─ RECOMENDADA ────────────────────────────────────────┐   │
│  │                                                      │   │
│  │  Chancenkarte (Tarjeta de Oportunidades)             │   │
│  │                                                      │   │
│  │  Tu puntaje: 8/6 puntos ✅ (necesitas mínimo 6)      │   │
│  │                                                      │   │
│  │  • Título universitario: +3 pts                      │   │
│  │  • Experiencia 5+ años: +3 pts                       │   │
│  │  • Alemán A1: +1 pt                                  │   │
│  │  • Edad <35: +1 pt                                   │   │
│  │                                                      │   │
│  │  ⏱️ Tiempo estimado del proceso: 4-6 meses            │   │
│  │  💰 Costo total estimado: ~€14,500                   │   │
│  │                                                      │   │
│  │  [🗺️ Ver mi roadmap completo →]                       │   │
│  │                                                      │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                             │
│  Otras opciones que podrías considerar:                     │
│  ┌──────────────┐  ┌──────────────┐                        │
│  │ EU Blue Card │  │ Work Visa    │                        │
│  │ (si consigues│  │ (si ya tienes│                        │
│  │  oferta)     │  │  oferta)     │                        │
│  └──────────────┘  └──────────────┘                        │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 4. Roadmap

```
┌─────────────────────────────────────────────────────────────┐
│  🗺️ Tu Roadmap — Chancenkarte                               │
│                                                             │
│  Progreso total: ████████░░░░  60% (6/10)                   │
│                                                             │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  ✅ 1. Verificar elegibilidad ─────── completado            │
│  │                                                          │
│  ✅ 2. Reunir documentos base ─────── completado            │
│  │                                                          │
│  ✅ 3. Abrir cuenta bloqueada ─────── completado            │
│  │                                                          │
│  🔵 4. Agendar cita embajada ──────── EN PROGRESO          │
│  │   ⚠️ Disponibilidad: ~6 semanas de espera               │
│  │                                                          │
│  ○ 5. Preparar carpeta de cita                              │
│  │   🔒 Requiere completar paso 4                           │
│  │                                                          │
│  ○ 6. Asistir a la cita                                     │
│  │                                                          │
│  ○ 7. Esperar resolución                                    │
│  │                                                          │
│  ○ 8. Preparar viaje                                        │
│  │                                                          │
│  ○ 9. Primeros días en Alemania                             │
│  │                                                          │
│  ○ 10. Trámites post-llegada                                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Estilo de Ilustraciones

**NO usar:** fotos de stock genéricas (gente sonriendo en oficina).
**SÍ usar:** Ilustraciones flat/semi-flat con personas diversas haciendo cosas reales:
- Persona con maleta mirando un avión
- Persona organizando documentos en una mesa
- Persona celebrando con pasaporte en mano
- Mapa con ruta de un país a Alemania

**Estilo:** Similar a Notion, Linear, Stripe — limpio, moderno, profesional pero humano.

**Tono visual:** Personas diversas, trabajadoras, con determinación en la mirada. No selfies de vacaciones. Gente en bibliotecas estudiando, organizando documentos, llegando al aeropuerto con una maleta y un sueño. Personas que se esfuerzan por integrarse: aprendiendo alemán, preparando su CV, investigando. Landa celebra ese esfuerzo — no el destino, sino el camino.

**Lo que el diseño transmite:**
- Tranquilidad: "Vas bien, todo está bajo control"
- Seguridad: "Tu información es correcta y verificada"
- Respeto: "Sabemos el sacrificio que estás haciendo"
- Trabajo bien hecho: "Cada paso que completas es un logro real"
- Integración: "No vas a sobrevivir — vas a pertenecer"

**Herramientas para ilustraciones:**
- unDraw (gratis, personalizable por color)
- Humaaans (gratis, personajes diversos)
- Blush.design (personajes customizables)

---

## Micro-interacciones (lo que hace la app se sienta VIVA)

| Momento | Animación |
|---------|-----------|
| Marcar checklist item | Checkbox se anima (bounce) + barra de progreso crece suavemente |
| Completar un paso | Confetti sutil + mensaje motivacional |
| Warning aparece | Slide-in desde la derecha con vibración suave (móvil) |
| Cambiar entre pestañas | Transición smooth (fade + slide) |
| Cargar contenido | Skeleton screens (no pantalla blanca) |
| Pull to refresh (móvil) | Animación del logo Landa |
| Error | Shake suave del campo + mensaje en rojo |

---

## Responsive Design (se ve bien en TODO)

| Dispositivo | Adaptación |
|-------------|-----------|
| Desktop (>1024px) | Sidebar fija + contenido amplio |
| Tablet (768-1024px) | Sidebar colapsable + contenido ajustado |
| Móvil (< 768px) | Tab bar inferior + contenido full-width |
| Móvil pequeño (<375px) | Todo funcional, textos ajustados |

---

## Modo Oscuro (Dark Mode)

| Elemento | Light Mode | Dark Mode |
|----------|-----------|-----------|
| Fondo | #FFFFFF | #0F172A |
| Fondo cards | #FFFFFF | #1E293B |
| Texto principal | #1B2B5E | #F1F5F9 |
| Texto secundario | #6B7280 | #94A3B8 |
| Naranja CTA | #F27127 | #F27127 (se mantiene) |
| Bordes | #E5E7EB | #334155 |

El usuario elige su preferencia o se adapta al sistema operativo.

---

## Accesibilidad Visual

| Requisito | Implementación |
|-----------|---------------|
| Contraste texto/fondo | Mínimo 4.5:1 (WCAG AA) |
| Tamaño mínimo de toque | 44x44px (Apple HIG) |
| No depender solo de color | Icons + texto siempre acompañan al color |
| Texto escalable | Funciona con zoom hasta 200% |
| Focus visible | Outline azul en navegación con teclado |

---

## Herramientas de Diseño

| Herramienta | Para qué | Costo |
|-------------|----------|-------|
| **Figma** | Diseñar wireframes y mockups | Gratis (para 1 persona) |
| **Tailwind CSS** | Implementar el diseño en código rápido | Gratis |
| **Radix UI / shadcn/ui** | Componentes accesibles pre-hechos | Gratis |
| **Framer Motion** | Animaciones en React | Gratis |
| **unDraw** | Ilustraciones personalizables | Gratis |

---

## Resumen para el CEO

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  IDENTIDAD VISUAL DE LANDA:                                 │
│                                                             │
│  • Azul profundo (confianza) + Naranja cálido (acción)     │
│  • Tipografía Inter (limpia, global, gratis)                │
│  • Bordes redondeados, sombras suaves, mucho espacio        │
│  • Ilustraciones humanas, no fotos de stock                 │
│  • Micro-animaciones que celebran el progreso               │
│  • Dark mode disponible                                     │
│  • Se ve profesional como Stripe, pero cálida como Duolingo │
│                                                             │
│  SENSACIÓN: "Esta app sabe lo que hace y me quiere ayudar." │
│                                                             │
│  HERRAMIENTAS: Todo gratis (Figma + Tailwind + shadcn/ui)   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```
