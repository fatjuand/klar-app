# Arquitectura de Klar — Documento para Aprendizaje

## ¿Qué es este documento?
Guía técnica del stack de Klar para que entiendas cómo funciona todo y puedas hacer cambios o crear proyectos similares.

---

## Vista General

```
┌─────────────────────────────────────────────────┐
│                   USUARIO                        │
│            (Browser / PWA mobile)                │
└─────────────────┬───────────────────────────────┘
                  │ HTTPS
┌─────────────────▼───────────────────────────────┐
│              VERCEL (Frontend)                    │
│                                                  │
│  ┌─────────────────────────────────────────┐    │
│  │  Next.js 14 (App Router)                 │    │
│  │  - 15 páginas estáticas/dinámicas        │    │
│  │  - 3 API Routes (serverless functions)   │    │
│  │  - Middleware (auth session)             │    │
│  └─────────────────────────────────────────┘    │
│                                                  │
│  API Routes:                                     │
│  /api/anabin/search    → búsqueda universidades │
│  /api/anabin/countries → países disponibles     │
│  /api/validate-diploma → OpenAI Vision + Anabin │
└─────────────────┬───────────────────────────────┘
                  │
     ┌────────────┼──────────────┐
     │            │              │
     ▼            ▼              ▼
┌─────────┐ ┌─────────┐ ┌────────────┐
│ Supabase│ │ OpenAI  │ │ Datos JSON │
│  Auth   │ │ API     │ │ (locales)  │
│  + DB   │ │ Vision  │ │ fallback   │
└─────────┘ └─────────┘ └────────────┘
```

---

## Stack Tecnológico

### Frontend (lo que corre en el browser)
| Tecnología | Versión | Para qué |
|-----------|---------|----------|
| **Next.js** | 14.2 | Framework React con SSR, routing, API routes |
| **React** | 18.3 | UI components |
| **TypeScript** | 5.5 | Tipado estático (menos bugs) |
| **Tailwind CSS** | 3.4 | Estilos utility-first (clases directo en HTML) |
| **Supabase SSR** | 0.12 | Auth en server + client |

### Backend (serverless en Vercel)
| Tecnología | Para qué |
|-----------|----------|
| **Vercel API Routes** | Funciones serverless (se ejecutan bajo demanda) |
| **OpenAI API** | GPT-4o-mini Vision para analizar fotos de diplomas |
| **JSON estático** | Base de datos de universidades Anabin (93 unis) |

### Backend Python (Railway — desactivado)
| Tecnología | Versión | Para qué |
|-----------|---------|----------|
| **FastAPI** | 0.115 | API REST en Python |
| **Pydantic** | 2.10 | Validación de datos |
| **Uvicorn** | 0.34 | Servidor ASGI |

> El backend Python está desactivado. Todo corre en Vercel ahora. Se mantiene el código por si se necesita a futuro.

### Servicios Externos
| Servicio | Plan | Para qué |
|---------|------|----------|
| **Vercel** | Hobby (gratis) | Hosting frontend + serverless |
| **Supabase** | Free tier | Auth (login/registro) + PostgreSQL + RLS |
| **OpenAI** | Pay-as-you-go | Vision API para validar diplomas |
| **GitHub** | Free | Repositorio + auto-deploy |

---

## Estructura de Carpetas

```
frontend/
├── src/
│   ├── app/                    ← Páginas (App Router de Next.js)
│   │   ├── page.tsx           ← Landing "/"
│   │   ├── layout.tsx         ← Layout global (navbar, fonts)
│   │   ├── visa-selector/     ← /visa-selector
│   │   ├── roadmap/           ← /roadmap (hoja de ruta)
│   │   ├── checklist/         ← /checklist (documentos)
│   │   ├── finance/           ← /finance (plan financiero)
│   │   ├── timeline/          ← /timeline (cuenta regresiva)
│   │   ├── faq/               ← /faq
│   │   ├── empleo/            ← /empleo (búsqueda trabajo)
│   │   ├── citas/             ← /citas (alertas embajada)
│   │   ├── anabin/            ← /anabin (buscador universidades)
│   │   ├── validar-diploma/   ← /validar-diploma (IA)
│   │   ├── auth/              ← /auth (login/registro)
│   │   ├── profile/           ← /profile (mi proceso)
│   │   ├── pricing/           ← /pricing (planes)
│   │   ├── sobre/             ← /sobre (about)
│   │   └── api/               ← API Routes (serverless)
│   │       ├── anabin/search/
│   │       ├── anabin/countries/
│   │       └── validate-diploma/
│   │
│   ├── components/            ← Componentes reutilizables
│   │   ├── Navbar.tsx         ← Navegación global
│   │   ├── Skeleton.tsx       ← Loading states
│   │   ├── ProgressBanner.tsx ← Banner de progreso
│   │   └── MotivationCard.tsx ← Mensajes motivacionales
│   │
│   ├── hooks/                 ← Custom hooks
│   │   ├── useAuth.ts        ← Login/logout/sesión
│   │   ├── useProgress.ts    ← Progreso roadmap/checklist
│   │   └── useLocalStorage.ts ← Persistencia local
│   │
│   ├── services/              ← Lógica de negocio
│   │   ├── api.ts            ← Cliente API + fallback offline
│   │   ├── progress.ts       ← Sync con Supabase
│   │   └── citas.ts          ← Reportes de citas
│   │
│   ├── lib/supabase/          ← Configuración Supabase
│   │   ├── client.ts         ← Browser client
│   │   ├── server.ts         ← Server client
│   │   └── middleware.ts     ← Session refresh
│   │
│   ├── data/                  ← Datos estáticos
│   │   ├── anabin/           ← 93 universidades (6 países)
│   │   └── fallback/         ← Datos offline (roadmap, FAQ, etc.)
│   │
│   └── styles/globals.css     ← Tailwind base + custom CSS
│
├── tailwind.config.js         ← Paleta de colores + tema
├── next.config.js             ← Rewrites (solo dev)
├── vercel.json                ← Config deploy
└── package.json               ← Dependencias
```

---

## Conceptos Clave

### 1. App Router (Next.js 14)
Cada carpeta dentro de `src/app/` es una ruta automática:
- `app/roadmap/page.tsx` → URL `/roadmap`
- `app/api/anabin/search/route.ts` → API endpoint `/api/anabin/search`

El archivo se llama `page.tsx` para páginas y `route.ts` para API routes.

### 2. Server Components vs Client Components
- **Sin `'use client'`** = Server Component (se renderiza en el servidor, más rápido)
- **Con `'use client'`** = Client Component (se renderiza en el browser, tiene interactividad)

Regla: usa `'use client'` solo cuando necesites `useState`, `useEffect`, o event handlers.

### 3. Patrón Offline-First
```
Usuario pide datos
  → ¿OFFLINE_MODE activado?
    SÍ → retorna datos de /data/fallback/ (instantáneo)
    NO → intenta backend → si falla → fallback
```
Esto hace que la app funcione sin internet o con backend caído.

### 4. Auth con Supabase
```
Browser → useAuth() hook
  → createClient() → conecta a Supabase
  → signInWithPassword / signUp / signInWithOAuth
  → Supabase retorna session token
  → Middleware refresca token en cada request
```

### 5. Persistencia de Progreso
```
Siempre: localStorage (funciona offline)
Si hay login: sync a Supabase PostgreSQL (funciona multi-dispositivo)
Merge: al loguearse, si cloud tiene datos y local está vacío → usar cloud
```

### 6. Tailwind CSS — cómo funciona
En vez de escribir CSS separado:
```css
/* viejo */
.button { background: orange; padding: 16px; border-radius: 12px; }
```
Escribes clases directamente:
```html
<!-- tailwind -->
<button class="bg-klar-orange px-4 py-3 rounded-klar">
```
Los colores custom están en `tailwind.config.js`:
- `klar-blue` = navy oscuro (texto)
- `klar-orange` = naranja (botones)
- `klar-sand` = verde menta (bordes)
- `klar-gray-bg` = menta ultra suave (fondos)

---

## Flujos Principales

### Flujo: Validar Diploma
```
1. Usuario sube foto (.jpg/.png)
2. Frontend convierte a base64
3. POST /api/validate-diploma { image_base64 }
4. Vercel serverless → OpenAI Vision API
   - Prompt: "extrae universidad, programa, fecha"
   - Respuesta: { university_name, program, country }
5. Busca university_name en /data/anabin/*.json
6. Retorna match + status (H+, H+/-, H-)
7. Frontend muestra resultado
```

### Flujo: Selector de Visa
```
1. Usuario responde 8 preguntas
2. Frontend calcula puntos localmente (client-side)
   - Título reconocido: +4
   - Experiencia 5+ años: +3
   - Alemán B1+: +2
   - Inglés B2+: +1
   - Edad <35: +2 / 35-40: +1
   - Estadía previa: +1
3. Si puntos >= 6 → elegible Chancenkarte
4. Muestra recomendación + alternativas
```

### Flujo: Auth + Progreso
```
1. /auth → registro con email + password
2. Supabase crea usuario → retorna session
3. useAuth() detecta sesión → navbar muestra "Mi Proceso"
4. Al marcar pasos en roadmap:
   - Guarda en localStorage (inmediato)
   - Sync a Supabase user_progress (background)
5. Al loguearse en otro dispositivo → merge datos cloud
```

---

## Cómo Hacer Cambios Comunes

### Agregar una página nueva
1. Crear carpeta `frontend/src/app/mi-pagina/`
2. Crear `page.tsx` dentro
3. Listo — Next.js la detecta automáticamente en `/mi-pagina`

### Agregar una universidad a Anabin
1. Editar el JSON del país en `frontend/src/data/anabin/`
2. Agregar objeto con `name`, `city`, `status`, `status_label`, `notes`
3. Push → Vercel rebuilds → disponible

### Cambiar colores
1. Editar `frontend/tailwind.config.js` → sección `colors.klar`
2. Todos los componentes que usan `text-klar-blue`, `bg-klar-sand`, etc. se actualizan automáticamente

### Agregar una variable de entorno
1. Vercel Dashboard → Settings → Environment Variables
2. Agregar key + value
3. Redeploy para que tome efecto

---

## Deploy

```
git push origin main
  → GitHub recibe el push
  → Vercel detecta el cambio (webhook)
  → Vercel ejecuta `npm run build` (next build)
  → Genera páginas estáticas + serverless functions
  → Despliega en CDN global (~1-2 min)
  → Disponible en klar-app-tawny.vercel.app
```

No hay pasos manuales. Push = deploy automático.

---

## Seguridad

| Qué | Cómo |
|-----|------|
| Secrets (API keys) | Variables de entorno en Vercel (nunca en código) |
| Auth tokens | HttpOnly cookies (Supabase SSR) |
| Base de datos | RLS (Row Level Security) — cada usuario solo ve su data |
| CORS | Configurado solo para dominios propios |
| Input validation | Pydantic (backend) + TypeScript (frontend) |

---

## Costos Mensuales (actual)

| Servicio | Costo |
|---------|-------|
| Vercel Hobby | $0 |
| Supabase Free | $0 |
| OpenAI (validate-diploma) | ~$0.01 por validación |
| GitHub Free | $0 |
| Dominio (si compras klar.co) | ~$15/año |
| **Total** | **~$0/mes** (excepto uso de OpenAI) |

---

## Para Aprender Más

| Tema | Recurso |
|------|---------|
| Next.js | nextjs.org/docs |
| React | react.dev |
| TypeScript | typescriptlang.org |
| Tailwind | tailwindcss.com/docs |
| Supabase | supabase.com/docs |
| Vercel Deploy | vercel.com/docs |
