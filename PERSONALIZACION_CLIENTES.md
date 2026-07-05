# Landa — Personalización por Cliente (Multi-Tenancy)

## La Idea

> Un solo producto Landa, pero que cada cliente pueda tener su versión personalizada
> sin que un desarrollador tenga que tocar el código fuente.
> 
> Equivalente SAP: SPRO (customizing) — configuras, no programas.

---

## ¿Quiénes serían estos "clientes"?

| Tipo de Cliente | Qué personaliza | Ejemplo |
|----------------|-----------------|---------|
| **Agencias de migración** | Su logo, sus colores, pasos adicionales propios, precios propios | "MigraLatam" usa Landa como su plataforma white-label |
| **Asesores independientes** | Su perfil, sus tips extras, agenda de citas | Un asesor ofrece Landa como parte de su servicio premium |
| **Empresas que reubican empleados** | Pasos internos de la empresa, documentos corporativos | Siemens usa Landa para sus nuevos empleados expat |
| **Universidades** | Adaptado a visa de estudiante, pasos de admisión | TU München lo da a sus admitidos internacionales |
| **Comunidades/grupos** | Contenido comunitario, testimonios del grupo | "Colombianos en Berlín" tiene su versión de Landa |

---

## Modelo de Personalización (SIN tocar código)

### Capa 1 — Branding (visual)

El cliente configura sin programar:

```
┌─────────────────────────────────────────────────────────────┐
│  PANEL DE PERSONALIZACIÓN (self-service)                    │
│                                                             │
│  Logo:           [📷 Subir logo]                            │
│  Color primario: [🎨 #FF6B35 ]                              │
│  Color secundario: [🎨 #1A1A2E ]                            │
│  Nombre de la app: [MigraLatam powered by Landa]            │
│  Dominio personalizado: [app.migralatam.com]                │
│  Favicon: [📷 Subir]                                        │
│                                                             │
│  Preview: [Ver cómo queda →]                                │
└─────────────────────────────────────────────────────────────┘
```

### Capa 2 — Contenido (qué ve el usuario final)

```
┌─────────────────────────────────────────────────────────────┐
│  CONTENIDO PERSONALIZADO                                    │
│                                                             │
│  ☑️ Usar roadmap estándar de Landa (Alemania - Chancenkarte)│
│  ☑️ Agregar pasos propios:                                  │
│     [+ Paso: "Enviar CV a nuestra base de empleadores"]     │
│     [+ Paso: "Agendar llamada de seguimiento con asesor"]   │
│                                                             │
│  ☑️ Tips adicionales propios:                               │
│     [+ "En nuestra experiencia, la embajada de Bogotá      │
│         pide copia extra del pasaporte"]                     │
│                                                             │
│  ☑️ FAQ propias:                                            │
│     [+ "¿Qué incluye nuestro servicio premium?"]            │
│                                                             │
│  ❌ NO puede modificar:                                     │
│     - Datos oficiales (montos, requisitos de embajada)      │
│     - Reglas migratorias verificadas                        │
│     - Estructura core del roadmap                           │
└─────────────────────────────────────────────────────────────┘
```

### Capa 3 — Reglas de negocio (configuración avanzada)

```
┌─────────────────────────────────────────────────────────────┐
│  CONFIGURACIÓN AVANZADA                                     │
│                                                             │
│  Plan de precios propio:                                    │
│  ☑️ Usar precios de Landa estándar                          │
│  ○  Precios personalizados:                                 │
│     Explorer: [€___/mes]  Premium: [€___único]              │
│                                                             │
│  Países de origen aceptados:                                │
│  ☑️ Todos    ○ Solo: [Colombia, México, Perú, Ecuador]      │
│                                                             │
│  Visas cubiertas:                                           │
│  ☑️ Todas    ○ Solo: [Chancenkarte, EU Blue Card]           │
│                                                             │
│  Módulos activos:                                           │
│  ☑️ Selector de visa                                        │
│  ☑️ Roadmap                                                 │
│  ☑️ Checklists                                              │
│  ☑️ FAQ                                                     │
│  ☐ Módulo financiero (desactivado para este cliente)        │
│  ☑️ Informes de empleo                                      │
│                                                             │
│  Integraciones propias:                                     │
│  [+ Webhook: notificar a nuestro CRM cuando un usuario     │
│     completa el paso 5]                                     │
└─────────────────────────────────────────────────────────────┘
```

---

## Arquitectura Multi-Tenant

```
                    ┌───────────────────────┐
                    │   LANDA CORE          │
                    │   (código base)       │
                    │   NUNCA se modifica   │
                    │   por un cliente      │
                    └──────────┬────────────┘
                               │
              ┌────────────────┼────────────────┐
              │                │                │
    ┌─────────▼─────┐  ┌──────▼──────┐  ┌─────▼─────────┐
    │ Tenant A      │  │ Tenant B    │  │ Tenant C      │
    │ "MigraLatam"  │  │ "Landa App" │  │ "TU München"  │
    │               │  │ (TÚ - el    │  │               │
    │ Logo propio   │  │  estándar)  │  │ Logo propio   │
    │ Pasos extra   │  │             │  │ Solo students │
    │ Precios prop. │  │ Todo activo │  │ Pasos univ.   │
    │ Webhook CRM   │  │             │  │ Idioma: EN    │
    └───────────────┘  └─────────────┘  └───────────────┘
    app.migralatam.com  app.landa-app.com  expat.tum.de
```

### Modelo de datos

```
TENANTS (cada cliente/instancia)
├── id (PK)
├── name ("MigraLatam", "Landa App", "TU München")
├── slug (migralatam, landa, tu-muenchen)
├── custom_domain (app.migralatam.com — nullable)
├── branding (JSON: logo_url, colors, fonts, app_name)
├── active_modules (JSON: ["visa_selector", "roadmap", "checklists"...])
├── allowed_countries_origin (JSON: ["CO", "MX"] o null = todos)
├── allowed_visa_types (JSON: ["chancenkarte"] o null = todos)
├── pricing_config (JSON: precios propios o null = estándar)
├── webhook_config (JSON: URLs para notificar eventos)
├── owner_user_id (FK → USERS — quién administra este tenant)
├── plan (free, business, enterprise)
├── created_at
└── is_active

TENANT_CUSTOM_STEPS (pasos adicionales del cliente)
├── id (PK)
├── tenant_id (FK)
├── after_step_id (FK → STEPS — después de qué paso estándar va)
├── title
├── description
├── checklist_items (JSON)
├── is_mandatory (boolean)
└── order_position

TENANT_CUSTOM_FAQ (FAQ adicionales del cliente)
├── id (PK)
├── tenant_id (FK)
├── question
├── answer
├── category
└── order_position

TENANT_CUSTOM_TIPS (tips adicionales)
├── id (PK)
├── tenant_id (FK)
├── step_id (FK — a qué paso se asocia)
├── tip_text
├── source ("experiencia propia", "usuarios reportan")
└── order_position
```

---

## ¿Qué puede y qué NO puede personalizar un cliente?

| ✅ PUEDE personalizar | ❌ NO puede modificar |
|----------------------|---------------------|
| Logo, colores, nombre | Datos oficiales de gobierno |
| Dominio propio | Montos verificados (cuenta bloqueada, tasas) |
| Pasos ADICIONALES propios | Pasos CORE del roadmap (no puede eliminarlos) |
| FAQ propias | FAQ estándar verificadas (solo agregar, no quitar) |
| Tips adicionales | Requisitos de embajada (fuente oficial) |
| Precios de suscripción | Estructura de la app |
| Módulos activos/inactivos | Código fuente |
| Webhooks a su sistema | Acceso a datos de otros tenants |
| Idioma de la interfaz | — |

**Principio:** El cliente puede AGREGAR y CONFIGURAR, nunca ELIMINAR información verificada que protege al usuario final.

---

## Modelo de Negocio B2B (con esto Landa escala)

| Plan Tenant | Precio | Incluye |
|-------------|--------|---------|
| **Free** | 0€ | Tu propia cuenta Landa (eres un usuario) |
| **Business** | 99€/mes | White-label, dominio propio, hasta 500 usuarios, pasos propios |
| **Enterprise** | 299€/mes | Todo Business + API, webhooks, hasta 5000 usuarios, soporte prioritario |
| **Custom** | Contactar | Usuarios ilimitados, integración CRM, onboarding dedicado |

**Esto cambia el juego:**
- No solo vendes a usuarios individuales (€14.99/mes)
- También vendes a EMPRESAS y AGENCIAS (€99-299/mes)
- Una agencia con 200 clientes paga €99/mes por usar TU plataforma
- TÚ no haces nada extra — ellos se auto-configuran

---

## Flujo de un Cliente B2B

```
1. Agencia "MigraLatam" se registra en landa-app.com/business
2. Elige plan Business (€99/mes)
3. Configura su branding (logo, colores) — 10 minutos
4. Agrega sus pasos propios y FAQ — 30 minutos
5. Recibe su URL: app.migralatam.com (o subdominio de Landa)
6. Sus usuarios se registran ahí — ven todo Landa + lo custom
7. MigraLatam ve un dashboard de SUS usuarios (progreso, stats)
8. Tú cobras €99/mes sin hacer nada más por ese cliente
```

---

## Protecciones para el Desarrollador (futuro equipo)

Cuando un desarrollador trabaje en Landa, estas reglas aplican:

```
┌─────────────────────────────────────────────────────────────┐
│  REGLAS DE DESARROLLO MULTI-TENANT                          │
│                                                             │
│  1. NUNCA hacer código específico para un tenant            │
│     MAL:  if tenant == "migralatam": hacer_algo_especial()  │
│     BIEN: if tenant.config.has_feature("x"): ...            │
│                                                             │
│  2. Todo feature nuevo debe ser CONFIGURABLE, no hardcoded  │
│     MAL:  mostrar 10 preguntas en selector                  │
│     BIEN: mostrar tenant.config.visa_questions              │
│                                                             │
│  3. Los datos de un tenant NUNCA son visibles para otro     │
│     Cada query lleva WHERE tenant_id = current_tenant       │
│                                                             │
│  4. El core NUNCA depende de un tenant específico           │
│     Si un tenant necesita algo especial → va como config    │
│                                                             │
│  5. Tests deben correr para tenant estándar Y para uno      │
│     configurado (verificar que la personalización funciona) │
└─────────────────────────────────────────────────────────────┘
```

---

## Lo que TÚ haces como CEO para esto

| Tarea | Esfuerzo | Frecuencia |
|-------|----------|-----------|
| Configurar un nuevo tenant | 0 — ellos se auto-configuran | — |
| Aprobar tenant nuevo (si quieres moderación) | 1 click | Cuando lleguen |
| Soporte a tenant Business/Enterprise | Responder preguntas | Según demanda |
| Desarrollar features de personalización | Una vez, en la arquitectura | Fase de desarrollo |
| Cobrar | Automático (Stripe subscriptions) | Mensual, automático |

---

## Roadmap de Personalización

| Versión | Qué se incluye |
|---------|---------------|
| v1.0 (MVP) | Solo Landa estándar — sin multi-tenancy todavía |
| v1.5 | Branding básico (logo + colores para Landa mismo) |
| v2.0 | Multi-tenancy completo: Business plan, white-label |
| v2.5 | Enterprise: API, webhooks, integraciones CRM |
| v3.0 | Marketplace: clientes venden servicios dentro de Landa |

**Importante:** El multi-tenancy se DISEÑA desde v1.0 (modelo de datos listo) pero se ACTIVA en v2.0. Así no refactorizamos después.

---

## Resumen

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  LANDA = Un producto, muchos clientes.                      │
│                                                             │
│  • Cada cliente se configura SOLO (panel self-service)      │
│  • Nadie toca código para personalizar                      │
│  • Los datos oficiales están PROTEGIDOS (no editables)      │
│  • Tú cobras €99-299/mes a cada agencia/empresa             │
│  • El código base es UNO — los tests cubren todo            │
│  • Equivalente SAP: SPRO + mandantes + autorizaciones       │
│                                                             │
│  Esto convierte a Landa de una app B2C (€14.99/usuario)     │
│  en una plataforma B2B (€99-299/empresa) — MUCHO más        │
│  rentable y escalable.                                      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```
