# Landa — Estándares de Calidad, Rendimiento y Velocidad

## Principio

> El código de Landa debe ser tan riguroso como el código ABAP productivo de Amrize.
> Cada línea tiene propósito. Cada decisión tiene razón. Cada cambio tiene test.

---

## 1. Calidad de Código

### Herramientas automáticas (corren en CADA commit)

| Herramienta | Qué hace | Equivalente SAP |
|-------------|----------|-----------------|
| **ESLint** | Revisa reglas de estilo y errores en TypeScript/JS | Extended Check (SLIN) |
| **Prettier** | Formato automático consistente | Pretty Printer |
| **Ruff** | Linter + formatter para Python (ultra rápido) | Code Inspector |
| **MyPy** | Verificación de tipos en Python (como tipado ABAP) | Syntax Check |
| **TypeScript strict** | Tipado estricto en frontend (no `any` permitido) | Tipado ABAP obligatorio |
| **Husky + lint-staged** | Corre validaciones ANTES de cada commit | Pre-transport check |

### Reglas no negociables

```
✅ OBLIGATORIO:
- Todo código tipado (Python: type hints, TS: strict mode)
- Todo endpoint tiene validación de entrada (Pydantic en backend)
- Todo error se maneja explícitamente (nunca try/except genérico sin acción)
- Toda función pública tiene docstring/JSDoc
- Máximo 30 líneas por función (si es más larga, se divide)
- Máximo 200 líneas por archivo (si es más largo, se divide)
- Nombres descriptivos — NO abreviaciones crípticas
- Zero warnings en lint — si hay warning, se corrige o se justifica

❌ PROHIBIDO:
- `any` en TypeScript
- `# type: ignore` en Python sin comentario justificando
- Console.log/print para debugging en código mergeado
- Secrets/passwords en código (van en variables de entorno)
- Imports no usados
- Código muerto (comentado "por si acaso")
- Dependencias sin versión fija (siempre pinned: "fastapi==0.115.0")
```

---

## 2. Testing (Pruebas Automáticas)

### Pirámide de Tests

```
         /\
        /  \        Tests E2E (pocos — flujo completo)
       /    \       Simulan al usuario real usando la app
      /──────\
     /        \     Tests de Integración (moderados)
    /          \    Verifican que los módulos trabajan juntos
   /────────────\
  /              \  Tests Unitarios (muchos — rápidos)
 /                \ Verifican cada función individual
/──────────────────\
```

### Métricas objetivo

| Métrica | Mínimo | Ideal |
|---------|--------|-------|
| Cobertura de código (unit tests) | 80% | 90%+ |
| Tests unitarios pasan | 100% | 100% |
| Tests E2E pasan | 100% | 100% |
| Tiempo total de tests | <2 min | <1 min |
| Nuevas features sin tests | ❌ NUNCA | — |

### Herramientas de testing

| Capa | Herramienta | Qué prueba |
|------|-------------|-----------|
| Backend unitarios | **pytest** | Cada service, cada función |
| Backend integración | **pytest + httpx** | Endpoints completos |
| Frontend unitarios | **Vitest** | Componentes, hooks, lógica |
| Frontend integración | **React Testing Library** | Interacción de componentes |
| E2E (todo junto) | **Playwright** | Flujo real: abrir app → selector → roadmap → pagar |
| Performance | **k6** o **Locust** | Carga: ¿aguanta 1000 usuarios simultáneos? |

### Regla de oro:
> No se puede hacer merge a `develop` si los tests no pasan.
> No se puede hacer merge a `main` si la cobertura baja del 80%.

---

## 3. Rendimiento (Performance)

### Objetivos de velocidad (usuario siente la app RÁPIDA)

| Métrica | Objetivo | Qué significa |
|---------|----------|---------------|
| **LCP** (Largest Contentful Paint) | <1.5s | La página principal carga en menos de 1.5 segundos |
| **FID** (First Input Delay) | <100ms | Cuando el usuario toca algo, responde al instante |
| **CLS** (Cumulative Layout Shift) | <0.1 | Nada "salta" mientras carga |
| **TTFB** (Time to First Byte) | <200ms | El servidor responde en menos de 200ms |
| **API response time** | <300ms | Cualquier llamada al backend responde en <300ms |
| **App size** (móvil) | <5MB | La app no pesa demasiado para descargar |
| **Lighthouse score** | >90 | Puntuación de rendimiento de Google |

### Estrategias para lograr rendimiento alto

**Backend (Python/FastAPI):**
```
- Async/await en todo (FastAPI es async nativo — no bloquea)
- Queries SQL optimizadas (índices en campos de búsqueda frecuente)
- Paginación obligatoria en listados (nunca retornar 10,000 registros)
- Cache con Redis para datos que no cambian cada segundo:
  - Tipos de visa (cambia cada meses) → cache 24h
  - FAQ (cambia cada semanas) → cache 1h
  - Costos de vida (cambia cada meses) → cache 24h
  - Progreso del usuario → NO cache (siempre fresco)
- Conexión pool a PostgreSQL (no abrir/cerrar conexión por request)
- Compresión gzip en responses
```

**Frontend (React Native/Expo):**
```
- Lazy loading de módulos (solo carga lo que el usuario necesita)
- Imágenes optimizadas (WebP, comprimidas, con lazy load)
- Code splitting (cada página es un bundle separado)
- Pre-fetch de datos (anticipa qué va a necesitar el usuario)
- Skeleton screens (muestra estructura mientras carga — no pantalla blanca)
- Offline-first para datos estáticos (FAQ, roadmap se guardan en el dispositivo)
```

**Infraestructura:**
```
- CDN (Content Delivery Network) para archivos estáticos
  → El contenido se sirve desde el servidor más cercano al usuario
  → Latino en Colombia ve contenido desde servidor en Miami, no en Europa
- Edge caching (Vercel/Cloudflare hace esto automáticamente)
- Auto-scaling en PRD (si llegan muchos usuarios a la vez, se agregan servidores)
- Database connection pooling (PgBouncer)
- Monitoreo de performance en tiempo real
```

---

## 4. Seguridad

### Herramientas automáticas

| Herramienta | Qué hace | Cuándo corre |
|-------------|----------|-------------|
| **Dependabot** (GitHub) | Detecta vulnerabilidades en dependencias | Diario |
| **Snyk** | Escaneo profundo de seguridad | Cada PR |
| **OWASP ZAP** | Pruebas de penetración automáticas | Semanal en QAS |
| **Helmet.js** | Headers de seguridad HTTP | Siempre activo |
| **Rate limiting** | Previene abuso de API | Siempre activo |

### Reglas de seguridad

```
✅ OBLIGATORIO:
- HTTPS everywhere (nunca HTTP)
- Passwords hasheados con bcrypt (nunca en texto plano)
- Tokens JWT con expiración corta (15 min access, 7 días refresh)
- Input validation en CADA endpoint (Pydantic valida automático)
- SQL injection prevention (SQLAlchemy con queries parametrizadas)
- CORS configurado restrictivamente (solo dominios de Landa)
- Rate limiting: máx 100 requests/minuto por usuario
- Datos sensibles encriptados en reposo (BD)
- Logs SIN datos personales (nunca logear passwords, emails completos)

❌ PROHIBIDO:
- Almacenar passwords en texto plano
- Exponer stack traces al usuario en PRD
- API keys en el código fuente
- Endpoints sin autenticación (excepto los públicos explícitos)
- Acceso directo a BD desde frontend
```

---

## 5. Accesibilidad (a11y)

La app debe ser usable por TODOS, incluyendo personas con discapacidades:

| Requisito | Implementación |
|-----------|---------------|
| Lectores de pantalla | ARIA labels en todo componente interactivo |
| Contraste de colores | Ratio mínimo 4.5:1 (WCAG AA) |
| Navegación por teclado | Todo clickeable es alcanzable con Tab |
| Textos escalables | La app se adapta si el usuario agranda el texto |
| Idioma claro | Nivel de lectura accesible (no jerga compleja) |

---

## 6. Monitoreo y Observabilidad

### ¿Cómo sabes que PRD está funcionando bien?

| Herramienta | Qué monitorea | Te avisa cuando... |
|-------------|---------------|-------------------|
| **Sentry** | Errores en código (backend + frontend) | Un usuario encuentra un bug |
| **UptimeRobot** | La app está online | Se cae o responde lento |
| **Vercel Analytics** | Rendimiento del frontend | Una página carga lento |
| **PostHog** o **Mixpanel** | Comportamiento de usuarios | Nadie completa el selector (problema UX) |
| **Grafana + Prometheus** (futuro) | Métricas del servidor | CPU alta, memoria llena |

### Dashboard del CEO (lo que ves tú):

```
┌─────────────────────────────────────────────────────────┐
│  🟢 PRD Status: Online                                  │
│  ⏱️  Response time promedio: 180ms                       │
│  👥 Usuarios activos ahora: 23                          │
│  ❌ Errores últimas 24h: 0                              │
│  📊 Uptime este mes: 99.98%                             │
│                                                         │
│  Últimas alertas:                                       │
│  (ninguna — todo bien ✅)                                │
└─────────────────────────────────────────────────────────┘
```

---

## 7. Documentación del Código

### Reglas

```
- Toda función pública tiene docstring (Python) o JSDoc (TypeScript)
- README en cada módulo explicando qué hace y cómo usarlo
- API documentada automáticamente (FastAPI genera OpenAPI/Swagger)
- Decisiones de arquitectura documentadas (ADR — Architecture Decision Records)
- Comentarios solo para explicar POR QUÉ, no QUÉ (el código dice qué)
```

### Ejemplo Python:
```python
async def evaluate_visa_eligibility(
    answers: VisaQuestionnaireAnswers,
) -> VisaRecommendation:
    """Evaluate user answers and recommend the best visa type.
    
    Uses a point-based system for Chancenkarte and requirement
    matching for other visa types. Returns the top recommendation
    with alternatives ranked by fit score.
    
    Args:
        answers: User responses to the visa questionnaire.
        
    Returns:
        VisaRecommendation with primary visa, alternatives, and reasoning.
        
    Raises:
        InsufficientDataError: If required questions are unanswered.
    """
```

---

## 8. CI/CD Pipeline Completo

### Lo que corre AUTOMÁTICAMENTE en cada PR:

```
┌─────────────────────────────────────────────────────────┐
│  PR abierto → Pipeline se activa                        │
│                                                         │
│  1. ✅ Lint (ESLint + Ruff + Prettier)                   │
│  2. ✅ Type check (MyPy + TypeScript)                    │
│  3. ✅ Tests unitarios (pytest + vitest)                  │
│  4. ✅ Tests integración                                 │
│  5. ✅ Security scan (Snyk)                              │
│  6. ✅ Build exitoso                                     │
│  7. ✅ Coverage check (≥80%)                             │
│  8. ✅ Lighthouse score (≥90)                            │
│                                                         │
│  ❌ Si CUALQUIERA falla → PR no se puede mergear         │
│  ✅ Si TODO pasa → listo para review y merge             │
└─────────────────────────────────────────────────────────┘
```

---

## 9. Stack de Herramientas de Calidad (resumen)

| Categoría | Herramienta | Propósito |
|-----------|-------------|-----------|
| Lint Python | Ruff | Estilo + errores |
| Lint TypeScript | ESLint | Estilo + errores |
| Formato | Prettier + Ruff format | Consistencia visual |
| Tipos Python | MyPy | Tipado estático |
| Tipos TS | TypeScript strict | Tipado estático |
| Tests backend | pytest | Unit + integración |
| Tests frontend | Vitest + RTL | Unit + integración |
| Tests E2E | Playwright | Flujos completos |
| Tests performance | k6 / Locust | Carga y estrés |
| Seguridad deps | Dependabot + Snyk | Vulnerabilidades |
| Seguridad app | OWASP ZAP | Penetración |
| Monitoreo errores | Sentry | Bugs en PRD |
| Monitoreo uptime | UptimeRobot | Disponibilidad |
| Monitoreo UX | PostHog | Comportamiento usuarios |
| Cobertura | Coverage.py + Istanbul | % código testeado |
| Docs API | FastAPI auto (Swagger) | Documentación viva |
| CI/CD | GitHub Actions | Automatización pipeline |
| Cache | Redis | Velocidad de respuesta |
| CDN | Cloudflare / Vercel Edge | Velocidad global |
| DB pooling | PgBouncer | Conexiones eficientes |

---

## Resumen: Lo que TÚ debes saber como CEO

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  1. El código se valida SOLO — no puedes mergear si hay     │
│     errores de lint, tipos, o tests fallando.               │
│                                                             │
│  2. La app carga en <1.5 segundos — si se pone lenta,       │
│     el monitoreo te avisa.                                  │
│                                                             │
│  3. Si PRD se cae, te llega alerta al celular en <1 min.    │
│                                                             │
│  4. Toda dependencia tiene versión fija — nada se rompe     │
│     porque "se actualizó solo".                             │
│                                                             │
│  5. Los usuarios nunca ven errores técnicos — ven           │
│     mensajes amigables ("Algo salió mal, intenta de nuevo") │
│                                                             │
│  6. El código se documenta mientras se escribe — no         │
│     después. FastAPI genera docs automáticamente.           │
│                                                             │
│  7. Seguridad desde el día 1 — no "después lo aseguramos".  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```
