# Landa — Estrategia de Idiomas

## La Pregunta

¿En qué idiomas lanzamos Landa?

---

## Análisis del Público

| Público | Idioma | Prioridad | Tamaño de mercado |
|---------|--------|-----------|-------------------|
| Latinos rumbo a Alemania (Colombia, México, Perú, Chile, Argentina, Ecuador) | Español | 🔴 MÁXIMA | Enorme — millones de hispanohablantes quieren migrar |
| Brasileños rumbo a Alemania | Portugués | 🟡 MEDIA | Grande — Brasil es top 5 en migración a Alemania |
| Indios, pakistaníes, filipinos rumbo a Alemania | Inglés | 🟡 MEDIA | Muy grande — mayor volumen global de migrantes |
| Personas ya en Alemania (trámites post-llegada) | Alemán | 🟢 BAJA para MVP | Útil después, pero al inicio están aprendiendo alemán |

---

## Decisión

| Versión | Idiomas | Razón |
|---------|---------|-------|
| **v1.0 (MVP)** | **Español** | Tu público inicial son latinos. Es tu comunidad. Validación rápida. |
| **v1.5** | + **Inglés** | Abre el mercado global (India, Pakistán, Filipinas, África anglófona) |
| **v2.0** | + **Portugués** + **Francés** | Brasil + África francófona (Senegal, Camerún, Costa de Marfil) |
| **v2.5** | + **Alemán** | Trámites post-llegada + confianza local |
| **v3.0** | + **Árabe** (RTL) + **Turco** + **Hindi** | Comunidades más grandes en Alemania (sirios, turcos, indios) |

### Idiomas totales: 8

| # | Idioma | Código | Dirección | Mercado |
|---|--------|--------|-----------|---------|
| 1 | Español | es | LTR | Latinoamérica (Colombia, México, Perú, Chile, Argentina, Ecuador) |
| 2 | Inglés | en | LTR | India, Pakistán, Filipinas, Nigeria, global |
| 3 | Portugués | pt | LTR | Brasil |
| 4 | Francés | fr | LTR | Senegal, Camerún, Costa de Marfil, Congo, Marruecos |
| 5 | Alemán | de | LTR | Usuarios ya en Alemania, trámites post-llegada |
| 6 | Árabe | ar | RTL ← | Siria, Irak, Marruecos, Egipto |
| 7 | Turco | tr | LTR | Turquía (comunidad más grande en Alemania) |
| 8 | Hindi | hi | LTR | India (top en Chancenkarte) |

---

## Implementación Técnica (i18n — internacionalización)

### Desde el día 1, el código está PREPARADO para múltiples idiomas

Aunque el MVP solo tenga español, la arquitectura permite agregar idiomas sin cambiar código:

```
// MAL — hardcoded (hay que reescribir para otro idioma)
<h1>Migra a Alemania sin sorpresas</h1>
<p>Cada paso, bien hecho.</p>

// BIEN — con i18n (solo agregas un archivo para nuevo idioma)
<h1>{t('landing.title')}</h1>
<p>{t('landing.subtitle')}</p>
```

### Estructura de archivos de traducción:

```
landa/
├── locales/
│   ├── es/                          # Español (MVP)
│   │   ├── common.json             # Textos generales (botones, menú)
│   │   ├── landing.json            # Landing page
│   │   ├── visa_selector.json      # Selector de visa
│   │   ├── roadmap.json            # Roadmap
│   │   ├── checklists.json         # Checklists
│   │   ├── faq.json                # FAQ
│   │   └── finance.json            # Módulo financiero
│   ├── en/                          # Inglés (v1.5)
│   │   ├── common.json
│   │   ├── landing.json
│   │   └── ...
│   └── pt/                          # Portugués (v2.0)
│       ├── common.json
│       └── ...
```

### Ejemplo de archivo de traducción:

```json
// locales/es/landing.json
{
  "title": "Migra a Alemania sin sorpresas",
  "subtitle": "Cada paso, bien hecho.",
  "cta_button": "Descubrir mi visa ideal — Gratis",
  "pain_points": {
    "photo": "\"Llegué sin la foto y me devolvieron\"",
    "money": "\"Bloqueé 11.000€ antes de tener cita — 3 meses muertos\"",
    "advisor": "\"Pagué 600€ a un asesor que no me dijo todo\""
  }
}

// locales/en/landing.json
{
  "title": "Move to Germany without surprises",
  "subtitle": "Every step, done right.",
  "cta_button": "Find my ideal visa — Free",
  "pain_points": {
    "photo": "\"I showed up without the photo and got turned away\"",
    "money": "\"I blocked €11,000 before getting an appointment — 3 months wasted\"",
    "advisor": "\"I paid €600 to an advisor who didn't tell me everything\""
  }
}
```

---

## Contenido de Base de Datos (multi-idioma)

Los datos dinámicos (FAQ, pasos, tips) también soportan múltiples idiomas:

```
FAQ
├── id
├── country_id
├── visa_type_id
├── translations (JSON)
│   ├── es: { question: "¿Cuándo abro la cuenta?", answer: "..." }
│   ├── en: { question: "When should I open the account?", answer: "..." }
│   └── pt: { question: "Quando devo abrir a conta?", answer: "..." }
└── category
```

---

## ¿Quién traduce?

| Opción | Costo | Calidad | Para cuándo |
|--------|-------|---------|-------------|
| Tú mismo (español → inglés) | €0 | Media | MVP → v1.5 |
| IA (ChatGPT/Claude traduce) + tú revisas | €0 | Alta (con revisión) | v1.5 |
| Traductor profesional | €0.05-0.10/palabra | Máxima | Cuando haya ingresos |
| Comunidad (usuarios voluntarios) | €0 | Variable | Cuando haya comunidad |

**Recomendación:** IA traduce + tú revisas para v1.5. Es rápido, gratis, y con revisión humana queda bien.

---

## Detección automática de idioma

Cuando el usuario entra a Landa:
1. Detectar idioma del navegador/dispositivo
2. Si es español → mostrar en español
3. Si es otro → mostrar en inglés (fallback universal)
4. El usuario puede cambiar idioma manualmente en cualquier momento
5. Se guarda su preferencia

---

## Lo que TÚ haces como CEO

| Versión | Tu esfuerzo |
|---------|-------------|
| MVP (solo español) | Cero — todo está en español nativo |
| v1.5 (agregar inglés) | Revisar traducciones generadas por IA (~2-3 horas total) |
| v2.0 (agregar portugués) | Buscar un reviewer brasileño o usar IA + revisor |

---

## Resumen

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  MVP: Solo español (tu comunidad latina)                    │
│  Código: preparado para multi-idioma desde el día 1         │
│  Agregar idioma nuevo: solo crear archivos de traducción    │
│  Esfuerzo por idioma nuevo: ~3 horas con IA + revisión      │
│                                                             │
│  No retrasamos el MVP por esto — pero tampoco nos cerramos  │
│  puertas. La arquitectura está lista.                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```
