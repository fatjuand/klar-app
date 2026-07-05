# Landa — Portal de Monitoreo de Integraciones

## Contexto: De PI/PO a la Nube

En SAP tienes PI/PO como middleware que:
- Conecta sistemas (SAP ↔ Mulesoft ↔ Salesforce)
- Te muestra mensajes en tránsito (éxito, error, pendiente)
- Te da un portal (SXMB_MONI) donde ves TODO el tráfico
- Si algo falla, ves el error y puedes reintentar

**Landa necesita exactamente lo mismo** — pero para sus servicios cloud. Vamos a diseñar tu "PI/PO de Landa".

---

## ¿Qué servicios externos integra Landa?

```
┌─────────────────────────────────────────────────────────────────┐
│                        LANDA BACKEND                             │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────┐   │
│  │  Stripe  │  │  Auth0/  │  │  Email   │  │  Web Scraper │   │
│  │ (Pagos)  │  │ Supabase │  │ (Alertas)│  │ (Datos vivos)│   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └──────┬───────┘   │
└───────┼──────────────┼─────────────┼───────────────┼────────────┘
        │              │             │               │
        ▼              ▼             ▼               ▼
┌──────────────┐ ┌──────────┐ ┌──────────────┐ ┌─────────────────┐
│ Stripe API   │ │ Auth0    │ │ SendGrid /   │ │ Fuentes oficiales│
│ (cobros,     │ │ (login,  │ │ Resend       │ │ (make-it-in-    │
│  suscripc.)  │ │  tokens) │ │ (emails)     │ │  germany.com,   │
│              │ │          │ │              │ │  embajadas)      │
└──────────────┘ └──────────┘ └──────────────┘ └─────────────────┘

┌──────────────┐ ┌──────────┐ ┌──────────────┐ ┌─────────────────┐
│ Push Notif.  │ │ Redis    │ │ PostgreSQL   │ │ OpenAI/Claude   │
│ (Firebase/   │ │ (Cache)  │ │ (BD)         │ │ (IA extracción  │
│  Expo Push)  │ │          │ │              │ │  de datos)       │
└──────────────┘ └──────────┘ └──────────────┘ └─────────────────┘
```

---

## Los Servicios de Integración de Landa

| # | Servicio | Qué hace | Criticidad | Equivalente SAP |
|---|----------|----------|-----------|-----------------|
| 1 | **Stripe** | Cobrar suscripciones, pagos únicos, reembolsos | 🔴 CRÍTICA | BAPI de facturación |
| 2 | **Auth0/Supabase** | Login, registro, tokens, sesiones | 🔴 CRÍTICA | SU01/autenticación |
| 3 | **Email (SendGrid/Resend)** | Enviar alertas, confirmaciones, recuperar password | 🟡 ALTA | SAPconnect/SCOT |
| 4 | **Push Notifications** | Alertas al celular (Firebase/Expo) | 🟡 ALTA | — |
| 5 | **Web Scraper Bot** | Monitorear fuentes oficiales para datos dinámicos | 🟢 MEDIA | PI/PO polling |
| 6 | **IA (OpenAI/Claude)** | Extraer datos de páginas, sugerir FAQ | 🟢 MEDIA | — |
| 7 | **Redis** | Cache de datos frecuentes | 🟡 ALTA | Shared memory/buffer |
| 8 | **PostgreSQL** | Base de datos principal | 🔴 CRÍTICA | HANA/Oracle |
| 9 | **CDN (Cloudflare)** | Servir archivos estáticos rápido | 🟡 ALTA | — |
| 10 | **App Stores** | Publicar updates (Google Play + Apple) | 🟢 MEDIA | Transport a PRD |

---

## Portal de Monitoreo (tu "SXMB_MONI" de Landa)

### Vista Principal — Dashboard de Salud

```
┌─────────────────────────────────────────────────────────────────┐
│  🏠 Landa — Portal de Integraciones                    PRD 🟢   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  SERVICIOS                    ESTADO    LATENCIA    ÚLTIMAS 24H  │
│  ─────────────────────────────────────────────────────────────  │
│  💳 Stripe (Pagos)           🟢 OK      120ms      847 txns ✅   │
│  🔐 Auth0 (Autenticación)   🟢 OK       85ms      2.1k logins  │
│  📧 SendGrid (Email)        🟢 OK      200ms      156 emails   │
│  📱 Push Notifications      🟢 OK      150ms      89 pushes    │
│  🤖 Web Scraper Bot         🟢 OK       —         12 checks ✅  │
│  🧠 IA (Claude API)         🟢 OK      800ms      3 calls      │
│  ⚡ Redis (Cache)            🟢 OK        2ms      45k hits     │
│  🗄️ PostgreSQL (BD)         🟢 OK       15ms      12k queries  │
│  🌐 CDN (Cloudflare)        🟢 OK        8ms      234k assets  │
│                                                                 │
│  RESUMEN: 9/9 servicios operativos | Uptime 99.98%              │
└─────────────────────────────────────────────────────────────────┘
```

### Vista de Alertas — Cuando algo falla

```
┌─────────────────────────────────────────────────────────────────┐
│  🚨 ALERTAS ACTIVAS (1)                                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  🔴 14:32 — SendGrid: Timeout en envío de email                 │
│     Afecta: Alertas de timeline a usuarios                      │
│     Impacto: 3 emails en cola sin enviar                        │
│     Acción: [🔄 Reintentar] [📋 Ver detalle] [🔕 Silenciar]     │
│                                                                 │
│  ✅ 12:15 — Stripe: Webhook procesado OK (auto-recovery)        │
│  ✅ 09:00 — Scraper: Revisión matutina completada sin cambios   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Vista de Transacciones — Historial (como SXMB_MONI)

```
┌─────────────────────────────────────────────────────────────────┐
│  📊 TRANSACCIONES — Últimas 24 horas                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  HORA    SERVICIO     TIPO           ESTADO   DURACIÓN  DETALLE │
│  ─────────────────────────────────────────────────────────────  │
│  14:35   Stripe       payment_intent  ✅ OK    320ms    €14.99  │
│  14:32   SendGrid     alert_email     ❌ FAIL  timeout  →retry  │
│  14:30   Auth0        login           ✅ OK     95ms    user@.. │
│  14:28   Stripe       subscription    ✅ OK    280ms    €14.99  │
│  14:25   Push         reminder        ✅ OK    130ms    "Tu ci..│
│  14:20   Scraper      check_source    ✅ OK    1.2s     0 cambio│
│  14:15   IA/Claude    extract_value   ✅ OK    900ms    monto OK│
│  14:10   PostgreSQL   query           ✅ OK     12ms    SELECT..│
│  ...                                                            │
│                                                                 │
│  Filtros: [Todos ▼] [Solo errores] [Stripe] [Email] [Scraper]  │
│  Periodo: [Hoy ▼] [Última semana] [Último mes]                 │
└─────────────────────────────────────────────────────────────────┘
```

### Vista de Detalle de Transacción (click en una fila)

```
┌─────────────────────────────────────────────────────────────────┐
│  📋 Detalle — SendGrid email FAIL                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ID:          txn_email_20260704_143200_001                      │
│  Servicio:    SendGrid                                          │
│  Tipo:        alert_email                                       │
│  Estado:      ❌ FAILED (timeout after 30s)                      │
│  Hora:        04/07/2026 14:32:00 UTC                           │
│  Reintentos:  1/3 (próximo en 5 min)                            │
│                                                                 │
│  Payload enviado:                                               │
│  ┌───────────────────────────────────────────────┐              │
│  │ { "to": "u***@gmail.com",                     │              │
│  │   "template": "cita_reminder_15d",            │              │
│  │   "data": { "dias": 15, "visa": "chancenk."} │              │
│  │ }                                             │              │
│  └───────────────────────────────────────────────┘              │
│                                                                 │
│  Error:                                                         │
│  ┌───────────────────────────────────────────────┐              │
│  │ "Connection timeout: SendGrid API unreachable │              │
│  │  after 30000ms"                               │              │
│  └───────────────────────────────────────────────┘              │
│                                                                 │
│  Acciones: [🔄 Reintentar ahora] [🗑️ Cancelar] [📝 Nota]       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Arquitectura del Monitoreo

### ¿Cómo se implementa esto?

```
┌────────────────────────────────────────────────────────────────┐
│  LANDA BACKEND                                                  │
│                                                                 │
│  Cada llamada a servicio externo pasa por:                      │
│                                                                 │
│  ┌──────────────────────────────────────┐                       │
│  │  INTEGRATION GATEWAY                 │  ← Capa centralizada │
│  │                                      │                       │
│  │  1. Registrar request (hora, tipo)   │                       │
│  │  2. Ejecutar llamada al servicio     │                       │
│  │  3. Registrar response (status, ms)  │                       │
│  │  4. Si error → reintentar (1, 2, 3)  │                       │
│  │  5. Si falla 3 veces → alerta CEO    │                       │
│  │  6. Dead letter queue (no se pierde) │                       │
│  └──────────────────────────────────────┘                       │
│                                                                 │
└────────────────────────────────────────────────────────────────┘
```

**Concepto clave: Integration Gateway**

Es una capa que envuelve TODA comunicación con servicios externos. Equivalente exacto al adaptador de PI/PO.

```python
# Ejemplo simplificado del Integration Gateway
class IntegrationGateway:
    
    async def call_external(
        self,
        service: str,           # "stripe", "sendgrid", "scraper"
        operation: str,         # "payment_intent", "send_email"
        payload: dict,
        max_retries: int = 3,
        timeout_seconds: int = 30,
    ) -> IntegrationResult:
        
        # 1. Registrar intento
        txn = await self.log_start(service, operation, payload)
        
        # 2. Ejecutar con reintentos
        for attempt in range(max_retries):
            try:
                result = await self._execute(service, operation, payload, timeout_seconds)
                await self.log_success(txn, result, attempt + 1)
                return result
            except TimeoutError:
                await self.log_retry(txn, attempt + 1, "timeout")
                await asyncio.sleep(backoff_seconds(attempt))
            except ExternalServiceError as e:
                await self.log_retry(txn, attempt + 1, str(e))
                await asyncio.sleep(backoff_seconds(attempt))
        
        # 3. Si falló 3 veces → dead letter + alerta
        await self.log_failure(txn)
        await self.send_alert_to_ceo(txn)
        await self.dead_letter_queue.put(txn)
        
        return IntegrationResult(success=False, error="Max retries exceeded")
```

---

## Patrones de Resiliencia (como PI/PO pero cloud)

| Patrón | Qué hace | Equivalente PI/PO |
|--------|----------|-------------------|
| **Retry con backoff** | Si falla, espera 1s, 4s, 16s y reintenta | Reprocessing en SXMB_MONI |
| **Circuit Breaker** | Si un servicio falla 5 veces seguidas, deja de intentar por 5 min (no lo bombardea) | Desactivar canal de comunicación |
| **Dead Letter Queue** | Los mensajes que fallan 3 veces se guardan para retry manual | Cola de errores en PI/PO |
| **Timeout** | Si un servicio no responde en X seg, no espera infinito | Timeout en adaptador |
| **Fallback** | Si el servicio A falla, usar servicio B alternativo | Routing alternativo |
| **Health Check** | Cada 30 seg pings a cada servicio para saber si está vivo | Alert monitoring |
| **Idempotencia** | Si se reintenta un pago, no cobra 2 veces | Exactly-once delivery |

### Circuit Breaker (detalle)

```
Estado CERRADO (normal):
  → Todas las llamadas pasan al servicio externo
  → Si falla 5 veces consecutivas → se ABRE

Estado ABIERTO (servicio caído):
  → NO envía llamadas al servicio (respuesta inmediata: "servicio no disponible")
  → Espera 5 minutos
  → Pasa a SEMI-ABIERTO

Estado SEMI-ABIERTO (verificando):
  → Envía UNA llamada de prueba
  → Si funciona → vuelve a CERRADO (normal)
  → Si falla → vuelve a ABIERTO (esperar más)
```

---

## Herramientas Recomendadas

### Opción A — Solución integrada (MÁS SIMPLE para empezar)

| Necesidad | Herramienta | Costo |
|-----------|-------------|-------|
| Monitoreo general | **Grafana Cloud** (free tier) | $0 hasta cierto volumen |
| Logs centralizados | **Grafana Loki** | Incluido |
| Métricas | **Prometheus** | Incluido |
| Alertas | **Grafana Alerting** | Incluido |
| Dashboard custom | **Grafana Dashboards** | Visual, drag & drop |

### Opción B — Todo en uno (MÁS PODEROSO, cuando crezcamos)

| Necesidad | Herramienta | Costo |
|-----------|-------------|-------|
| Monitoreo + logs + alertas | **Datadog** | ~$15-30/mes (pro) |
| APM (performance por request) | Incluido | — |
| Synthetics (simula usuarios) | Incluido | — |
| Dashboard | Incluido | — |

### Opción C — Construido por nosotros (MVP — el portal que ves tú)

Para el MVP, construimos un dashboard simple DENTRO del panel admin de Landa:
- Tabla de transacciones (como SXMB_MONI)
- Status de cada servicio (health check)
- Alertas por email/push cuando algo falla
- Dead letter queue (reintentar manualmente)

**Mi recomendación:** Empezar con Opción C (panel propio simple) + Grafana Cloud (free) para métricas avanzadas. Cuando crezca, migrar a Datadog.

---

## Alertas al CEO — Cuándo te molestamos

| Severidad | Cuándo | Canal | Ejemplo |
|-----------|--------|-------|---------|
| 🔴 CRÍTICA | Servicio de pagos caído 3+ min | Push + SMS + Email | "Stripe no responde. Usuarios no pueden pagar." |
| 🔴 CRÍTICA | BD inaccesible | Push + SMS + Email | "PostgreSQL no responde. App caída." |
| 🟡 ALTA | Email/Push fallan 10+ seguidos | Push + Email | "SendGrid timeout. 10 alertas en cola." |
| 🟡 ALTA | Scraper detecta cambio en fuente | Push | "Posible cambio en monto de cuenta bloqueada." |
| 🟢 MEDIA | Servicio de IA no responde | Solo email | "Claude API timeout. FAQ sugeridas pausadas." |
| 🟢 BAJA | Latencia sube 2x el promedio | Solo dashboard | "Redis respondiendo a 10ms (normalmente 2ms)" |

**Regla:** Solo las 🔴 CRÍTICAS te despiertan a las 3am. El resto espera a horario laboral.

---

## Dead Letter Queue (Cola de Mensajes Fallidos)

Exactamente como en PI/PO cuando un mensaje no se puede procesar:

```
┌─────────────────────────────────────────────────────────────────┐
│  📬 Dead Letter Queue — 2 mensajes pendientes                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ID          SERVICIO    TIPO          INTENTOS  ÚLTIMO ERROR   │
│  ─────────────────────────────────────────────────────────────  │
│  dlq_001    SendGrid    alert_email    3/3       timeout        │
│  dlq_002    Stripe      webhook        3/3       invalid_sig    │
│                                                                 │
│  Acciones: [🔄 Reintentar todos] [🔄 Reintentar seleccionados]  │
│            [🗑️ Descartar] [📋 Exportar]                         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

Nada se pierde. Todo queda en la cola hasta que tú decides qué hacer.

---

## Resumen para el CEO

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  Tu "PI/PO" de Landa:                                           │
│                                                                 │
│  1. VES todo el tráfico entre servicios (como SXMB_MONI)       │
│  2. Si algo falla → reintenta solo (3 veces con espera)         │
│  3. Si sigue fallando → va a dead letter + te avisa             │
│  4. Puedes reintentar manualmente con un click                  │
│  5. Circuit breaker protege de bombardear servicios caídos      │
│  6. Nada se pierde — todo queda registrado                      │
│  7. Solo las emergencias reales te despiertan                   │
│                                                                 │
│  Lo mismo que haces en SAP con PI/PO, pero en la nube,          │
│  más rápido, y con auto-recovery.                               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```
