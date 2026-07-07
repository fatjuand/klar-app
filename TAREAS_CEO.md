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

## 🔵 Estrategia de negocio (ideas validadas en sesión 7)

### 10. Programa de Aliados — Asesores de Migración
- **Qué:** Convertir asesores en canal de distribución, no en enemigos
- **Modelo:** Asesores refieren clientes a Klar → 30% comisión + panel de seguimiento
- **Implementación mínima:**
  - Página `/asesores` — landing "¿Eres asesor? Únete como aliado"
  - Link de referido con código del asesor
  - Mensaje en la app: "¿Necesitas ayuda personalizada? Conecta con un asesor certificado"
- **Pitch clave:** "Klar prepara a tu cliente ANTES de que te contacte. Tú cobras por estrategia, no por responder '¿qué es un Sperrkonto?'"
- **Estado:** ⬜ Pendiente (implementar cuando haya tracción)

### 11. Sistema de referidos (usuarios)
- **Qué:** "Invita a un amigo → 1 mes gratis para ti"
- **Por qué:** Canaliza el impulso de compartir cuenta en crecimiento legítimo
- **Implementación:** Código único por usuario → si alguien se registra con ese código → mes gratis para ambos
- **Estado:** ⬜ Pendiente

### 12. Protección anti-sharing (suave)
- **Estrategia elegida:** NO bloquear, hacer que compartir no tenga sentido
- **Razones naturales por las que no se comparte:**
  - Progreso personalizado (mi visa, mi universidad, mi ciudad)
  - €9.99/mes es demasiado barato para molestarse en compartir login
  - Premium €29.99 único — no hay qué dividir
- **Implementación técnica (opcional futuro):**
  - Notificación amigable si login simultáneo: "¿Eres tú en otro dispositivo?"
  - Sin límite de dispositivos propios (celular + laptop es legítimo)
  - NUNCA: bloqueo por IP, captchas agresivos, emails amenazantes
- **Estado:** ⬜ Pendiente (no urgente — el producto ya se protege solo)

### 13. Partnerships B2B
- **Expatrio / Fintiba:** Referir usuarios para cuenta bloqueada → comisión por apertura
- **Universidades LATAM:** Ofrecer Klar a sus egresados que quieran migrar
- **Empresas que recolocan:** Panel corporativo para HR que mueve empleados a Alemania
- **Estado:** ⬜ Pendiente (año 2-3)

### 14. Expansión geográfica (destinos)
- **Año 2-3:** Agregar Canadá, Australia, Países Bajos como destinos
- **Mismo modelo:** selector visa + hoja de ruta + calculadora por país destino
- **Ventaja:** La infraestructura ya está, solo cambia el contenido
- **Estado:** ⬜ Pendiente (después de consolidar Alemania)

### 15. Modo oscuro (dark mode)
- **Qué:** Implementar tema oscuro completo en toda la app
- **Por qué después:** La paleta actual está diseñada para modo claro (cream, sand, naranja). Dark mode requiere rediseñar colores, bordes, sombras por componente. No es bloqueante para lanzar.
- **Implementación:** Tailwind `dark:` classes + toggle en navbar + preferencia guardada en localStorage
- **Estado:** ⬜ Pendiente (post-lanzamiento, cuando usuarios lo pidan)

### 16. Proyección financiera documentada
- **Escenario conservador 5 años:** ~€376,000
- **Escenario optimista 5 años:** ~€1,440,000
- **Margen neto:** ~95% (no hay inventario, no hay empleados, costo marginal ≈ €0)
- **Break-even:** 100 usuarios pagos/mes = €13,500/año (cubre costos de vida)
- **Estado:** Documentado en conversación, pendiente archivo formal

---

*Última actualización: 2026-07-06*
*Generado por Kiro para Juan David — CEO de Klar*

---

## 📈 Estrategia de Precios — Roadmap de Incrementos

### Precios actuales (julio 2026):
| Plan | Precio | Modelo |
|------|--------|--------|
| Gratis | €0 | Limitado |
| Explorador | €24.99/mes | Suscripción mensual |
| Pro | €69.99 único | De por vida |

### Fase 2 — Subir cuando haya tracción (100-500 usuarios):
| Plan | Precio nuevo | Condición para subir |
|------|-------------|---------------------|
| Explorador | €29.99/mes | 10+ testimonios reales |
| Pro | €79.99 único | 200+ usuarios registrados |
| Nota: | "Los primeros 100 pagaron precio fundador" | Urgencia + exclusividad |

### Fase 3 — Consolidado (500+ usuarios):
| Plan | Precio nuevo | Condición para subir |
|------|-------------|---------------------|
| Explorador | €34.99/mes | Chat IA personalizado incluido |
| Pro | €99.99 único | App móvil + comunidad activa |
| Empresas | €99/empleado | Panel B2B para HR |

### Regla de oro:
> Precio máximo = 1% del gasto total del proceso (€12.000 × 1% = €120). Más de eso y compites con asesores humanos.

---

## 🚀 Ideas para Aumentar Valor (justifican subida de precio)

### Para Fase 2:
- [ ] Chat IA personalizado (responde preguntas del proceso)
- [ ] Comparador "lo que pide la embajada vs lo que tienes"
- [ ] Notificaciones push (recordatorios de deadlines)
- [ ] Guía paso a paso del portal digital.diplo.de
- [ ] +200 universidades en Anabin

### Para Fase 3:
- [ ] App móvil (Expo/React Native)
- [ ] Comunidad de usuarios (foro/chat entre migrantes)
- [ ] Marketplace de asesores certificados
- [ ] Soporte humano por chat (incluido en Pro)
- [ ] Partnerships con Expatrio/Fintiba (comisión por apertura)
- [ ] Multi-idioma (inglés, portugués)

### Para subir a €149+ (Fase 4):
- [ ] Klar Card (tarjeta para migrantes, partnership bancario)
- [ ] Acompañamiento 1:1 automatizado (IA + humano)
- [ ] Garantía de satisfacción ("si no te aprueban la visa, te devolvemos el dinero")

---

*Última actualización: 2026-07-07*
