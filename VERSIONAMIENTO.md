# Landa — Estrategia de Versionamiento

## Herramienta: Git + GitHub

> En SAP tienes OTs (órdenes de transporte) para mover código entre ambientes.
> En web tenemos Git — que es como un historial infinito de TODAS las versiones de tu código,
> con la capacidad de volver a cualquier punto en el tiempo.

---

## Conceptos clave (traducido de SAP)

| SAP | Git/GitHub | Qué hace |
|-----|-----------|----------|
| OT (Orden de Transporte) | Branch (rama) | Agrupa cambios relacionados |
| Task dentro de la OT | Commits | Cada "guardado" con descripción |
| Liberar OT | Pull Request (PR) | Pides revisión y aprobación para mover |
| Transporte DEV → QAS → PRD | Merge a develop → staging → main | Mover código entre ambientes |
| SE09 (ver OTs) | GitHub UI (ver branches/PRs) | Visualizar qué hay en tránsito |
| Versión activa en PRD | Tag (v1.0.0, v1.1.0, v2.0.0) | Marcar qué versión está en producción |
| Rollback | `git revert` o redeploy de tag anterior | Volver atrás si algo falla |

---

## Estructura de Ramas (Git Flow simplificado)

```
main (PRD)              ← Solo código probado y aprobado. Cada commit aquí = deploy a PRD.
  │
  ├── staging (QAS)     ← Código listo para pruebas finales con data real.
  │
  ├── develop (SB2)     ← Código en desarrollo activo. Deploy automático a SB2.
  │     │
  │     ├── feature/visa-selector      ← Feature nueva: selector de visa
  │     ├── feature/roadmap-engine     ← Feature nueva: motor de roadmap
  │     ├── feature/faq-module         ← Feature nueva: módulo FAQ
  │     ├── fix/checklist-bug-123      ← Corrección de bug
  │     └── hotfix/payment-error       ← Urgente: fix directo a PRD
  │
  └── (tags: v1.0.0, v1.1.0, v2.0.0)  ← Marcas de versión en PRD
```

---

## Flujo de Trabajo Diario

### Crear una feature nueva:

```
1. Crear rama desde develop:
   git checkout -b feature/visa-selector

2. Trabajar y hacer commits:
   git commit -m "feat: agregar preguntas del selector de visa"
   git commit -m "feat: motor de evaluación de puntos Chancenkarte"
   git commit -m "test: tests unitarios del selector"

3. Cuando está lista → crear Pull Request (PR):
   feature/visa-selector → develop
   
4. Revisar el PR (tú mismo o un reviewer):
   - ¿El código está limpio?
   - ¿Los tests pasan?
   - ¿Funciona en SB2?

5. Aprobar y merge → se despliega a SB2 automáticamente
```

### Promover a QAS:

```
1. Cuando develop está estable:
   develop → staging (Pull Request)

2. Se despliega a QAS automáticamente
3. Probar con datos reales
4. Si hay bugs → fix en develop → volver a promover
5. Si todo OK → listo para PRD
```

### Promover a PRD:

```
1. staging → main (Pull Request)
2. TÚ apruebas (como CEO)
3. Se despliega a PRD automáticamente
4. Se crea tag de versión: v1.0.0
5. Usuarios ven la nueva versión
```

---

## Versionamiento Semántico (SemVer)

Cada release a PRD se marca con un número de versión: **vMAJOR.MINOR.PATCH**

| Parte | Cuándo sube | Ejemplo | Significa |
|-------|------------|---------|-----------|
| MAJOR | Cambio grande incompatible | v1.0.0 → v2.0.0 | Rediseño, nuevo módulo grande |
| MINOR | Feature nueva (compatible) | v1.0.0 → v1.1.0 | Agregaste FAQ, nuevo informe |
| PATCH | Bug fix | v1.1.0 → v1.1.1 | Corregiste un error |

**Ejemplo del roadmap de Landa:**
```
v0.1.0 — Setup inicial + landing page
v0.2.0 — Selector de visa funcional
v0.3.0 — Roadmap personalizado
v0.4.0 — Checklists interactivas
v0.5.0 — FAQ inteligente
v0.6.0 — Módulo financiero
v0.7.0 — Alertas y timeline
v0.8.0 — Informes de empleo
v0.9.0 — Panel admin + datos dinámicos
v1.0.0 — 🚀 LANZAMIENTO PÚBLICO (MVP completo)
v1.1.0 — Mejoras post-feedback usuarios
v1.2.0 — Acompañamiento emocional
v2.0.0 — App móvil nativa (Play Store + App Store)
v3.0.0 — Segundo país (ej: Canadá)
```

---

## Convenciones de Commits

Cada commit tiene un prefijo que dice QUÉ tipo de cambio es:

```
feat:     Nueva funcionalidad
fix:      Corrección de bug
docs:     Documentación
style:    Formato (no cambia lógica)
refactor: Reestructurar código sin cambiar funcionalidad
test:     Agregar o modificar tests
chore:    Tareas de mantenimiento (dependencias, config)
hotfix:   Fix urgente directo a PRD
```

**Ejemplos:**
```
feat: agregar selector de visa con sistema de puntos
feat: implementar FAQ con búsqueda por texto
fix: corregir cálculo de monto mensual cuenta bloqueada
docs: actualizar README con instrucciones de setup
test: agregar tests para el motor de roadmap
chore: actualizar dependencias de seguridad
hotfix: corregir error en proceso de pago Stripe
```

---

## Protecciones de Ramas

| Rama | Quién puede hacer merge | Requisitos |
|------|------------------------|-----------|
| `main` (PRD) | Solo el CEO (tú) | Tests pasan + QAS validado + aprobación explícita |
| `staging` (QAS) | Solo el CEO (tú) | Tests pasan + SB2 estable |
| `develop` (SB2) | Tú (y futuros devs) | Tests unitarios pasan |
| `feature/*` | Cualquier dev | Sin restricción — es tu espacio de trabajo |

---

## Hotfix (Emergencias en PRD)

Si algo se rompe en producción y no puede esperar el flujo normal:

```
1. Crear rama desde main:
   git checkout -b hotfix/payment-error

2. Corregir el bug (solo lo mínimo necesario)

3. PR directo: hotfix/payment-error → main
   - Tests deben pasar
   - Deploy inmediato a PRD

4. Merge también a develop y staging (para que no se pierda el fix)
```

**Tiempo de respuesta hotfix: <1 hora desde detección hasta fix en PRD.**

---

## ¿Qué ves tú como CEO en GitHub?

### Panel de Pull Requests:
```
┌────────────────────────────────────────────────────────┐
│ Pull Requests abiertos                                 │
│                                                        │
│ ✅ feat: selector de visa          develop → staging   │
│    Tests: passing | Reviewer: auto | Listo para QAS    │
│    [Aprobar y Deploy a QAS]                            │
│                                                        │
│ 🟡 feat: módulo FAQ                feature → develop   │
│    Tests: passing | En revisión                        │
│                                                        │
│ ✅ staging estable                  staging → main     │
│    QAS validado | Listo para PRD                       │
│    [🚀 Deploy a Producción]                            │
└────────────────────────────────────────────────────────┘
```

### Historial de versiones (Releases):
```
┌────────────────────────────────────────────────────────┐
│ Releases                                               │
│                                                        │
│ v0.3.0 — Roadmap personalizado        (04 sep 2026)   │
│   + Motor de roadmap con dependencias                  │
│   + UI de pasos con progreso                           │
│   + 15 tests unitarios nuevos                          │
│                                                        │
│ v0.2.0 — Selector de visa             (21 ago 2026)   │
│   + Cuestionario de 10 preguntas                       │
│   + Motor de puntos Chancenkarte                       │
│   + Resultado con comparación de visas                 │
│                                                        │
│ v0.1.0 — Setup inicial                (28 jul 2026)   │
│   + Landing page de Landa                              │
│   + Backend FastAPI base                               │
│   + Base de datos PostgreSQL                           │
└────────────────────────────────────────────────────────┘
```

---

## Resumen para el CEO

```
┌─────────────────────────────────────────────────────────────┐
│  TU FLUJO DIARIO:                                           │
│                                                             │
│  1. Creas rama feature/xxx → trabajas ahí                   │
│  2. Haces commits con mensajes claros                       │
│  3. Cuando está lista → PR a develop (se va a SB2)          │
│  4. Cuando SB2 estable → PR a staging (se va a QAS)         │
│  5. Cuando QAS OK → PR a main (se va a PRD) 🚀             │
│                                                             │
│  Todo queda registrado. Puedes volver a CUALQUIER versión.  │
│  Nada se pierde. Nunca.                                     │
└─────────────────────────────────────────────────────────────┘
```
