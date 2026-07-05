# Landa — Almacenamiento de Documentos del Usuario

## ¿Es legal que Landa almacene documentos como pasaportes, títulos, certificados?

### Respuesta: SÍ, es legal — bajo estas condiciones:

---

## Las 5 Condiciones Obligatorias (GDPR)

### 1. Consentimiento EXPLÍCITO del usuario
- El usuario DECIDE subir su documento — Landa no lo obliga
- Antes de subir, debe aceptar: "Entiendo que mi documento se almacena encriptado en servidores seguros en la UE. Puedo eliminarlo en cualquier momento."
- Sin ese checkbox → no se puede subir

### 2. Propósito CLARO y LIMITADO
- Los documentos se almacenan SOLO para que el usuario los tenga organizados y listos para su proceso
- Landa NO usa esos documentos para ningún otro fin
- Landa NO comparte documentos con terceros (ni con tenants B2B)
- Landa NO analiza el contenido de los documentos (no lee tu pasaporte)

### 3. Minimización de datos
- Solo permitir subir lo necesario para el proceso migratorio
- NO pedir datos que no necesitas
- Si el usuario elimina su cuenta → todos los documentos se borran irreversiblemente

### 4. Seguridad técnica adecuada
- Encriptación OBLIGATORIA (ver sección abajo)
- Acceso restringido (solo el usuario puede ver sus documentos)
- Ni siquiera tú como admin puedes ver los documentos de un usuario

### 5. Derecho a eliminación
- El usuario puede borrar cualquier documento en cualquier momento
- Al eliminar cuenta → todo se borra en 30 días máximo
- Esto incluye backups (se purgan en el ciclo de rotación)

---

## ¿Qué tipo de documentos almacenaría Landa?

| Documento | Sensibilidad | Uso en Landa |
|-----------|-------------|-------------|
| Pasaporte (foto página datos) | 🔴 MUY ALTA | Verificar que no está vencido, tenerlo listo |
| Título universitario | 🟡 MEDIA | Checklist "¿ya lo tienes apostillado?" |
| Certificado de idioma | 🟡 MEDIA | Verificar nivel, checklist |
| CV | 🟢 BAJA | Organización personal |
| Foto biométrica | 🟡 MEDIA | Checklist "¿ya la tienes?" |
| Comprobante cuenta bloqueada | 🟡 MEDIA | Verificar que tiene el monto correcto |
| Seguro médico | 🟡 MEDIA | Checklist |
| Formulario de solicitud | 🟢 BAJA | Organización |

---

## Implementación Técnica de Seguridad

### Encriptación (NO NEGOCIABLE)

```
┌─────────────────────────────────────────────────────────────┐
│  FLUJO DE UN DOCUMENTO                                      │
│                                                             │
│  Usuario sube archivo                                       │
│       │                                                     │
│       ▼                                                     │
│  [Encriptación client-side]  ← El archivo se encripta       │
│  con clave del usuario        ANTES de salir de su          │
│  (AES-256)                    dispositivo                   │
│       │                                                     │
│       ▼                                                     │
│  [Transferencia HTTPS]  ← En tránsito, doble encriptación  │
│       │                                                     │
│       ▼                                                     │
│  [Almacenamiento encriptado]  ← En el servidor, encriptado │
│  S3/Cloud Storage              en reposo con clave del      │
│  (AES-256 server-side)         servicio + clave usuario     │
│       │                                                     │
│       ▼                                                     │
│  NADIE puede leer el archivo sin la sesión del usuario      │
│  Ni el admin. Ni un hacker que acceda al storage.           │
└─────────────────────────────────────────────────────────────┘
```

### Capas de seguridad:

| Capa | Qué protege | Tecnología |
|------|-------------|-----------|
| Encriptación en tránsito | Que nadie intercepte la subida | TLS 1.3 (HTTPS) |
| Encriptación en reposo | Que si hackean el storage, no lean nada | AES-256 (server-side) |
| Encriptación end-to-end (E2EE) | Que NI LANDA pueda leer el archivo | Clave derivada del usuario |
| Control de acceso | Solo el dueño accede | Token JWT + ID de usuario |
| Audit log | Quién accedió y cuándo | Log inmutable |

### Almacenamiento recomendado:

| Opción | Pros | Contras | Costo |
|--------|------|---------|-------|
| **AWS S3 (eu-central-1, Frankfurt)** | Estándar industria, GDPR compliant, barato | Config compleja | ~€0.02/GB/mes |
| **Supabase Storage** | Integrado si usamos Supabase, fácil | Menos control | Incluido en plan |
| **Cloudflare R2** | Sin costo de egreso, rápido | Más nuevo | ~€0.015/GB/mes |

**Mi recomendación:** AWS S3 en Frankfurt (eu-central-1) — es el estándar, está en la UE (GDPR), y todas las empresas serias lo usan.

---

## Lo que LANDA puede y NO puede hacer con documentos

| ✅ PUEDE | ❌ NO PUEDE |
|----------|------------|
| Almacenar encriptado | Leer/analizar el contenido |
| Mostrar al usuario sus propios docs | Mostrar docs de un usuario a otro |
| Verificar que existe (checklist marcada) | Compartir con terceros |
| Eliminar cuando el usuario lo pida | Retener después de borrar cuenta |
| Notificar "tu pasaporte vence en 3 meses" (si el usuario ingresa la fecha) | Extraer datos del pasaporte automáticamente sin consentimiento |
| Hacer backup encriptado | Acceder a backups sin razón legal |

---

## Alternativa: NO almacenar, solo verificar

Si quieres reducir riesgo legal al mínimo:

**Opción A — Almacenar documentos (más útil, más responsabilidad):**
- El usuario sube su pasaporte → queda guardado encriptado
- Puede acceder desde cualquier dispositivo
- Landa puede recordarle "tu pasaporte vence en febrero"
- Más responsabilidad de seguridad para nosotros

**Opción B — Solo marcar como "tengo este documento" (menos riesgo):**
- El usuario NO sube el archivo
- Solo marca un checkbox: "✅ Ya tengo mi pasaporte listo"
- Landa no almacena nada sensible
- Menos útil pero CERO riesgo de filtración de datos

**Opción C — Híbrido (MI RECOMENDACIÓN):**
- Documentos de baja sensibilidad (CV, foto) → se pueden subir
- Documentos de alta sensibilidad (pasaporte) → solo checkbox + fecha de vencimiento
- El usuario ELIGE: "¿Quieres subir una copia o solo marcar que lo tienes?"
- Así el usuario decide su nivel de confianza

---

## Feature Extra: "Carpeta de Documentos"

Si vamos con almacenamiento, el usuario ve:

```
┌─────────────────────────────────────────────────────────────┐
│  📁 Mi Carpeta de Documentos                                │
│                                                             │
│  LISTA A — Para el día de la cita                           │
│  ─────────────────────────────────────────────────────────  │
│  ✅ Pasaporte              [📄 foto_pasaporte.pdf] Vence: 2028 │
│  ✅ Foto biométrica        [📷 foto_3.5x4.5.jpg]            │
│  ✅ Formulario firmado     [📄 antrag_chancenkarte.pdf]      │
│  ❌ Comprobante de cita    — No subido                       │
│                                                             │
│  LISTA B — Expediente migratorio                            │
│  ─────────────────────────────────────────────────────────  │
│  ✅ Título apostillado     [📄 titulo_apostillado.pdf]       │
│  ✅ Certificado alemán B1  [📄 goethe_b1.pdf]               │
│  ✅ Cuenta bloqueada       [📄 expatrio_comprobante.pdf]     │
│  ✅ CV formato alemán      [📄 cv_juan_david_2026.pdf]       │
│  ❌ Seguro médico          — No subido                       │
│                                                             │
│  Progreso: 7/9 documentos listos                            │
│  ⚠️ Te faltan 2 documentos. Tu cita es en 20 días.          │
│                                                             │
│  🔒 Tus documentos están encriptados. Solo tú puedes verlos.│
└─────────────────────────────────────────────────────────────┘
```

---

## Requisitos Legales Resumen

| Requisito | Cómo lo cumplimos |
|-----------|-------------------|
| Consentimiento explícito | Checkbox obligatorio antes de subir |
| Finalidad clara | "Para organizar tu proceso migratorio" |
| Minimización | Solo docs relevantes al proceso |
| Seguridad | Encriptación E2E + AES-256 + HTTPS |
| Derecho a eliminación | Botón "Eliminar" en cada doc + al cerrar cuenta |
| Servidores en EU | AWS Frankfurt o equivalente |
| No compartir con terceros | Contractualmente y técnicamente imposible |
| Notificación de breach | Si hay filtración → notificar en 72h (obligatorio GDPR) |
| DPA con proveedores | Acuerdo con AWS/Supabase (ya lo tienen estándar) |

---

## Plan para Landa

| Versión | Qué implementamos |
|---------|-------------------|
| v1.0 (MVP) | Solo checkboxes — "¿Ya tienes este documento?" SÍ/NO |
| v1.5 | Opción de subir documentos de baja sensibilidad (CV, foto, certificados) |
| v2.0 | Carpeta completa con encriptación E2E + alertas de vencimiento |

**Razón:** Para el MVP no necesitamos el storage de documentos. Es una feature Premium que agrega valor pero también complejidad y responsabilidad. Mejor lanzar sin esto y agregarlo cuando tengamos más usuarios y recursos para hacerlo bien.

---

## Resumen para el CEO

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ¿Es legal? SÍ — si cumples estas reglas:                   │
│                                                             │
│  1. El usuario DECIDE subir (consentimiento explícito)      │
│  2. Solo para SU proceso (propósito limitado)               │
│  3. Encriptado SIEMPRE (ni tú puedes leerlo)                │
│  4. Puede borrar cuando quiera                              │
│  5. Servidores en la UE                                     │
│  6. No se comparte con nadie                                │
│                                                             │
│  Mi recomendación:                                          │
│  - MVP: solo checkboxes (sin almacenar archivos)            │
│  - v1.5+: subida opcional con encriptación E2E              │
│  - El usuario ELIGE su nivel de confianza                   │
│                                                             │
│  Apps como Notion, Google Drive, Dropbox almacenan docs     │
│  personales de millones de personas. Es legal y común.      │
│  La clave es hacerlo BIEN (encriptación + GDPR).            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```
