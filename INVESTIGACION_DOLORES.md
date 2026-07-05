# Landa — Investigación: Problemas que Viven Otros Migrantes

## Fuentes consultadas (2026-07-04)
- expatrio.com (razones de rechazo de visa)
- fintiba.com (errores comunes en aplicación)
- liveingermany.de (guía de visas, Anmeldung)
- expats.de (registro, cuenta bancaria, Tax ID)
- how-to-germany.com (requisitos visa 2026)
- chancenkarte.com (tarjeta de oportunidades)
- joinlifex.com (Anmeldung)
- make-it-in-germany.com (portal oficial gobierno alemán)
- Embajadas alemanas oficiales (diplo.de)

---

## PROBLEMAS ANTES DE VIAJAR (que ya teníamos parcialmente)

### 1. Elegir la visa incorrecta
- Alemania tiene MÁS DE 20 categorías de visa
- Elegir la equivocada cuesta meses de retraso y dinero extra
- **Ya lo teníamos** ✅ (Selector de visa)

### 2. Documentos incompletos = rechazo inmediato
- La embajada NO acepta aplicaciones sin formulario completo
- Te mandan a sacar nueva cita (que puede ser en 6-8 semanas)
- Razones comunes: documentos sin traducción jurada, pasaporte próximo a vencer, falta de fotos
- **Ya lo teníamos** ✅ (Checklists)

### 3. Prueba financiera insuficiente
- Para 2026: monto mínimo cuenta bloqueada es €11.904/año (subió de €11.208)
- TIP: Transferir €100-200 EXTRA por encima del mínimo legal — si por fees bancarios queda por debajo del mínimo, te rechazan
- **Parcialmente cubierto** — agregar el tip del buffer

### 4. Inconsistencias en documentos
- Nombres que no coinciden exactamente entre pasaporte y certificados
- Fechas inconsistentes en CV vs certificados laborales
- Documentos alterados o con correcciones visibles = rechazo automático
- **NO lo teníamos** ❌ → NUEVA FEATURE

### 5. Tiempo de procesamiento subestimado
- La visa puede tardar 6-12 semanas DESPUÉS de la cita
- Algunas personas reportan hasta 6 meses
- La Chancenkarte por Reddit: ~2 meses para cita + 40+ días de procesamiento
- **Parcialmente cubierto** — agregar expectativas realistas de tiempo

---

## PROBLEMAS NUEVOS: DESPUÉS DE LLEGAR A ALEMANIA (NO teníamos nada de esto)

### 6. El catch-22 del Anmeldung (registro de dirección)
- OBLIGATORIO registrarse en los primeros 14 días
- PERO necesitas una dirección permanente para registrarte
- Y encontrar vivienda en Alemania es extremadamente difícil y competitivo
- Sin Anmeldung NO puedes: abrir cuenta bancaria, recibir Tax ID, firmar contrato de celular, ni contratar seguro médico
- **NO lo teníamos** ❌ → NUEVA FEATURE CRÍTICA

### 7. Tax ID (Steuer-ID) llega por correo postal
- Se genera AUTOMÁTICAMENTE después del Anmeldung
- Llega por correo a tu dirección registrada
- Si retrasas el Anmeldung → retrasas el Tax ID → tu empleador no puede procesar tu nómina correctamente → pagas la tasa de emergencia Class 6 (la más alta)
- **NO lo teníamos** ❌ → NUEVA FEATURE

### 8. Cuenta bancaria sin Anmeldung
- La mayoría de bancos alemanes exigen Anmeldung para abrir cuenta
- Solución: bancos digitales como N26 o Wise que no lo requieren
- Sin cuenta bancaria alemana (IBAN) no puedes: rentar apartamento, recibir salario, pagar internet
- **NO lo teníamos** ❌ → NUEVA FEATURE

### 9. Seguro médico desde el día 1
- Es OBLIGATORIO tener seguro médico desde que llegas
- Si empiezas trabajo: seguro público (TK, Barmer, AOK)
- Si eres job seeker: necesitas seguro expat/incoming específico
- Sin seguro no puedes tramitar permiso de residencia
- **NO lo teníamos** ❌ → NUEVA FEATURE

### 10. Vivienda temporal obligatoria
- NO intentar rentar apartamento permanente desde tu país — es casi imposible sin Schufa (historial crediticio)
- Llegar con alojamiento temporal (Airbnb, hostel, WG temporal) por 1-3 meses
- Algunos Airbnb NO dan Wohnungsgeberbestätigung (papel del casero para Anmeldung)
- **NO lo teníamos** ❌ → NUEVA FEATURE

### 11. Orden EXACTO de trámites al llegar
La cadena de dependencias que nadie te explica:
```
Día 1-3: Llegar → Alojamiento temporal
Día 1-7: Buscar dirección permanente (o al menos casero que firme Wohnungsgeberbestätigung)
Día 7-14: Anmeldung (registro de dirección) ← SIN ESTO TODO SE BLOQUEA
Día 14-21: Abrir cuenta bancaria alemana (ya con Anmeldung)
Día 14-30: Llega Tax ID por correo (automático post-Anmeldung)
Día 1-30: Activar seguro médico
Día 30-90: Cita en Ausländerbehörde para permiso de residencia
```
- **NO lo teníamos** ❌ → NUEVA FEATURE CRÍTICA (Roadmap post-llegada)

---

## PROBLEMAS DE INFORMACIÓN / CONFIANZA

### 12. Información desactualizada en blogs
- Los montos cambian cada año (2025: €11.208, 2026: €11.904)
- Reglas de visa cambian (en 2026 se abolió la remonstración/apelación)
- Mucha info en internet es de 2022-2023 y ya no aplica
- **Landa debe mostrar fecha de última actualización en cada dato**

### 13. Cada embajada tiene requisitos ligeramente diferentes
- La embajada en Bogotá puede pedir cosas distintas a la de Lima o CDMX
- Landa debería permitir filtrar por país de origen / embajada
- **NO lo teníamos** ❌ → NUEVA FEATURE

### 14. Reconocimiento de títulos (Anabin)
- No todos los títulos universitarios son reconocidos automáticamente
- Hay que verificar en anabin.kmk.org ANTES de aplicar
- Si tu título no está reconocido, hay un proceso de evaluación que toma semanas/meses
- Esto afecta el puntaje de la Chancenkarte
- **Parcialmente cubierto** en informes — pero debería ser un PASO del roadmap

---

## RESUMEN: FEATURES QUE NOS FALTABAN

| # | Feature Nueva | Prioridad | Módulo |
|---|---|---|---|
| 1 | Validador de consistencia de documentos (nombres, fechas) | Alta | Checklists |
| 2 | Roadmap POST-LLEGADA (Anmeldung → banco → Tax ID → seguro) | Crítica | Roadmap |
| 3 | Guía de vivienda temporal (qué buscar, qué evitar, Wohnungsgeberbestätigung) | Alta | FAQ + Roadmap |
| 4 | Guía de cuenta bancaria sin/con Anmeldung | Alta | Finance + FAQ |
| 5 | Guía de seguro médico según situación (empleado vs job seeker) | Alta | Finance |
| 6 | Cadena de dependencias al llegar (orden exacto de trámites) | Crítica | Roadmap |
| 7 | Filtro por embajada / país de origen | Media | Selector + Checklists |
| 8 | Verificador de reconocimiento de título (¿está en Anabin?) | Alta | Roadmap |
| 9 | Fechas de actualización visibles en toda la info | Alta | Global |
| 10 | Tip del buffer financiero (+100-200€ sobre el mínimo legal) | Media | Finance |
| 11 | Expectativas realistas de tiempo (procesamiento visa: 6-12 semanas) | Media | Timeline |
| 12 | Info sobre apelación abolida en 2026 (solo re-aplicar o demanda) | Media | FAQ |
