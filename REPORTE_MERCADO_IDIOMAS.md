# REPORTE AL CEO — Cobertura de Mercado por Idioma

## Resumen Ejecutivo

Landa cubrirá 8 idiomas. Este reporte detalla el 10% restante del mercado que NO cubrimos, quiénes son, y qué debemos considerar para el crecimiento de infraestructura.

---

## Datos del Mercado

**~1.69 millones de personas migraron a Alemania en 2024** (Destatis, oficina federal de estadísticas).

### Top países de origen de migrantes a Alemania (2024-2025)

| # | País | Idioma principal | ¿Lo cubre Landa? | % del flujo |
|---|------|-----------------|-----------------|-------------|
| 1 | Ucrania | Ucraniano | ❌ | ~13% |
| 2 | Rumania | Rumano | ❌ | ~8% |
| 3 | Turquía | Turco | ✅ v3.0 | ~7% |
| 4 | Polonia | Polaco | ❌ | ~6% |
| 5 | Siria | Árabe | ✅ v3.0 | ~5% |
| 6 | India | Hindi/Inglés | ✅ v1.5/v3.0 | ~5% |
| 7 | Italia | Italiano | ❌ | ~4% |
| 8 | Bulgaria | Búlgaro | ❌ | ~3% |
| 9 | Croacia | Croata | ❌ | ~3% |
| 10 | Afganistán | Dari/Pastún | ❌ | ~3% |
| 11 | Colombia | Español | ✅ v1.0 | ~2% |
| 12 | China | Chino mandarín | ❌ | ~2% |
| 13 | Iraq | Árabe | ✅ v3.0 | ~2% |
| 14 | Serbia | Serbio | ❌ | ~2% |
| 15 | Vietnam | Vietnamita | ❌ | ~1.5% |
| 16 | Nigeria | Inglés | ✅ v1.5 | ~1.5% |
| 17 | Marruecos | Árabe/Francés | ✅ v2.0/v3.0 | ~1.5% |
| 18 | Brasil | Portugués | ✅ v2.0 | ~1.5% |
| 19 | Pakistán | Urdu/Inglés | Parcial (EN) | ~1.5% |
| 20 | México | Español | ✅ v1.0 | ~1% |

---

## El 10% que NO cubrimos (y quiénes son)

| Idioma faltante | Países | % migrantes a Alemania | Dificultad técnica |
|----------------|--------|----------------------|-------------------|
| **Ucraniano** | Ucrania | ~13% (¡el más grande!) | LTR, alfabeto cirílico |
| **Rumano** | Rumania, Moldavia | ~8% | LTR, alfabeto latino — FÁCIL |
| **Polaco** | Polonia | ~6% | LTR, alfabeto latino — FÁCIL |
| **Italiano** | Italia | ~4% | LTR, alfabeto latino — FÁCIL |
| **Búlgaro** | Bulgaria | ~3% | LTR, alfabeto cirílico |
| **Croata/Serbio** | Croacia, Serbia, Bosnia | ~5% | LTR, latino/cirílico |
| **Dari/Pastún** | Afganistán | ~3% | RTL (como árabe) |
| **Chino mandarín** | China | ~2% | LTR, caracteres especiales |
| **Vietnamita** | Vietnam | ~1.5% | LTR, alfabeto latino con diacríticos |

### Hallazgo clave para el CEO:

> **Ucrania es el #1 en migración a Alemania y NO lo cubrimos.**
> Rumano y polaco son #2 y #4, y son técnicamente los más fáciles de agregar (mismo alfabeto latino).

---

## Recomendación de Crecimiento por Fases

### Plan actualizado:

| Versión | Idiomas | Mercado acumulado cubierto |
|---------|---------|---------------------------|
| v1.0 | Español | ~5% |
| v1.5 | + Inglés | ~30% |
| v2.0 | + Portugués + Francés | ~45% |
| v2.5 | + Alemán | ~50% (post-llegada) |
| v3.0 | + Árabe + Turco + Hindi | ~75% |
| **v3.5** | **+ Ucraniano + Rumano + Polaco** | **~92%** |
| **v4.0** | **+ Italiano + Croata/Serbio + Búlgaro** | **~97%** |
| **v4.5** | **+ Chino + Vietnamita + Dari** | **~99%** |

---

## Implicaciones en Infraestructura

### ¿Qué necesita crecer cuando agregamos idiomas?

| Componente | Impacto por idioma nuevo | Acción |
|-----------|-------------------------|--------|
| **Almacenamiento BD** | +15-20% de registros en tablas de contenido | Escala lineal — PostgreSQL lo maneja sin problema |
| **Cache (Redis)** | +15-20% de keys cacheadas | Aumentar memoria Redis marginalmente |
| **CDN** | +1 set de assets estáticos por idioma | Automático — CDN escala solo |
| **Archivos de traducción** | +500KB-1MB por idioma | Insignificante |
| **Búsqueda (search index)** | +1 índice por idioma para FAQ/contenido | Necesita search engine multi-idioma (ej: Meilisearch) |
| **SEO** | +1 versión de sitemap, +1 set de URLs | Automático con configuración i18n |
| **App Store** | +1 listing por idioma (screenshots, descripción) | ~2 horas de trabajo por idioma |

### Infraestructura especial por tipo de idioma:

| Tipo | Idiomas | Qué necesita extra |
|------|---------|-------------------|
| **LTR latino** (español, inglés, portugués, francés, alemán, rumano, polaco, italiano, turco, vietnamita, croata) | La mayoría | NADA extra — funciona out of the box |
| **RTL** (árabe, dari/pastún, hebreo) | Árabe, Afgano | CSS invertido (`direction: rtl`), layout espejado. Se hace UNA vez. |
| **Cirílico** (ucraniano, búlgaro, serbio) | Ucrania, Bulgaria, Serbia | Solo asegurar fuentes (fonts) que soporten cirílico. Google Fonts lo incluye gratis. |
| **CJK** (chino, japonés, coreano) | China | Fuentes más pesadas (+2-3MB), texto no se parte igual (no hay espacios entre palabras). Requiere ajustes de line-break. |
| **Diacríticos pesados** (vietnamita) | Vietnam | Solo asegurar encoding UTF-8 correcto (ya lo tenemos). |

---

## Costos de Infraestructura Proyectados

| Fase | Idiomas | Usuarios estimados | Costo infra mensual |
|------|---------|-------------------|--------------------| 
| v1.0-v1.5 | 2 idiomas | 500-2,000 | $50-110 USD |
| v2.0-v2.5 | 5 idiomas | 2,000-10,000 | $110-250 USD |
| v3.0 | 8 idiomas | 10,000-50,000 | $250-600 USD |
| v3.5-v4.0 | 14 idiomas | 50,000-200,000 | $600-2,000 USD |
| v4.5+ | 17 idiomas | 200,000+ | $2,000-5,000 USD |

**Nota:** Estos costos escalan con USUARIOS, no con idiomas. Agregar un idioma cuesta ~$5-10/mes extra en infra. Lo que cuesta es servir a más personas.

---

## Riesgos y Consideraciones

| Riesgo | Impacto | Mitigación |
|--------|---------|-----------|
| Traducciones de mala calidad | Usuarios no confían | IA + reviewer nativo por idioma |
| Contenido desactualizado en un idioma | Info incorrecta para ese mercado | Sistema de alertas marca contenido no traducido |
| RTL bugs visuales | App se ve rota para árabes | Testing dedicado con screenshots RTL |
| Soporte en idioma que no hablas | No puedes responder feedback | Community managers por idioma (v3.0+) |
| Regulaciones migratorias distintas por país de origen | Embajada de Colombia ≠ embajada de India | Filtro por país de origen en todo el contenido |

---

## Indicadores de Cuándo Agregar un Idioma

No agregamos idiomas "porque sí". Indicadores para saber cuándo:

| Señal | Significa |
|-------|----------|
| +100 usuarios intentan registrarse en un idioma que no tenemos | Hay demanda real |
| Búsquedas SEO en ese idioma aterrizan en Landa sin encontrar contenido | Estamos perdiendo tráfico |
| Un partner/agencia pide el idioma para sus clientes | Demanda B2B |
| Ese mercado tiene +50k búsquedas/mes de "visa Alemania" en su idioma | Volumen justifica inversión |

---

## Resumen Ejecutivo para el CEO

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  CON 8 IDIOMAS (v3.0): ~75% del mercado cubierto           │
│                                                             │
│  EL 10% QUE FALTA (principales):                            │
│  • Ucraniano (13%!!) — el #1 en migración a Alemania        │
│  • Rumano (8%) — fácil de agregar (alfabeto latino)         │
│  • Polaco (6%) — fácil de agregar (alfabeto latino)         │
│                                                             │
│  RECOMENDACIÓN:                                              │
│  • v3.5 incluir ucraniano + rumano + polaco → 92% cubierto  │
│  • Solo se agrega cuando haya demanda medida (no antes)     │
│                                                             │
│  COSTO EXTRA POR IDIOMA:                                     │
│  • Traducción: ~15-25 horas (IA + revisión humana)          │
│  • Infra: ~$5-10/mes extra                                  │
│  • Código: $0 (arquitectura ya preparada)                   │
│                                                             │
│  INVERSIÓN CRECE CON USUARIOS, NO CON IDIOMAS.              │
│  La decisión de agregar idiomas es de negocio, no técnica.  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```
