# Tareas del CEO — Juan David Betancur

## Estado General del Proyecto — 6 julio 2026

### 🟢 Klar está LISTO para usuarios

| Métrica | Valor |
|---------|-------|
| **Páginas en producción** | 15 |
| **Tests pasando** | 64 (34 backend + 30 frontend) |
| **Universidades en Anabin** | 93 (6 países: CO, MX, PE, CL, AR, BR) |
| **Idioma** | 100% español |
| **Carga** | Instantánea (offline mode) |
| **Auth** | ✅ Funcionando (email + password) |
| **Dominio** | ✅ soyklar.com (propagando DNS) |
| **Costo mensual** | $0 (excepto centavos por OpenAI) |
| **Deploy** | Automático (push = live en 2 min) |

### URLs
- **Producción:** https://www.soyklar.com (propagando) / https://klar-app-tawny.vercel.app (activo)
- **Repo:** github.com/fatjuand/klar-app (privado)
- **Auth:** Supabase (nbiamddgjbyqufganotn.supabase.co)
- **Analytics:** Vercel Dashboard

### Lo que funciona HOY
1. Selector de visa inteligente (8 preguntas → resultado + compartir)
2. Hoja de ruta 12 pasos con progreso guardado
3. Lista de documentos embajada (Lista A + Lista B)
4. Plan financiero detallado con tiempos
5. Cronograma personalizado (cuenta regresiva)
6. FAQ (20 preguntas)
7. Guía de empleo por sector + CV alemán
8. Alertas de citas embajada (crowdsourced)
9. Buscador de universidades Anabin (93 unis)
10. Validador de diploma con IA (GPT-4o Vision)
11. Auth (registro + login + sync en la nube)
12. Perfil "Mi Proceso" con dashboard
13. Página de planes/pricing
14. Mensajes motivacionales
15. Botón compartir resultado (WhatsApp/nativo)

### Lo que falta para MONETIZAR
- [ ] Stripe (cobrar €14.99/mes o €29.99 único)
- [ ] Google OAuth (login rápido — requiere tarjeta Google Cloud)
- [ ] Notificaciones push (Firebase — feature grande)

### Lo que falta para CRECER
- [ ] Compartir en comunidades WhatsApp/Telegram
- [ ] Contenido TikTok/Reels (opcional)
- [ ] Más universidades (+200 de LATAM)
- [ ] Guía paso a paso del portal digital.diplo.de
- [ ] Validador de documentos v2.0

---

## Contexto
Estas son tareas administrativas, legales y de negocio que NO se resuelven con código. Son responsabilidad tuya como fundador/CEO de Klar. Kiro te las documenta y recuerda, pero tú las ejecutas.

---

## 🔴 Urgentes (hacer antes de lanzar públicamente)

### 1. ~~Comprar dominio~~
- **Estado:** ✅ COMPLETADO
- **Dominio:** soyklar.com
- **Registrador:** Porkbun
- **Precio:** $11.08 USD/año
- **DNS:** Apuntando a Vercel (ns1.vercel-dns.com, ns2.vercel-dns.com)
- **Propagación:** En proceso (~1-48h)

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

> **El producto está LISTO. La prioridad #1 ahora es DISTRIBUCIÓN:**
> 1. ✅ App funcional (15 páginas, auth, diploma IA)
> 2. ✅ Dominio comprado (soyklar.com)
> 3. ⬜ Compartir en 2-3 grupos de WhatsApp ← **SIGUIENTE PASO**
> 4. ⬜ Medir si la gente lo usa (Vercel Analytics)
> 5. ⬜ Si hay tracción → implementar Stripe
>
> **No desarrolles más features hasta validar demanda.** El código está listo. Ahora toca vender.

---

## Sesión de hoy — 6 julio 2026

### Completado por Kiro:
- ✅ Validador diploma IA (fix OPENAI_API_KEY vacía en Vercel)
- ✅ Buscador Anabin migrado a Vercel serverless
- ✅ Auth reparado (Supabase confirm email desactivado)
- ✅ Railway auto-deploy desactivado (no más emails de build failed)
- ✅ Archivos basura eliminados del repo
- ✅ Carga instantánea (offline mode automático — sin skeletons)
- ✅ Paleta nueva: verde menta + navy + naranja CTAs
- ✅ Inglés residual eliminado (13 archivos, todo en español)
- ✅ +42 universidades Anabin (Chile, Argentina, Brasil)
- ✅ Documento de arquitectura para aprendizaje
- ✅ Botón "Compartir resultado" (WhatsApp/nativo)
- ✅ robots.txt + Open Graph mejorado (SEO)
- ✅ Dominio soyklar.com comprado y conectado a Vercel

### Completado por el CEO:
- ✅ OPENAI_API_KEY configurada en Vercel
- ✅ Confirm email desactivado en Supabase
- ✅ Railway auto-deploy desactivado
- ✅ Dominio soyklar.com comprado en Porkbun
- ✅ Nameservers apuntados a Vercel

---

*Última actualización: 2026-07-06*
*Generado por Kiro para Juan David — CEO de Klar*
