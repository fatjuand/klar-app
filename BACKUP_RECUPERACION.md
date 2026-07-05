# Landa — Backup y Recuperación de Datos

## Principio

> Si algo sale mal (hackeo, error humano, fallo de servidor), 
> Landa puede volver a la normalidad en MENOS DE 1 HORA.
> Ningún dato de usuario se pierde. Nunca.

---

## ¿Qué puede salir mal?

| Escenario | Gravedad | Probabilidad |
|-----------|----------|-------------|
| Un dev borra datos por error en QAS | 🟡 Media | Baja |
| Un deploy rompe la BD en PRD | 🔴 Crítica | Baja |
| Hackeo / acceso no autorizado | 🔴 Crítica | Baja |
| Proveedor cloud tiene outage (AWS/Railway se cae) | 🔴 Crítica | Rara |
| Corrupción de base de datos | 🔴 Crítica | Muy rara |
| Usuario borra su cuenta y luego la quiere recuperar | 🟡 Media | Ocasional |
| Ransomware encripta los servidores | 🔴 Crítica | Muy rara |

---

## Estrategia de Backup (3-2-1)

La regla de oro de la industria:
- **3** copias de los datos
- **2** tipos de almacenamiento diferentes
- **1** copia en ubicación geográfica separada

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  COPIA 1: Base de datos en producción (PRD)                 │
│  Ubicación: AWS Frankfurt (eu-central-1)                    │
│  → Datos en vivo, lo que usan los usuarios                  │
│                                                             │
│  COPIA 2: Backup automático del proveedor                   │
│  Ubicación: Mismo datacenter, almacenamiento separado       │
│  → Snapshot cada 6 horas, retención 7 días                  │
│                                                             │
│  COPIA 3: Backup offsite (otra región geográfica)           │
│  Ubicación: AWS Irlanda (eu-west-1) o S3 Glacier           │
│  → Backup diario, retención 30 días                         │
│  → Backup semanal, retención 90 días                        │
│  → Encriptado con clave que solo tú tienes                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Frecuencia de Backups

| Tipo | Frecuencia | Retención | Dónde |
|------|-----------|-----------|-------|
| Snapshot automático BD | Cada 6 horas | 7 días (28 copias) | Mismo proveedor |
| Backup completo diario | Cada 24 horas (3am UTC) | 30 días | Otra región (offsite) |
| Backup semanal | Cada domingo | 90 días | Otra región (offsite) |
| Backup mensual | Día 1 de cada mes | 1 año | Almacenamiento frío (S3 Glacier) |

---

## Tiempos de Recuperación (RTO y RPO)

| Métrica | Objetivo | Qué significa |
|---------|----------|---------------|
| **RPO** (Recovery Point Objective) | 6 horas | Máximo 6 horas de datos se podrían perder |
| **RTO** (Recovery Time Objective) | 1 hora | La app vuelve a funcionar en máximo 1 hora |

**En palabras simples:**
- Si PRD se destruye a las 10am, se restaura con el backup de las 6am (pierdes máximo 4 horas de datos)
- La app vuelve a estar online en menos de 1 hora

---

## Procedimiento de Recuperación por Escenario

### Escenario 1: Deploy rompió la BD

```
1. Detectar (monitoreo alerta en <5 min)
2. Pausar la app (modo mantenimiento — usuarios ven "Volvemos pronto")
3. Revertir el deploy (rollback al código anterior — 5 min)
4. Restaurar BD del snapshot más reciente (<6 horas atrás)
5. Verificar integridad de datos
6. Reactivar la app
Total: 15-30 minutos
```

### Escenario 2: Hackeo / acceso no autorizado

```
1. Detectar (alerta de acceso inusual)
2. Revocar TODAS las credenciales y tokens inmediatamente
3. Aislar servidores afectados (cortarles la red)
4. Evaluar qué datos fueron comprometidos
5. Restaurar BD desde backup previo al hackeo
6. Rotar TODAS las claves (API keys, secrets, passwords)
7. Notificar usuarios afectados en <72 horas (GDPR obligatorio)
8. Investigar cómo entraron y parchear
Total: 1-4 horas (la app puede estar offline durante este tiempo)
```

### Escenario 3: Proveedor cloud se cae (outage)

```
1. Detectar (UptimeRobot alerta en <1 min)
2. Verificar status page del proveedor
3. Si outage < 1 hora: esperar (no hacer nada precipitado)
4. Si outage > 1 hora: activar proveedor backup (failover)
5. Restaurar BD desde backup offsite en proveedor alternativo
Total: Depende del proveedor. Con failover: 30-60 min.
```

### Escenario 4: Usuario quiere recuperar cuenta borrada

```
GDPR dice: borrar en 30 días máximo.
Solución: "soft delete" — los datos se marcan como borrados pero no se eliminan 
físicamente durante 30 días.

Día 1-30 post-borrado: usuario pide recuperar → se restaura con un click
Día 31+: datos eliminados permanentemente → no se puede recuperar (cumplimos GDPR)
```

---

## ¿Qué datos se respaldan?

| Datos | Se respalda | Frecuencia |
|-------|------------|-----------|
| Base de datos completa (usuarios, progreso, config) | ✅ Sí | Cada 6h |
| Documentos subidos por usuarios (PDFs, fotos) | ✅ Sí | Continuo (replicación) |
| Código fuente | ✅ Sí (GitHub — ya tiene historial completo) | Cada push |
| Logs de la aplicación | ✅ Sí | 90 días retención |
| Configuración de infraestructura | ✅ Sí (Infrastructure as Code) | Cada cambio |
| Variables de entorno / secrets | ✅ Sí (vault encriptado) | Cada cambio |

---

## Implementación Técnica

### Para el MVP (simple y efectivo):

| Componente | Herramienta | Costo |
|-----------|-------------|-------|
| BD PostgreSQL con backups | Railway/Render (incluyen backups diarios) | Incluido en plan |
| Backup offsite | Script que exporta y sube a S3 | ~$1-5/mes |
| Documentos de usuario | S3 con versionado activado (nunca se pierde) | ~$2-5/mes |
| Monitoreo de integridad | Script semanal que verifica backup restaurable | $0 |
| Alertas | UptimeRobot + email | $0 (free tier) |

**Costo total de backup para MVP: ~$5-10/mes**

### Para escalar (cuando haya miles de usuarios):

| Componente | Herramienta | Costo |
|-----------|-------------|-------|
| BD con replicación en tiempo real | PostgreSQL con read replica | ~$30-50/mes |
| Backup automatizado multi-región | AWS RDS automated backups | ~$20-40/mes |
| Disaster recovery | Failover automático a otra región | ~$50-100/mes |
| Encriptación de backups | AWS KMS | ~$1/mes |

---

## Testing de Backups (obligatorio)

> Un backup que nunca se prueba NO es un backup.

| Test | Frecuencia | Qué verifica |
|------|-----------|-------------|
| Restaurar backup en QAS | Mensual | Que el backup sirve realmente |
| Simular outage y recovery | Trimestral | Que el equipo sabe qué hacer |
| Verificar integridad de archivos | Semanal (automático) | Que no hay corrupción |
| Medir tiempo real de restauración | Trimestral | Que cumplimos el RTO de 1 hora |

---

## Lo que TÚ haces como CEO

| Situación | Tu acción |
|-----------|-----------|
| Todo normal | Nada — los backups corren solos |
| Recibes alerta de backup fallido | Verificar por qué falló (1 min) |
| Necesitas restaurar (emergencia) | Un comando o un click en el panel |
| Test mensual de restauración | Verificar que pasó OK en el log |

**Tiempo dedicado a backups: ~0 minutos/mes en condiciones normales.**

---

## Resumen

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  REGLA: Ningún dato se pierde. Nunca.                       │
│                                                             │
│  • Backup cada 6 horas (automático)                         │
│  • Copia en otra ubicación geográfica                       │
│  • Restauración en <1 hora                                  │
│  • Máximo 6 horas de datos perdidos (peor caso)             │
│  • Se prueba mensualmente que funciona                      │
│  • Costo MVP: ~$5-10/mes                                    │
│  • Tu esfuerzo: 0 min/mes (todo automático)                 │
│                                                             │
│  Si PRD se destruye completamente mañana,                   │
│  en 1 hora está de vuelta con datos de hace máximo 6 horas. │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```
