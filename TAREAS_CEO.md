# Tareas del CEO — Juan David Betancur

## Estado General del Proyecto — 6 julio 2026

### 🟢 Klar está LISTO para usuarios

| Métrica | Valor |
|---------|-------|
| **Páginas en producción** | 15+ (con headers visuales) |
| **Tests pasando** | 64 (34 backend + 30 frontend) |
| **Universidades en Anabin** | 93 (6 países: CO, MX, PE, CL, AR, BR) |
| **FAQ** | 40 preguntas (con filtro por etapa) |
| **Idioma** | 100% español |
| **Carga** | Instantánea (offline mode) |
| **Auth** | ✅ Funcionando (email + password) |
| **Dominio** | ✅ soyklar.com (live, SSL activo) |
| **Costo mensual** | $0 (excepto centavos por OpenAI) |
| **Deploy** | Automático (push = live en 2 min) |

### URLs
- **Producción:** https://www.soyklar.com ✅ (live, SSL activo)
- **Alternativa:** https://klar-app-tawny.vercel.app (siempre funciona)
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

### 1. ~~Comprar dominio + DNS~~
- **Estado:** ✅ COMPLETADO
- **Dominio:** soyklar.com
- **Registrador:** Porkbun (https://porkbun.com/account/domainsSpeedy)
- **Precio:** $11.08 USD/año (expira 2027-07-06)
- **DNS:** A record → 76.76.21.21 + CNAME www → cname.vercel-dns.com
- **SSL:** ✅ Generado por Vercel automáticamente
- **URL live:** https://www.soyklar.com ✅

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
> 2. ✅ Dominio live (https://www.soyklar.com)
> 3. ✅ Stripe test funcional
> 4. ⬜ Compartir en 2-3 grupos de WhatsApp ← **SIGUIENTE PASO**
> 5. ⬜ Medir si la gente lo usa (Vercel Analytics)
> 6. ⬜ Si hay tracción → activar Stripe live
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
- ✅ DNS configurado (A + CNAME → Vercel)
- ✅ Primera sesión de QA real con tester (novia) — 21 hallazgos reportados y resueltos en tiempo real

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

## 🔴🔴 LEGALIZACIÓN — URGENTE ANTES DE COBRAR (feedback Jonathan, 8 julio 2026)

> **"El copy tienes que hacerlo legal sino no sirve de nada"** — Jonathan Albert
> 
> Sin esto, Stripe puede cerrarte la cuenta y un usuario puede demandarte a ti personalmente.

### 17. Registrar empresa en Cámara de Comercio ← PRIMER PASO
- **Qué:** Registrar SAS unipersonal (o Persona Natural con actividad económica)
- **Recomendación:** SAS unipersonal si vas a facturar internacionalmente (Stripe)
- **Dónde:** Cámara de Comercio de Medellín — https://www.camaramedellin.com.co/crear-empresa
- **Costo:** ~$300.000 - $500.000 COP (constitución + matrícula mercantil)
- **Tiempo:** 1-3 días hábiles
- **Necesitas:** Cédula, RUT (se genera en la misma Cámara), documento de constitución
- **Resultado:** NIT empresarial + matrícula mercantil → puedes facturar legalmente
- **IMPORTANTE:** Sin esto NO puedes activar Stripe en modo live en Colombia
- **Estado:** ⬜ PENDIENTE — HACER ESTA SEMANA

### 18. Obtener RUT de la empresa
- **Qué:** Registro Único Tributario ante la DIAN
- **Dónde:** Se genera automáticamente con el registro en Cámara de Comercio (o en https://www.dian.gov.co)
- **Para qué:** Facturar legalmente, declarar impuestos, abrir cuenta bancaria empresarial
- **Estado:** ⬜ PENDIENTE (sale con el paso 17)

### 19. Abrir cuenta bancaria empresarial
- **Qué:** Cuenta corriente a nombre de la SAS
- **Dónde:** Bancolombia, Davivienda, o banco digital (RappiPay Business, Bold)
- **Para qué:** Stripe necesita depositar los pagos en una cuenta empresarial
- **Requisitos:** NIT + certificado de existencia de Cámara de Comercio + RUT
- **Estado:** ⬜ PENDIENTE

### 20. Activar Stripe en modo live
- **Qué:** Pasar de test keys a live keys para cobrar de verdad
- **Dónde:** https://dashboard.stripe.com/account/onboarding
- **Requisitos:** Entidad legal, cuenta bancaria, documento de identidad
- **Estado:** ⬜ PENDIENTE (depende de pasos 17-19)

### 21. Revisar textos legales con abogado (opcional pero recomendado)
- **Qué:** Un abogado colombiano revise los 3 documentos que Kiro creó:
  - `/terminos` — Términos y Condiciones
  - `/privacidad` — Política de Privacidad (GDPR + Ley 1581)
  - `/impressum` — Aviso legal alemán
- **Dónde:** Cualquier abogado de derecho comercial/digital. Options:
  - Plataformas: https://www.legalario.com o https://www.iubenda.com (generadores)
  - Abogado freelance en Medellín (~$200.000 - $500.000 COP por revisión)
- **MÍNIMO:** Si no quieres abogado, al menos actualiza el Impressum con la razón social real cuando la tengas
- **Estado:** ⬜ PENDIENTE

### 22. Crear email empresarial hola@soyklar.com
- **Qué:** Email real que funcione (actualmente es placeholder en los documentos legales)
- **Opciones:**
  - Zoho Mail gratis: https://www.zoho.com/mail/zohomail-pricing.html (1 usuario gratis con dominio propio)
  - Google Workspace: $6 USD/mes — https://workspace.google.com
  - Porkbun email forwarding: gratis si solo necesitas recibir (forwards a tu Gmail)
- **Configuración:** Agregar registros MX en Porkbun para soyklar.com
- **Estado:** ⬜ PENDIENTE

### Orden de ejecución:
```
1. Ir a Cámara de Comercio → SAS + NIT + RUT (1-3 días)
2. Abrir cuenta bancaria empresarial (3-7 días)  
3. Configurar email hola@soyklar.com (30 min)
4. Activar Stripe live con datos empresariales (1 hora)
5. Actualizar Impressum con razón social real (5 min — Kiro lo hace)
6. (Opcional) Revisar con abogado los 3 documentos legales
```

> **Inversión total estimada:** ~$800.000 COP (~$200 USD) + 1 semana de trámites
> **Retorno:** Poder cobrar legalmente, protección personal, credibilidad ante usuarios

### 23. Crear cuentas de redes sociales y correo (feedback Jonathan)
- **Correo:** Crear soyklar@gmail.com (para redes sociales y contacto inicial)
  - Dónde: https://accounts.google.com/signup
  - Tip: Después cuando tengas dominio configurado, puedes usar hola@soyklar.com como email principal
- **Instagram:** Crear @soyklar
  - Dónde: https://www.instagram.com
  - Usar el correo soyklar@gmail.com
  - Bio: "Tu camino a Alemania, sin sorpresas. 🇨🇴🇲🇽🇵🇪→🇩🇪 | Guía paso a paso para latinos"
  - Link en bio: https://www.soyklar.com
- **TikTok:** Crear @soyklar
  - Dónde: https://www.tiktok.com/signup
  - Contenido: videos cortos tipo "3 cosas que nadie te dice de la Chancenkarte", "Error #1 en la embajada"
- **Facebook:** Crear página "Klar — Tu camino a Alemania"
  - Dónde: https://www.facebook.com/pages/create
  - Para los grupos de Facebook de colombianos/latinos en Alemania
- **Por qué importa:** Las redes son el canal de distribución gratuito más poderoso. Sin presencia ahí, nadie te encuentra.
- **Orden:** Gmail → Instagram → TikTok → Facebook (de más a menos importante para tu público)
- **Estado:** ⬜ PENDIENTE — hacer hoy (15 min total)

### 24. Logo profesional para Klar
- **Qué:** Definir logo definitivo con la novia (ella es ilustradora/tatuadora) o con IA generativa
- **Lo que ya hay:** Kiro creó un isotipo SVG provisional (K con flechas en círculo navy+naranja) — funciona pero es placeholder
- **Hablar con la novia:** Pedirle ideas/bocetos. Ella conoce la dirección visual que quiere para Klar
- **Opciones si lo hacen con IA:**
  - Ideogram.ai (gratis, bueno con texto en logos) — https://ideogram.ai
  - Looka ($20 una vez, te da SVG + variantes) — https://looka.com
- **Entregables necesarios:**
  - Logo completo (isotipo + "Klar" texto)
  - Isotipo solo (para favicon, app icon, avatar)
  - Versión blanca (para fondos oscuros)
  - Formatos: SVG + PNG 512px + PNG 192px + favicon 32px
- **Una vez listo:** Decirle a Kiro y él lo integra en navbar, landing, favicon, OG image, PWA icons
- **Estado:** ⬜ PENDIENTE — hablar con la novia esta semana

---

*Última actualización: 2026-07-08*

---

## 🎯 PLAN €1.000.000 — Ruta en 3-4 años

### Mentalidad:
> "El millón no viene de vender €69.99 uno a uno. Viene de expandir geografía, cobrar a empresas, y generar comisiones de partnerships."

---

### Año 1 (2026-2027): Validar + Sobrevivir — Meta: €30.000

| Trimestre | Foco | Meta de ingreso |
|-----------|------|-----------------|
| Q3 2026 | Lanzar + primeros 100 usuarios + feedback | €1.000 |
| Q4 2026 | SEO posicionado + Stripe live + 50 pagos | €5.000 |
| Q1 2027 | Comunidad activa + YouTube + 100 pagos/mes | €10.000 |
| Q2 2027 | Referidos + partnerships creadores + 150 pagos/mes | €15.000 |

**Palancas Año 1:**
- [ ] SEO dominando keywords en español (Chancenkarte, cuenta bloqueada, visa Alemania)
- [ ] 3-5 YouTubers latinos como afiliados
- [ ] Comunidad WhatsApp con 500+ miembros
- [ ] Google Ads rentables (CPA < €10)

---

### Año 2 (2027-2028): Escalar + Expandir — Meta: €200.000

| Palanca | Ingreso estimado |
|---------|-----------------|
| B2C Alemania (español) — base instalada | €60.000 |
| + Canadá como destino (mismo modelo) | €40.000 |
| + Países Bajos como destino | €30.000 |
| + B2B empresas (€99-500/empleado) | €50.000 |
| + Partnerships Expatrio/Fintiba (comisión por apertura) | €20.000 |

**Palancas Año 2:**
- [ ] App móvil (Expo) — duplica retención
- [ ] Multi-idioma (inglés) — captura India, Filipinas, Nigeria
- [ ] Panel B2B para empresas que recolocan empleados
- [ ] Partnership con Expatrio (comisión €20-50 por cada cuenta abierta via Klar)
- [ ] Partnership con Wise (comisión por primera transferencia)
- [ ] Chat IA personalizado (justifica subida de precio)
- [ ] Contratar 1 persona (community manager / contenido)

---

### Año 3 (2028-2029): Dominar + Multiplicar — Meta: €500.000

| Palanca | Ingreso estimado |
|---------|-----------------|
| B2C multi-país (5 destinos × 3 idiomas) | €200.000 |
| B2B corporativo (50 empresas × €5.000/año) | €250.000 |
| Marketplace asesores (20% comisión) | €30.000 |
| Partnerships financieros (bancos, seguros) | €50.000 |

**Palancas Año 3:**
- [ ] 5 países destino (Alemania, Canadá, Países Bajos, Australia, España)
- [ ] 3 idiomas (español, inglés, portugués)
- [ ] Marketplace de asesores certificados (Klar toma 20% de cada sesión)
- [ ] "Klar for Business" — plan corporativo para HR
- [ ] Equipo de 3-5 personas
- [ ] Posible ronda de inversión ángel (€100-300K por 10-15% equity)

---

### Año 4 (2029-2030): El Millón — Meta: €400.000+ (acumulado ~€1M)

| Palanca | Ingreso estimado |
|---------|-----------------|
| Todo lo anterior escalado | €300.000 |
| Klar Card (partnership bancario para migrantes) | €50.000 |
| Data insights (vender datos anonimizados a gobiernos) | €30.000 |
| Cursos integrados (idiomas, certificaciones) | €40.000 |

**Acumulado al final del Año 4: ~€1.000.000+**

---

### 📊 Resumen Visual

```
Año 1:  ██░░░░░░░░░░░░░░░░░░  €30K   (validar)
Año 2:  ████████░░░░░░░░░░░░  €200K  (escalar)
Año 3:  ██████████████░░░░░░  €500K  (dominar)
Año 4:  ████████████████████  €1M+   (multiplicar)
```

---

### 🔑 Las 5 decisiones que definen si llegas al millón:

1. **¿Expandes a más países?** — Cada país es una nueva vertical de €50-100K/año
2. **¿Cobras a empresas?** — B2B es donde está el dinero grande (€99-500/empleado)
3. **¿Generas partnerships?** — Comisiones pasivas (Expatrio, Wise, seguros) escalan sin esfuerzo
4. **¿Inviertes en equipo?** — Solo no puedes pasar de €200K/año. Con equipo sí.
5. **¿No abandonas?** — El 90% de founders abandonan en el año 1. Si sigues, ganas.

---

### ⚡ Lo que haces MAÑANA que te acerca al millón:

1. Resolver DNS (5 min)
2. Mandar app a 3 grupos de WhatsApp (15 min)
3. Publicar en Reddit respondiendo una pregunta de migración (10 min)

**Cada uno de estos pasos parece pequeño. Pero son los primeros 3 ladrillos de un edificio de €1M.**

---

*Documento de visión — Juan David Betancur Molina, CEO Klar*
*7 de julio de 2026, 3:00 AM — la noche que decidí ir por el millón.*
