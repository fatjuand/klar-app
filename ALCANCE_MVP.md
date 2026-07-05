# Landa — Alcance Detallado del MVP

## ¿Qué ES Landa?

Una plataforma web (y luego móvil) que guía a personas paso a paso en su proceso migratorio hacia Alemania. Combina:
- Asesoría migratoria automatizada (basada en reglas oficiales)
- Planificación financiera del proceso
- Gestión de documentos y checklists
- Información de empleo y vida en Alemania

Todo con un tono amigable, visual, y sin lenguaje burocrático.

---

## ¿Qué NO es Landa?

- NO es un asesor legal — no reemplaza un abogado de migración para casos complejos
- NO garantiza aprobación de visa — guía al usuario para que cumpla todos los requisitos
- NO hace trámites por el usuario — le dice exactamente qué hacer, cuándo y cómo
- NO es un blog — es una herramienta interactiva con progreso personalizado
- NO viola reglas migratorias — toda la información se basa en fuentes oficiales del gobierno alemán

---

## Módulos del MVP — Detalle Funcional

---

### MÓDULO 1: Selector de Visa Inteligente

**¿Qué hace?**
El usuario responde 8-12 preguntas simples y la app le dice exactamente qué tipo de visa le corresponde y por qué.

**Preguntas tipo:**
1. ¿Tienes título universitario? (Sí/No — si sí, ¿está reconocido en Alemania?)
2. ¿Cuántos años de experiencia laboral tienes? (0-2, 3-5, 5+)
3. ¿En qué sector trabajas? (IT, ingeniería, salud, construcción, otro...)
4. ¿Hablas alemán? (No, A1-A2, B1-B2, C1+)
5. ¿Tienes oferta de trabajo en Alemania? (Sí/No)
6. ¿Cuántos años tienes? (rango — relevante para Chancenkarte por puntos)
7. ¿Tienes experiencia comprobable en tu campo? (certificados, portafolio)
8. ¿Has vivido o trabajado antes en la UE?

**Resultado:**
- Visa recomendada (ej: "Chancenkarte — Tarjeta de Oportunidades")
- Puntaje si aplica (Chancenkarte requiere mínimo 6 puntos)
- Explicación en lenguaje simple de POR QUÉ esa visa
- Comparación visual con otras visas que casi aplican
- Botón: "Ver mi roadmap para esta visa →"

**Visas cubiertas en MVP (solo Alemania):**
- Chancenkarte (Opportunity Card) — por puntos
- Work Visa (con oferta de trabajo)
- EU Blue Card (profesionales calificados con oferta)
- Job Seeker Visa (si aún existe como opción)
- Freelance/Self-employed Visa
- Student Visa (para referencia/comparación)

---

### MÓDULO 2: Roadmap Personalizado

**¿Qué hace?**
Una vez que el usuario sabe su visa, ve TODOS los pasos del proceso en orden cronológico, con dependencias claras.

**Ejemplo de roadmap para Chancenkarte:**

```
Paso 1: Verificar elegibilidad (puntos)
  ├── ¿Título reconocido? → Anabin / KMK
  ├── ¿Experiencia suficiente?
  └── ¿Idioma certificado?

Paso 2: Reunir documentos base
  ├── Pasaporte vigente (mínimo 6 meses)
  ├── Título apostillado y traducido
  ├── Certificado de idioma (alemán o inglés)
  ├── CV en formato alemán (Europass o similar)
  └── Foto biométrica 3.5x4.5cm ⚠️

Paso 3: Abrir cuenta bloqueada (Expatrio/Fintiba)
  ├── Monto: ~11.208€ (2024/2025)
  ├── ⚠️ TIMING: No abrir hasta tener cita confirmada
  └── Tiempo de apertura: 3-5 días hábiles

Paso 4: Contratar seguro médico de viaje
  ├── Cobertura mínima requerida
  └── Opciones recomendadas

Paso 5: Agendar cita en la embajada
  ├── Plataforma: sistema de citas online
  ├── ⚠️ Se cae frecuentemente — intentar en madrugada hora CET
  ├── Disponibilidad promedio: 4-8 semanas de espera
  └── Documentos necesarios PARA LA CITA (no para la visa)

Paso 6: Preparar carpeta para la cita
  ├── Checklist completa (ver Módulo 3)
  ├── Orden de documentos sugerido
  └── Qué llevar extra "por si acaso"

Paso 7: Asistir a la cita
  ├── Qué esperar (duración, idioma, preguntas)
  ├── Tips de presentación
  └── Qué hacer si te piden algo adicional

Paso 8: Esperar resolución
  ├── Tiempo promedio: 4-12 semanas
  ├── Cómo consultar estado
  └── Qué hacer si se retrasa

Paso 9: Visa aprobada — preparar viaje
  ├── Comprar vuelo (tips de timing)
  ├── Buscar alojamiento temporal
  └── Primeros pasos al llegar
```

**Funcionalidades:**
- Cada paso se expande con detalle completo
- Indicador visual de progreso (barra, porcentaje)
- El usuario marca pasos como completados
- Dependencias visibles ("No puedes hacer Paso 5 sin completar Paso 2")
- Estimación de tiempo total y por paso
- Tips en cada paso (errores comunes, trucos)

---

### MÓDULO 3: Checklists Detalladas

**¿Qué hace?**
Cada paso del roadmap tiene una checklist con TODOS los items necesarios. Cada item incluye:
- Nombre del documento/requisito
- Descripción exacta (tamaño, formato, idioma)
- Si es crítico (⚠️ — si lo olvidas, pierdes la cita)
- Warning personalizado
- Link a fuente oficial donde obtenerlo
- Ejemplo visual cuando aplique

**FEATURE CLAVE: Separación de portales**

Cuando el usuario llega al paso de "Preparar cita en embajada", la app muestra UN BANNER DESTACADO:

```
┌──────────────────────────────────────────────────────────────┐
│ ⚠️  ATENCIÓN: Hay DOS listas de documentos.                 │
│     Necesitas AMBAS completas para tu cita.                  │
│                                                              │
│  📋 LISTA A — Portal de CITAS (lo que llevas el día)        │
│     Foto biométrica, formulario, pasaporte, comprobante     │
│                                                              │
│  📋 LISTA B — Expediente MIGRATORIO (tu respaldo de visa)   │
│     Título, cuenta bloqueada, certificado idioma, CV...     │
│                                                              │
│  ❌ Error común: enfocarse solo en Lista B y olvidar Lista A │
│     → Te devuelven en la embajada por algo tan simple como  │
│       una foto.                                              │
└──────────────────────────────────────────────────────────────┘
```

Ambas listas se muestran como tabs o secciones separadas pero IGUALMENTE VISIBLES. La app no deja avanzar sin confirmar que revisó ambas.

**Ejemplo — Checklist LISTA A (Portal de Citas):**

| # | Item | Crítico | Warning |
|---|------|---------|---------|
| 1 | Pasaporte original + copia | ⚠️ SÍ | Vigente mínimo 6 meses después de viaje |
| 2 | Foto biométrica 3.5x4.5cm | ⚠️ SÍ | Fondo blanco, sin lentes, reciente (<6 meses) |
| 3 | Formulario de solicitud firmado | ⚠️ SÍ | Descargar de web oficial, NO versiones viejas |
| 4 | Título universitario apostillado | ⚠️ SÍ | Con traducción jurada al alemán |
| 5 | Certificado de idioma | ⚠️ SÍ | Original — no sirve copia |
| 6 | CV en formato alemán | Recomendado | Máx 2 páginas, con foto profesional |
| 7 | Carta de motivación | Según embajada | En alemán o inglés según aplique |
| 8 | Comprobante cuenta bloqueada | ⚠️ SÍ | PDF de Expatrio/Fintiba con saldo |
| 9 | Seguro médico de viaje | ⚠️ SÍ | Cobertura mínima 30.000€ |
| 10 | Comprobante de cita | Recomendado | Print del email de confirmación |

**Funcionalidad interactiva:**
- Checkbox por cada item — se guarda el progreso
- Al marcar todo → mensaje: "✅ Estás listo para tu cita. Ve tranquilo."
- Si falta algo crítico → alerta: "⚠️ Te falta la foto biométrica. SIN ESTO TE DEVUELVEN."
- Contador: "8/10 completados — te faltan 2 items críticos"

---

### MÓDULO 4: Planificación Financiera

**¿Qué hace?**
Muestra cuánto dinero necesitas en TOTAL y en cada etapa, con timeline de cuándo debes tener cada monto disponible.

**Vista principal — Resumen financiero Chancenkarte:**

```
┌─────────────────────────────────────────────┐
│  INVERSIÓN TOTAL ESTIMADA: ~14.500€         │
│                                             │
│  ████████████████████░░░░  78% obligatorio  │
│                                             │
│  Desglose:                                  │
│  • Cuenta bloqueada:    11.208€  (obligat.) │
│  • Seguro médico viaje:    120€  (obligat.) │
│  • Traducciones juradas:   300€  (obligat.) │
│  • Apostillas:             150€  (obligat.) │
│  • Tasa de visa:            75€  (obligat.) │
│  • Vuelo (estimado):       600€  (variable) │
│  • Primer mes renta:     800€+   (variable) │
│  • Reserva emergencia:  1.000€   (recomend.)│
└─────────────────────────────────────────────┘
```

**Timeline financiero:**
- Mes 1-2: Ahorrar / conseguir dinero para cuenta bloqueada
- Mes 3: Abrir cuenta bloqueada (SOLO cuando tengas cita)
- Mes 3: Pagar traducciones y apostillas
- Semana de la cita: Pagar tasa de visa
- Visa aprobada: Comprar vuelo
- 1 semana antes de volar: Tener reserva de emergencia líquida

**Alertas tipo:**
- "⚠️ No bloquees dinero prestado antes de tener cita — puedes pagar intereses por meses sin necesidad"
- "💡 Si tu cita es en agosto y hoy es junio, tienes 8 semanas para reunir el dinero"
- "⚠️ La cuenta bloqueada libera ~934€/mes al llegar a Alemania — planifica que no puedes acceder a todo de golpe"

**Gráficas:**
- Torta: distribución del gasto (obligatorio vs variable)
- Timeline: cuándo sale cada gasto
- Comparativa: costo por ciudad de destino (Berlín vs Munich vs Frankfurt)

---

### MÓDULO 5: FAQ Inteligente

**¿Qué hace?**
Preguntas frecuentes organizadas por categoría, con tono de amigo que ya pasó por esto. Buscador incluido.

**Categorías:**
- 📄 Documentos
- 💰 Finanzas y cuenta bloqueada
- 🏛️ Embajada y citas
- 🏠 Vivienda en Alemania
- 💼 Empleo y trabajo
- 🎓 Reconocimiento de títulos
- 🗣️ Idioma alemán
- ✈️ Viaje y primeros días

**Formato de cada FAQ:**

> **"¿Cuándo debería abrir la cuenta bloqueada?"**
>
> La respuesta corta: cuando tengas cita confirmada en la embajada. No antes.
>
> ¿Por qué? Porque la cuenta congela tu dinero (~11.208€) y si tu cita se retrasa 2 meses, tienes ese dinero inaccesible. Si lo pediste prestado, estás pagando intereses sin necesidad.
>
> **Timeline sugerido:**
> 1. Consigue cita → 2. Abre cuenta (toma 3-5 días) → 3. Asiste a la cita con el comprobante
>
> **Error común:** Abrir la cuenta primero "para tener todo listo" y luego descubrir que la cita más cercana es en 2 meses.
>
> 💡 **Tip:** Expatrio y Fintiba son las dos opciones principales. Expatrio tiene proceso digital completo, Fintiba es un poco más barato. Ambas son aceptadas.

**Funcionalidades:**
- Búsqueda por texto libre ("foto embajada" → encuentra la FAQ relevante)
- FAQ relacionadas al final de cada respuesta
- Enlace al paso del roadmap donde aplica
- Votar "¿Te fue útil?" (para mejorar contenido)
- Categorías con badges: "12 preguntas sobre finanzas"

---

### MÓDULO 6: Informes de Empleo y Vida

**¿Qué hace?**
Sección de artículos/informes con datos actualizados sobre vivir y trabajar en Alemania.

**Informes del MVP:**

1. **"Plataformas de empleo en Alemania"**
   - LinkedIn, StepStone, Indeed.de, XING, Make it in Germany
   - Cuál usar según tu sector
   - Tips para cada una

2. **"Tu CV en formato alemán"**
   - Diferencias con CV latinoamericano
   - Template descargable
   - Foto sí o no (spoiler: en Alemania sí)
   - Ejemplo real anonimizado

3. **"Salarios por profesión y ciudad"**
   - Tabla comparativa con gráfica de barras
   - IT, ingeniería, salud, finanzas, manufactura
   - Berlín vs Munich vs Hamburg vs Frankfurt
   - Salario bruto vs neto (impuestos alemanes)

4. **"Costo de vida por ciudad"**
   - Renta promedio, transporte, comida, seguro
   - Gráfica de torta por ciudad
   - Comparación con ciudades latinas (Bogotá, CDMX, Buenos Aires)

5. **"Empresas que patrocinan visa"**
   - Lista por sector
   - Cómo identificarlas en ofertas de trabajo
   - Tips para aplicar

6. **"Reconocimiento de títulos: guía paso a paso"**
   - Anabin (base de datos de títulos)
   - KMK (evaluación formal)
   - Cuándo necesitas reconocimiento y cuándo no
   - Costos y tiempos

**Funcionalidades:**
- Gráficas interactivas (Chart.js o Recharts)
- Filtros por ciudad/profesión
- Fecha de última actualización visible (genera confianza)
- Fuentes citadas (gobierno alemán, Destatis, etc.)

---

### MÓDULO 7: Sistema de Alertas y Timeline

**¿Qué hace?**
Notificaciones personalizadas basadas en el progreso del usuario y las fechas que ingresa.

**Tipos de alerta:**

| Tipo | Ejemplo | Cuándo |
|------|---------|--------|
| Deadline | "Tu cita es en 15 días. ¿Ya tienes los 10 documentos?" | X días antes de fecha clave |
| Reminder | "Recuerda: la foto biométrica debe ser reciente (<6 meses)" | Al completar paso previo |
| Tip financiero | "Si tu cita es el 18/ago, el último día seguro para abrir Expatrio es el 10/ago" | Basado en fechas del usuario |
| Warning | "Falta 1 semana para tu cita y tienes 3 items críticos sin completar" | Automático por progreso |
| Info | "La embajada de Bogotá publicó nuevos horarios de atención" | Actualizaciones manuales |

**Canales:**
- In-app (notificaciones dentro de Landa)
- Email (resumen semanal o alertas urgentes)
- Push notifications (cuando tengamos app móvil)

---

## Alcance que NO entra en MVP (Versión 2.0+)

- Chat con IA (tipo asistente conversacional)
- Comunidad / foro de usuarios
- Marketplace de servicios (traductores, asesores, etc.)
- App nativa (iOS/Android — va con Expo después)
- Soporte para más países (Canadá, Australia, España...)
- Multi-idioma (inglés, portugués, alemán)
- Integración directa con embajadas (no es viable ahora)
- Tracking automático de estado de visa

---

## Métricas de Éxito del MVP

| Métrica | Objetivo |
|---------|----------|
| Usuarios registrados (mes 1) | 50 |
| Usuarios que completan selector de visa | 70% de registrados |
| Usuarios que usan checklist activamente | 40% |
| NPS (satisfacción) | > 8/10 |
| Usuarios que pagarían (encuesta) | > 30% |
| Tiempo promedio en la app | > 5 minutos |

---

## Fuentes de Información (Confiabilidad)

Toda la información de Landa DEBE venir de fuentes oficiales verificables:

1. **make-it-in-germany.com** — portal oficial del gobierno alemán para migración laboral
2. **auswaertiges-amt.de** — Ministerio de Relaciones Exteriores (requisitos de visa)
3. **bamf.de** — Oficina Federal de Migración y Refugiados
4. **anabin.kmk.org** — reconocimiento de títulos
5. **destatis.de** — estadísticas oficiales (salarios, costos)
6. **Embajada alemana local** — requisitos específicos por país de origen

**Regla:** Si no hay fuente oficial, se marca como "información basada en experiencias de usuarios" y NUNCA se presenta como regla migratoria.
