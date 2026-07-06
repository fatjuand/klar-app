# Tareas del CEO — Juan David Betancur

## Contexto
Estas son tareas administrativas, legales y de negocio que NO se resuelven con código. Son responsabilidad tuya como fundador/CEO de Klar. Kiro te las documenta y recuerda, pero tú las ejecutas.

---

## 🔴 Urgentes (hacer antes de lanzar públicamente)

### 1. Comprar dominio klar.co
- **Qué:** Registrar el dominio klar.co (o alternativa: klarlat.com, getklar.co)
- **Dónde:** Namecheap, Google Domains, o GoDaddy
- **Costo:** ~$15 USD/año
- **Tiempo:** 5 minutos
- **Por qué es urgente:** Cualquier persona puede comprarlo antes que tú. Es tu identidad de marca.
- **Estado:** ⬜ Pendiente

### 2. Registrar marca "Klar" en Colombia (SIC)
- **Qué:** Solicitar registro de marca mixta (nombre + logo cuando lo tengas) en la Superintendencia de Industria y Comercio
- **Clase Niza:** Clase 42 (software, SaaS) y/o Clase 9 (apps móviles)
- **Dónde:** https://sipi.sic.gov.co (portal en línea de la SIC)
- **Costo:** ~$400 USD (COP ~1.600.000) por clase
- **Tiempo:** 6-8 meses para aprobación (pero la protección empieza desde la solicitud)
- **Por qué:** Si alguien registra "Klar" antes, podrían obligarte a cambiar nombre
- **Tip:** Puedes hacerlo tú mismo en el portal sin abogado. Es un formulario.
- **Estado:** ⬜ Pendiente (hacer cuando tengas primeros usuarios o antes de invertir en marketing)

### 3. Verificar disponibilidad de la marca
- **Antes de registrar**, busca en:
  - https://sipi.sic.gov.co → Búsqueda de antecedentes marcarios → "Klar"
  - Si ya existe en Clase 42/9, necesitas otro nombre o pelear
- **Estado:** ⬜ Pendiente

---

## 🟡 Antes de monetizar (cuando implementes Stripe)

### 4. Crear entidad legal
- **Qué:** Decidir si operas como persona natural o SAS (Sociedad por Acciones Simplificada)
- **Recomendación:** Persona natural es más simple para empezar. SAS cuando factures >$5M COP/mes
- **Para qué:** Facturar legalmente, recibir pagos de Stripe, declarar impuestos
- **Estado:** ⬜ Pendiente

### 5. Configurar Stripe
- **Qué:** Crear cuenta Stripe para recibir pagos internacionales
- **Requisitos:** Documento de identidad, cuenta bancaria, y posiblemente entidad legal
- **Nota:** Stripe opera en Colombia desde 2023 pero con restricciones. Alternativa: Stripe Atlas (empresa en USA)
- **Estado:** ⬜ Pendiente

### 6. Términos y Condiciones + Política de Privacidad
- **Qué:** Documentos legales que protejan a Klar y cumplan con regulaciones
- **Incluir:** Disclaimer (no es asesoría legal), política de datos (GDPR si tienes usuarios EU), términos de uso
- **Kiro puede generar un borrador** basado en apps similares
- **Estado:** ⬜ Pendiente

---

## 🟢 Growth (cuando tengas primeros usuarios)

### 7. Google Cloud Console (para OAuth)
- **Qué:** Crear proyecto en Google Cloud para habilitar "Continuar con Google" en la app
- **Requisitos:** Tarjeta de crédito (no cobra, solo verifica)
- **Dónde:** https://console.cloud.google.com
- **Luego:** Configurar OAuth consent screen + credenciales → darle las IDs a Kiro para implementar
- **Estado:** ⬜ Pendiente

### 8. Presencia en redes/comunidades
- **Qué:** Identificar y unirte a grupos de WhatsApp/Telegram/Facebook de latinos migrando a Alemania
- **Objetivo:** No spam — aportar valor y mencionar Klar naturalmente cuando alguien pregunte algo que la app resuelve
- **Grupos ejemplo:**
  - "Colombianos en Alemania"
  - "Latinos en Berlin/Munich/Frankfurt"
  - "Chancenkarte 2026"
  - r/germany, r/AskLatinAmerica en Reddit
- **Estado:** ⬜ Pendiente

### 9. Analytics y métricas
- **Qué:** Definir qué métricas importan y revisarlas semanalmente
- **Métricas clave:**
  - Visitantes únicos (Vercel Analytics — ya habilitado)
  - Usuarios registrados (Supabase dashboard)
  - Tasa de completar el selector de visa
  - Retención (vuelven a la semana?)
- **Estado:** ⬜ Parcial (Vercel Analytics activo, falta revisión)

---

## 📋 Decisiones pendientes del CEO

| Decisión | Opciones | Impacto |
|----------|----------|---------|
| ¿Lanzar público ahora o esperar dominio? | A) Lanzar con URL de Vercel / B) Esperar dominio propio | B es más profesional pero retrasa validación |
| ¿Persona natural o SAS? | A) Natural (simple) / B) SAS (escalable) | Solo importa cuando haya ingresos |
| ¿Cobrar desde el inicio o freemium? | A) Todo gratis 3 meses / B) Stripe desde día 1 | A valida demanda, B valida willingness to pay |
| ¿TikTok/Reels como canal? | A) Sí, hacer contenido / B) Solo grupos | A escala más pero requiere tiempo |

---

## Recordatorios

> **No necesitas todo esto para lanzar.** El producto está listo. Lo mínimo para empezar a distribuir es:
> 1. ✅ App funcional (ya está)
> 2. ⬜ Dominio comprado (5 min, $15)
> 3. ⬜ Compartir en 2-3 grupos de WhatsApp
>
> El resto se hace sobre la marcha, cuando haya tracción.

---

*Última actualización: 2026-07-06*
*Generado por Kiro para Juan David — CEO de Klar*
