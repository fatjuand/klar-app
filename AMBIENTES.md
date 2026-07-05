# Landa — Landscape de Ambientes

## Principio

> Igual que en SAP: lo que funciona en SB2 se prueba en QAS con datos reales, y solo lo que pasa QAS llega a PRD.
> PRD es sagrado — no se toca sin pruebas.

---

## Los 3 Ambientes

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  SB2 (Sandbox)          QAS (Calidad)          PRD (Producción) │
│  ───────────────        ──────────────         ──────────────── │
│  Desarrollo libre       Pruebas con data       Sistema vivo     │
│  Se puede romper        real de PRD            Usuarios reales   │
│  Features nuevas        Bug hunting            Dinero real       │
│  Experimentar           Validación final       99.9% uptime     │
│                                                                 │
│  ──────────► deploy ──────────► deploy ──────────►              │
│     Solo si pasa           Solo si pasa                          │
│     tests unitarios        tests E2E + QA                       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## SB2 — Sandbox (Desarrollo)

**Propósito:** Aquí se desarrolla y experimenta libremente. Se puede romper sin consecuencias.

| Aspecto | Detalle |
|---------|---------|
| URL | `sb2.landa-app.com` (o localhost en desarrollo) |
| Base de datos | Datos fake/seed — generados por scripts |
| Usuarios | Solo el equipo de desarrollo |
| Pagos | Stripe en modo TEST (tarjetas fake) |
| Auth | Usuarios de prueba |
| Deploy | Automático con cada push a rama `develop` |
| Se puede romper | ✅ SÍ — es para eso |
| Datos reales | ❌ NUNCA — solo datos generados |

**¿Qué haces aquí?**
- Desarrollar features nuevas
- Probar ideas locas
- Romper cosas para aprender
- Correr tests unitarios

---

## QAS — Quality Assurance (Pruebas)

**Propósito:** Validar que todo funciona con datos reales de PRD antes de subir. Aquí se cazan bugs.

| Aspecto | Detalle |
|---------|---------|
| URL | `qas.landa-app.com` |
| Base de datos | Copia anonimizada de PRD (refresh semanal) |
| Usuarios | Equipo + beta testers seleccionados |
| Pagos | Stripe en modo TEST (pero flujo completo) |
| Auth | Cuentas reales de test (no usuarios de PRD) |
| Deploy | Manual/aprobado — solo cuando SB2 está estable |
| Se puede romper | ⚠️ No debería, pero no es crítico si pasa |
| Datos reales | ✅ SÍ — copia anonimizada de PRD |

**¿Qué haces aquí?**
- Probar bugs con datos reales (misma cantidad, misma variedad)
- Validar performance con volumen real
- Tests E2E (end to end — flujo completo de usuario)
- Beta testing con usuarios seleccionados
- Verificar que montos, textos, alertas se ven correctos con data real
- Probar migraciones de BD antes de aplicarlas en PRD

**Anonimización de datos:**
- Emails reales → `usuario_XXX@test.landa.com`
- Nombres → generados fake
- Datos de pago → eliminados completamente
- Progreso, preferencias, selecciones → se mantienen (para probar con volumen real)

---

## PRD — Producción

**Propósito:** El sistema vivo. Usuarios reales, dinero real. NO SE TOCA sin pasar por QAS.

| Aspecto | Detalle |
|---------|---------|
| URL | `app.landa-app.com` (la que ven los usuarios) |
| Base de datos | Datos reales de usuarios — protegidos y respaldados |
| Usuarios | Todos los usuarios de Landa |
| Pagos | Stripe en modo LIVE — dinero real |
| Auth | Producción real — OAuth, email verification |
| Deploy | Solo con aprobación del CEO (tú) post-QAS |
| Se puede romper | ❌ NUNCA — esto genera dinero y confianza |
| Datos reales | ✅ Todo es real |

**Reglas de PRD (no negociables):**
1. Todo deploy a PRD debe pasar primero por QAS
2. Todo deploy requiere aprobación explícita (tú)
3. Backups automáticos de BD cada 6 horas
4. Monitoreo 24/7 — si se cae, te llega alerta inmediata
5. Rollback inmediato si algo falla post-deploy (volver a la versión anterior en <5 min)
6. Zero downtime deploys (los usuarios no ven "en mantenimiento")
7. Logs de auditoría de todo cambio

---

## Flujo de Deploy (CI/CD)

```
Developer (tú) escribe código
        │
        ▼
┌───────────────────┐
│ Push a GitHub     │
│ Rama: feature/xxx │
└────────┬──────────┘
         │
         ▼
┌───────────────────────────────────┐
│ CI Pipeline (automático)          │
│ 1. Lint (código limpio)           │
│ 2. Tests unitarios                │
│ 3. Tests de integración           │
│ 4. Build exitoso                  │
│                                   │
│ ❌ Si falla algo → NO se despliega │
│ ✅ Si todo pasa → merge a develop  │
└────────┬──────────────────────────┘
         │
         ▼
┌───────────────────┐
│ Deploy a SB2      │  ← Automático
│ (Sandbox)         │
└────────┬──────────┘
         │ Pruebas manuales OK
         ▼
┌───────────────────┐
│ Deploy a QAS      │  ← Aprobación tuya (un click)
│ (Quality)         │
└────────┬──────────┘
         │ Tests E2E pasan + QA manual OK
         ▼
┌───────────────────┐
│ Deploy a PRD      │  ← Aprobación tuya (un click)
│ (Producción)      │
└───────────────────┘
```

---

## Infraestructura por Ambiente

| Recurso | SB2 | QAS | PRD |
|---------|-----|-----|-----|
| Servidor backend | Mínimo (1 instancia) | Mediano (replica PRD) | Escalable (auto-scaling) |
| Base de datos | PostgreSQL free tier | PostgreSQL con data real | PostgreSQL dedicado + backups |
| CDN (archivos estáticos) | No necesario | Opcional | Obligatorio (Cloudflare/Vercel) |
| SSL/HTTPS | Sí | Sí | Sí (obligatorio) |
| Dominio | sb2.landa-app.com | qas.landa-app.com | app.landa-app.com |
| Monitoreo | Básico | Medio | Completo (Sentry + uptime) |
| Backups | No | Diario | Cada 6 horas + diario offsite |
| Costo mensual estimado | ~$0-5 USD | ~$15-25 USD | ~$30-80 USD (escala con usuarios) |

**Costo total infraestructura MVP: ~$50-110 USD/mes** (los 3 ambientes).
Sube con usuarios, pero al principio es muy accesible.

---

## Lo que TÚ haces como CEO en cada ambiente

| Acción | SB2 | QAS | PRD |
|--------|-----|-----|-----|
| Desarrollar | ✅ Aquí trabajas | ❌ | ❌ |
| Probar features nuevas | ✅ | ✅ Con data real | ❌ |
| Aprobar deploy | No necesita (auto) | ✅ Un click | ✅ Un click |
| Cazar bugs | ✅ | ✅ Aquí mejor | ❌ |
| Ver logs de errores | ✅ | ✅ | ✅ (solo leer) |
| Hacer rollback | No aplica | ✅ | ✅ Si algo falla |
| Cambiar datos de contenido | ✅ Para probar | ✅ Para validar | ✅ Panel admin |

---

## Resumen para el CEO

```
"Yo desarrollo en SB2, pruebo con datos reales en QAS, 
 y solo cuando estoy seguro, apruebo con un click el paso a PRD.
 Si PRD falla, hago rollback en 5 minutos."
```
