# Landa — Arquitectura Técnica

## Visión General

```
┌─────────────────────────────────────────────────────┐
│                   FRONTEND                           │
│   Next.js (Web) + React Native/Expo (Móvil futuro)  │
│   - UI amigable, gráficas, checklists interactivas  │
└──────────────────────┬──────────────────────────────┘
                       │ REST API (JSON)
┌──────────────────────▼──────────────────────────────┐
│                   BACKEND                            │
│              Python + FastAPI                        │
│                                                     │
│  ┌─────────┐ ┌─────────┐ ┌──────────┐ ┌─────────┐  │
│  │  Visa   │ │Roadmap  │ │ Finance  │ │   FAQ   │  │
│  │Selector │ │ Engine  │ │ Planner  │ │ Engine  │  │
│  └────┬────┘ └────┬────┘ └────┬─────┘ └────┬────┘  │
│       │            │           │             │       │
│  ┌────▼────────────▼───────────▼─────────────▼───┐  │
│  │           Content Service                     │  │
│  │   (reglas por país, pasos, checklists, tips)  │  │
│  └───────────────────┬───────────────────────────┘  │
└──────────────────────┼──────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────┐
│                 BASE DE DATOS                        │
│                 PostgreSQL                           │
│                                                     │
│  Usuarios | Países | Visas | Pasos | Checklists     │
│  FAQ | Alertas | Progreso | Finanzas                │
└─────────────────────────────────────────────────────┘
```

---

## Estructura del Proyecto (Monorepo)

```
landa/
├── backend/                    # Python + FastAPI
│   ├── app/
│   │   ├── main.py            # Entry point FastAPI
│   │   ├── config.py          # Configuración (env vars, DB)
│   │   ├── models/            # Modelos SQLAlchemy (tablas)
│   │   │   ├── user.py
│   │   │   ├── country.py
│   │   │   ├── visa.py
│   │   │   ├── step.py
│   │   │   ├── checklist.py
│   │   │   ├── faq.py
│   │   │   └── finance.py
│   │   ├── schemas/           # Pydantic (validación request/response)
│   │   │   ├── user.py
│   │   │   ├── visa.py
│   │   │   ├── roadmap.py
│   │   │   └── finance.py
│   │   ├── routers/           # Endpoints API (como controllers)
│   │   │   ├── auth.py
│   │   │   ├── visa_selector.py
│   │   │   ├── roadmap.py
│   │   │   ├── checklists.py
│   │   │   ├── faq.py
│   │   │   ├── finance.py
│   │   │   └── reports.py
│   │   ├── services/          # Lógica de negocio (como el orquestador en ABAP)
│   │   │   ├── visa_engine.py
│   │   │   ├── roadmap_engine.py
│   │   │   ├── finance_planner.py
│   │   │   ├── alert_service.py
│   │   │   └── faq_service.py
│   │   └── data/              # Contenido estático (reglas, pasos, tips)
│   │       ├── countries/
│   │       │   └── germany/
│   │       │       ├── visas.json
│   │       │       ├── steps.json
│   │       │       ├── checklists.json
│   │       │       ├── faq.json
│   │       │       └── finance.json
│   │       └── templates/
│   ├── tests/                 # Tests unitarios (pytest)
│   ├── alembic/               # Migraciones de BD
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/                  # Next.js (web)
│   ├── src/
│   │   ├── app/               # Pages (App Router)
│   │   │   ├── page.tsx       # Landing
│   │   │   ├── visa-selector/
│   │   │   ├── roadmap/
│   │   │   ├── checklists/
│   │   │   ├── faq/
│   │   │   ├── finance/
│   │   │   └── reports/
│   │   ├── components/        # UI reutilizable
│   │   │   ├── charts/        # Tortas, barras, comparativas
│   │   │   ├── checklist/
│   │   │   ├── timeline/
│   │   │   └── common/
│   │   ├── hooks/             # Custom React hooks
│   │   ├── services/          # Llamadas al backend API
│   │   └── styles/
│   ├── public/
│   └── package.json
│
├── docs/                      # Documentación del proyecto
│   ├── PROYECTO.md            # (mover aquí eventualmente)
│   └── API.md
│
└── README.md
```

---

## Modelo de Base de Datos (Multi-País)

### Tablas Core

```
COUNTRIES
├── id (PK)
├── code (DE, ES, CA, AU...)
├── name
├── flag_emoji
└── active (boolean)

VISA_TYPES
├── id (PK)
├── country_id (FK → COUNTRIES)
├── code (chancenkarte, work_visa, freelance, student...)
├── name
├── description
├── requirements_summary
├── processing_time_weeks
├── cost_eur
└── active

VISA_QUESTIONS (para el selector inteligente)
├── id (PK)
├── country_id (FK)
├── question_text
├── question_type (single_choice, multi_choice, number, yes_no)
├── options (JSON)
├── order_position
└── weight_rules (JSON — qué respuesta favorece qué visa)

STEPS (pasos del roadmap)
├── id (PK)
├── visa_type_id (FK → VISA_TYPES)
├── title
├── description
├── order_position
├── estimated_days
├── depends_on_step_id (FK → STEPS, nullable)
├── tips (JSON array)
└── common_mistakes (JSON array)

CHECKLIST_ITEMS
├── id (PK)
├── step_id (FK → STEPS)
├── title
├── description
├── is_critical (boolean — si lo olvidas, pierdes la cita)
├── warning_message (texto tipo "⚠️ No olvides...")
├── order_position
└── external_link (URL a fuente oficial)

FAQ
├── id (PK)
├── country_id (FK)
├── visa_type_id (FK, nullable — puede ser general)
├── question
├── answer (texto amigable, con tips)
├── category (documentos, finanzas, empleo, vida_diaria...)
├── related_step_id (FK, nullable)
└── order_position

FINANCE_ITEMS
├── id (PK)
├── country_id (FK)
├── visa_type_id (FK, nullable)
├── concept (blocked_account, health_insurance, flight, first_rent...)
├── description
├── estimated_amount_eur
├── timing_advice (cuándo pagar/bloquear)
├── is_mandatory (boolean)
└── tips

REPORTS (informes para búsqueda de empleo)
├── id (PK)
├── country_id (FK)
├── title
├── category (plataformas_empleo, cv_formato, salarios, empresas_sponsor...)
├── content (markdown/HTML)
├── charts_data (JSON — datos para gráficas)
└── updated_at

--- Tablas de Usuario ---

USERS
├── id (PK)
├── email
├── name
├── origin_country
├── target_country_id (FK)
├── selected_visa_type_id (FK, nullable)
├── created_at
└── plan (free, explorer, premium)

USER_PROGRESS
├── id (PK)
├── user_id (FK → USERS)
├── step_id (FK → STEPS)
├── status (not_started, in_progress, completed)
├── completed_at
└── notes

USER_CHECKLIST_STATUS
├── id (PK)
├── user_id (FK)
├── checklist_item_id (FK)
├── checked (boolean)
└── checked_at

USER_ALERTS
├── id (PK)
├── user_id (FK)
├── alert_type (deadline, reminder, tip)
├── message
├── trigger_date
├── sent (boolean)
└── related_step_id (FK, nullable)
```

---

## Módulos del Backend (explicado como ABAP para Juan David)

| Concepto ABAP | Equivalente Python/FastAPI | Ejemplo |
|---|---|---|
| Function Module (fachada) | Router endpoint | `GET /api/visa/selector` |
| Clase orquestadora (ZCL_*) | Service class | `visa_engine.py` |
| Interfaz (ZIF_*) | Abstract Base Class / Protocol | `class VisaEngineProtocol` |
| DAO (ZCL_*_DAO) | Repository / ORM queries | `models/visa.py` + SQLAlchemy |
| Tipos/Estructuras | Pydantic schemas | `schemas/visa.py` |
| ABAP Unit Test | pytest | `tests/test_visa_engine.py` |
| TVARVC (config) | Environment variables + config.py | `.env` file |

---

## API Endpoints (MVP)

### Visa Selector
- `POST /api/visa/evaluate` — recibe respuestas del cuestionario → retorna visa recomendada

### Roadmap
- `GET /api/roadmap/{visa_type}` — retorna todos los pasos para esa visa
- `GET /api/roadmap/{visa_type}/step/{step_id}` — detalle de un paso

### Checklists
- `GET /api/checklist/step/{step_id}` — items del checklist para un paso
- `PUT /api/checklist/item/{item_id}/toggle` — marcar/desmarcar (usuario logueado)

### FAQ
- `GET /api/faq?country=DE&category=finanzas` — FAQ filtradas
- `GET /api/faq/search?q=cuenta+bloqueada` — búsqueda

### Finance
- `GET /api/finance/plan/{visa_type}` — plan financiero para esa visa
- `GET /api/finance/timeline/{visa_type}` — cuándo gastar qué

### Reports
- `GET /api/reports?country=DE&category=empleo` — informes disponibles
- `GET /api/reports/{id}` — detalle con datos para gráficas

### User
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/user/progress` — progreso del usuario
- `GET /api/user/alerts` — alertas pendientes

---

## Orden de Implementación (Fases)

### Fase 1 — Fundación (Semanas 1-3)
- Setup del proyecto (monorepo, backend FastAPI, frontend Next.js)
- Modelos de BD + migraciones
- Autenticación básica
- Landing page de Landa

### Fase 2 — Selector de Visa (Semanas 4-5)
- Cuestionario interactivo
- Motor de evaluación (visa_engine.py)
- UI del selector con resultado

### Fase 3 — Roadmap + Checklists (Semanas 6-8)
- Contenido de pasos para Chancenkarte (visa de Juan David)
- Checklists detalladas con warnings
- Progreso del usuario (marcar completados)

### Fase 4 — FAQ + Finance (Semanas 9-11)
- FAQ amigable con búsqueda
- Plan financiero con timeline
- Alertas de timing

### Fase 5 — Reports + Gráficas (Semanas 12-14)
- Informes de empleo
- Charts comparativos (ciudades, salarios, costos)
- Dashboard del usuario

### Fase 6 — Monetización + Polish (Semanas 15-16)
- Integración Stripe
- Planes free/explorer/premium
- UI/UX polish final
- Deploy a producción

---

## Principios Técnicos

1. **Contenido como datos, no como código** — toda la info de visas, pasos, checklists está en JSON/BD. Agregar un país nuevo = agregar datos, no cambiar código.
2. **Backend testeable** — services con inyección de dependencias (como en ABAP OO). Fácil de testear con pytest.
3. **API-first** — el frontend solo consume la API. Mañana puedes tener app móvil, chatbot, o lo que sea — mismo backend.
4. **Multi-idioma ready** — textos en BD con soporte para i18n desde el diseño (español primero, inglés después).
5. **Datos vivos con trazabilidad** — todo monto, requisito o regla tiene: valor actual, fecha de vigencia, fuente oficial, y fecha de última verificación. Nada estático.

---

## Sistema de Actualización de Datos (Vital)

### Problema
Los montos, requisitos y reglas cambian constantemente:
- Cuenta bloqueada: €11.208 (2025) → €11.904 (2026)
- Reglas de apelación cambiaron en 2026 (se abolió la remonstración)
- Cada embajada puede actualizar requisitos localmente
- Si Landa muestra datos desactualizados, pierde credibilidad y puede perjudicar al usuario

### Solución: 3 capas

```
┌───────────────────────────────────────────────┐
│  CAPA 3 — Monitoreo Automatizado (v2.0+)     │
│  Web scraping de fuentes oficiales            │
│  Detecta cambios → notifica admin             │
│  NUNCA publica sin aprobación humana          │
└──────────────────────┬────────────────────────┘
                       │ Alerta: "Posible cambio detectado"
┌──────────────────────▼────────────────────────┐
│  CAPA 2 — Alertas de Revisión (MVP)          │
│  Cada dato tiene: fecha_proxima_revision      │
│  Sistema avisa al admin: "Revisar X"          │
│  Si no se verifica → warning al usuario       │
└──────────────────────┬────────────────────────┘
                       │ Admin confirma/actualiza
┌──────────────────────▼────────────────────────┐
│  CAPA 1 — Panel de Administración (MVP)       │
│  CRUD de montos, reglas, requisitos           │
│  Cada dato tiene:                             │
│    - valor_actual                             │
│    - fecha_vigencia_desde                     │
│    - fecha_ultima_verificacion                │
│    - fuente_oficial_url                       │
│    - historial_cambios[]                      │
│  Cambio inmediato para todos los usuarios     │
└───────────────────────────────────────────────┘
```

### Modelo de datos para valores dinámicos

```
DYNAMIC_VALUES (tabla central de datos que cambian)
├── id (PK)
├── country_id (FK)
├── key (ej: "blocked_account_minimum", "visa_fee", "processing_weeks")
├── value (string — puede ser monto, texto, JSON)
├── value_type (currency, number, text, json)
├── valid_from (date — desde cuándo aplica)
├── valid_until (date, nullable — hasta cuándo, null = vigente)
├── source_url (link a fuente oficial)
├── last_verified_at (timestamp)
├── next_review_date (date — cuándo toca re-verificar)
├── updated_by (admin user)
├── notes (contexto del cambio)
└── is_active (boolean)

DYNAMIC_VALUES_HISTORY (cada cambio queda registrado)
├── id (PK)
├── dynamic_value_id (FK)
├── old_value
├── new_value
├── changed_at
├── changed_by
└── reason (ej: "Gobierno alemán actualizó BAföG rate 2026")
```

### Lo que el USUARIO ve

En cualquier lugar donde aparezca un dato dinámico:

```
┌─────────────────────────────────────────────────┐
│  Monto mínimo cuenta bloqueada: €11.904/año     │
│  📅 Actualizado: Enero 2026                     │
│  🔗 Fuente: make-it-in-germany.com              │
│  💡 Tip: transfiere €100-200 extra por fees     │
└─────────────────────────────────────────────────┘
```

Si el dato tiene más de 6 meses sin verificar:
```
┌─────────────────────────────────────────────────┐
│  ⚠️ Este dato fue verificado hace 7 meses.      │
│  Recomendamos confirmar en la fuente oficial     │
│  antes de actuar.                                │
│  🔗 Ver fuente oficial →                        │
└─────────────────────────────────────────────────┘
```

### Datos que son dinámicos (lista inicial para Alemania)

| Key | Descripción | Frecuencia de cambio |
|-----|-------------|---------------------|
| blocked_account_minimum | Monto mínimo cuenta bloqueada | Anual (enero) |
| blocked_account_monthly | Monto mensual liberado | Anual |
| visa_fee | Tasa de visa en embajada | Raro (cada 2-3 años) |
| health_insurance_minimum | Cobertura mínima requerida | Anual |
| processing_time_weeks | Tiempo promedio de procesamiento | Trimestral |
| appointment_wait_weeks | Espera promedio para cita | Mensual (varía mucho) |
| chancenkarte_points_minimum | Puntos mínimos Chancenkarte | Raro |
| salary_threshold_blue_card | Salario mínimo EU Blue Card | Anual |
| cost_of_living_by_city | Costos por ciudad | Semestral |
| embassy_requirements_by_country | Requisitos por embajada | Trimestral |
```
