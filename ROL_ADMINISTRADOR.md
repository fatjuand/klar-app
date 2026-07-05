# Landa — Rol del Administrador (CEO Juan David)

## Principio Fundamental

> El administrador NUNCA busca información. Solo APRUEBA o RECHAZA lo que el sistema le trae.
> Esfuerzo máximo por acción: 30 segundos. Un click.

---

## ¿Qué hace el sistema automáticamente? (sin ti)

| Tarea | Cómo lo hace | Frecuencia |
|-------|-------------|-----------|
| Monitorear fuentes oficiales | Bot de scraping revisa URLs guardadas | Diario/Semanal |
| Detectar cambios en montos/reglas | Compara texto actual vs último guardado | Automático |
| Recibir reportes de usuarios | "Este dato está desactualizado" | Tiempo real |
| Extraer nuevo valor con IA | Lee la fuente y propone el cambio | Al detectar diferencia |
| Alertar si un dato lleva +3 meses sin verificar | Timer interno | Automático |
| Mostrar warning al usuario si dato no verificado | Bandera en la UI | Automático |

---

## ¿Qué haces TÚ como administrador?

### Acción 1: Aprobar cambios detectados (~30 seg cada uno)

Recibes una notificación (push/email/panel admin):

```
📢 Cambio detectado — Cuenta Bloqueada

Valor anterior: €11.904/año
Valor nuevo detectado: €12.XXX/año
Fuente: make-it-in-germany.com/es/visa/blocked-account
Detectado: 04/01/2027

[✅ Aprobar]  [❌ Rechazar]  [👀 Revisar después]
```

Si apruebas → se actualiza para todos los usuarios al instante.
Si rechazas → queda como estaba (falso positivo del bot).
Si revisas después → te vuelve a recordar en 48h.

---

### Acción 2: Revisar reportes de usuarios (~1 min cada uno)

Cuando 3+ usuarios reportan que algo está desactualizado:

```
📢 Reporte de usuarios — Seguro médico mínimo

3 usuarios reportaron: "El monto mínimo de seguro cambió"
Evidencia adjunta: screenshot de la web oficial
Valor actual en Landa: €120/mes
Valor reportado: €135/mes

[✅ Actualizar a €135]  [🔍 Verificar en fuente]  [❌ Descartar]
```

---

### Acción 3: Confirmar datos que no han cambiado (~10 seg)

El sistema te pregunta periódicamente:

```
📋 Verificación rutinaria — 5 datos por revisar

1. Puntos mínimos Chancenkarte: 6 → ¿Sigue vigente? [✅ Sí] [✏️ Cambió]
2. Tasa de visa embajada: €75 → ¿Sigue vigente? [✅ Sí] [✏️ Cambió]
3. Tiempo procesamiento: 6-12 semanas → ¿Sigue vigente? [✅ Sí] [✏️ Cambió]
...
```

Un click por dato. 5 datos = 1 minuto máximo.

---

### Acción 4: Agregar contenido nuevo (cuando tú quieras)

Esto SÍ requiere más esfuerzo, pero solo cuando quieras expandir:
- Agregar una FAQ nueva
- Escribir un informe nuevo (ej: "Mejores ciudades para IT en 2027")
- Agregar un paso nuevo al roadmap si cambia alguna ley

Para esto el panel admin tiene:
- Editor con plantilla (no arrancas de cero)
- Sugerencias de IA: "Basado en las preguntas frecuentes de los usuarios, te sugerimos crear una FAQ sobre X"
- Draft → Preview → Publicar

---

## Tiempo total estimado como administrador

| Frecuencia | Tarea | Tiempo |
|-----------|-------|--------|
| Diario | Revisar notificaciones (si hay) | 0-2 min |
| Semanal | Aprobar/rechazar cambios detectados | 5-10 min |
| Mensual | Verificación rutinaria de datos clave | 10-15 min |
| Cuando quieras | Agregar contenido nuevo | 30-60 min por pieza |

**Total semanal estimado: 10-20 minutos.**
El resto lo hace el bot + los usuarios + la IA.

---

## Responsabilidades por Módulo

### Módulo 1: Selector de Visa
| Dato | Cambia cada... | Quién detecta | Tú qué haces |
|------|---------------|---------------|---------------|
| Tipos de visa disponibles | Raro (cuando hay ley nueva) | Bot + noticias | Aprobar agregar/quitar visa |
| Puntos requeridos Chancenkarte | Raro | Bot monitorea make-it-in-germany | Aprobar si cambia |
| Preguntas del selector | Nunca (a menos que cambie un tipo de visa) | — | Solo si agregas visa nueva |

### Módulo 2: Roadmap
| Dato | Cambia cada... | Quién detecta | Tú qué haces |
|------|---------------|---------------|---------------|
| Orden de pasos | Raro | Bot + usuarios | Aprobar reordenamiento |
| Nuevos requisitos en un paso | Variable | Bot monitorea embajadas | Aprobar agregar requisito |
| Tiempos estimados | Trimestral | Usuarios reportan, IA promedia | Aprobar nuevo estimado |

### Módulo 3: Checklists
| Dato | Cambia cada... | Quién detecta | Tú qué haces |
|------|---------------|---------------|---------------|
| Items requeridos por embajada | Variable (por país) | Bot monitorea cada embajada | Aprobar cambio |
| Warnings/tips | Cuando alguien reporta algo nuevo | Usuarios + tu experiencia | Agregar tip manualmente |
| Links a fuentes oficiales | Si cambia URL | Bot detecta links rotos | Aprobar nuevo link |

### Módulo 4: Finanzas
| Dato | Cambia cada... | Quién detecta | Tú qué haces |
|------|---------------|---------------|---------------|
| Monto cuenta bloqueada | Anual (enero) | Bot | Un click: aprobar |
| Monto mensual liberado | Anual | Bot | Un click: aprobar |
| Costo seguro médico | Anual | Bot | Un click: aprobar |
| Tasa de visa | Raro | Bot | Un click: aprobar |
| Costos de vida por ciudad | Semestral | Bot + IA extrae de Destatis | Revisar y aprobar |
| Salarios por profesión | Semestral | Bot + IA | Revisar y aprobar |

### Módulo 5: FAQ
| Dato | Cambia cada... | Quién detecta | Tú qué haces |
|------|---------------|---------------|---------------|
| Respuestas con montos | Cuando cambia el monto referenciado | Sistema (auto-actualiza al aprobar monto) | NADA — se actualiza solo |
| Nuevas preguntas frecuentes | Cuando usuarios preguntan algo que no existe | IA analiza búsquedas sin resultado | Aprobar FAQ sugerida |
| Tips y trucos | Cuando alguien comparte uno bueno | Reportes de usuarios | Aprobar publicación |

### Módulo 6: Informes de Empleo
| Dato | Cambia cada... | Quién detecta | Tú qué haces |
|------|---------------|---------------|---------------|
| Salarios por profesión/ciudad | Semestral | Bot + Destatis | Aprobar nuevos datos |
| Plataformas de empleo | Raro | Usuarios reportan nuevas | Aprobar agregar plataforma |
| Empresas que patrocinan visa | Variable | Bot + usuarios | Aprobar agregar/quitar |
| Formato CV | Raro | — | Solo si cambia estándar |

### Módulo 7: Alertas
| Dato | Cambia cada... | Quién detecta | Tú qué haces |
|------|---------------|---------------|---------------|
| Textos de alerta | Cuando cambian montos/fechas referenciados | Sistema (auto-actualiza) | NADA |
| Nuevos tipos de alerta | Cuando identificas un nuevo patrón | Tú o sugerencia IA | Crear alerta nueva |
| Tiempos de activación | Basado en feedback de usuarios | IA sugiere ajustes | Aprobar cambio |

---

## Feature Inteligente: Auto-propagación de cambios

Cuando apruebas UN cambio (ej: cuenta bloqueada sube a €12.000), el sistema automáticamente:
1. Actualiza el valor en el módulo de Finanzas ✅
2. Actualiza TODAS las FAQ que mencionan ese monto ✅
3. Actualiza los textos de alertas que referencian ese monto ✅
4. Actualiza las gráficas/tortas que usan ese dato ✅
5. Registra en el historial el cambio ✅

**Tú apruebas UNA VEZ → se propaga a TODA la app.**

---

## Resumen Visual

```
     ┌─────────────────────────────────┐
     │  FUENTES OFICIALES              │
     │  (gobierno, embajadas, stats)   │
     └───────────────┬─────────────────┘
                     │ Bot monitorea diariamente
                     ▼
     ┌─────────────────────────────────┐
     │  MOTOR DE DETECCIÓN             │
     │  Scraping + IA + Usuarios       │
     └───────────────┬─────────────────┘
                     │ "Encontré un cambio"
                     ▼
     ┌─────────────────────────────────┐
     │  📱 NOTIFICACIÓN A JUAN DAVID   │
     │  Valor viejo → Valor nuevo      │
     │  [✅ Aprobar] [❌ Rechazar]      │
     └───────────────┬─────────────────┘
                     │ Un click
                     ▼
     ┌─────────────────────────────────┐
     │  AUTO-PROPAGACIÓN               │
     │  Finanzas ✅ FAQ ✅ Alertas ✅    │
     │  Gráficas ✅ Roadmap ✅          │
     └───────────────┬─────────────────┘
                     │
                     ▼
     ┌─────────────────────────────────┐
     │  👥 USUARIOS VEN DATO ACTUAL    │
     │  Con fecha de verificación      │
     │  Con fuente oficial             │
     └─────────────────────────────────┘
```
