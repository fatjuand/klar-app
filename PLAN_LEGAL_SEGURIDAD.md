# 🔒 Klar — Plan de Seguridad Legal y Propiedad Intelectual

## Propietario: Juan David Betancur Molina
## Objetivo: Proteger TODO lo desarrollado como propiedad exclusiva del fundador

---

## ✅ Checklist de Protección Legal

### 🔴 URGENTE (hacer esta semana)

- [ ] **1. Registrar marca "Klar" en Colombia (SIC)**
  - Dónde: https://sipi.sic.gov.co
  - Clase Niza: 42 (software, SaaS) + 9 (apps)
  - Costo: ~COP 1.600.000 por clase (~$400 USD)
  - Tiempo: 6-8 meses para aprobación, pero protección desde la solicitud
  - Buscar primero antecedentes: "Klar" en clases 42 y 9
  - Si existe → registrar "Soy Klar" o "Klar App" como alternativa

- [ ] **2. Verificar disponibilidad de la marca antes de registrar**
  - https://sipi.sic.gov.co → Búsqueda de antecedentes marcarios
  - Buscar: "Klar" en Clase 42 (software) y Clase 9 (apps)
  - Si ya existe: evaluar si es del mismo sector (puede coexistir si no es competencia directa)

- [ ] **3. Documentar autoría del código**
  - El repo Git YA es prueba de autoría (commits con tu nombre + fecha)
  - Asegurarte de que `git config user.name` = "Juan David Betancur Molina"
  - Asegurarte de que `git config user.email` = tu email personal
  - El historial de commits desde el día 1 es tu prueba legal de que TÚ lo escribiste

- [ ] **4. Agregar archivo LICENSE al repositorio**
  - Tipo: Proprietary (NO open source)
  - Dice explícitamente: "Todo el código es propiedad de Juan David Betancur Molina"
  - Prohíbe: copiar, distribuir, modificar sin autorización escrita

- [ ] **5. Agregar Copyright en el footer de la app**
  - "© 2026 Juan David Betancur Molina. Todos los derechos reservados."
  - Visible en todas las páginas

---

### 🟡 IMPORTANTE (hacer este mes)

- [ ] **6. Registrar el software ante la DNDA (Colombia)**
  - Dónde: Dirección Nacional de Derecho de Autor
  - URL: http://derechodeautor.gov.co
  - Qué registrar: "Klar — Plataforma financiera migratoria" (código fuente + diseño)
  - Costo: ~COP 100.000 (~$25 USD)
  - Tiempo: 15-30 días
  - Esto te da certificado oficial de que eres el autor del software

- [ ] **7. Términos y Condiciones de uso**
  - Incluir:
    - Klar es propiedad de Juan David Betancur Molina
    - El usuario NO adquiere derechos sobre el software al pagar
    - Prohibido hacer scraping, copiar contenido, o redistribuir
    - Disclaimer: "No somos asesores legales ni migratorios"
    - Jurisdicción: Colombia (o donde decidas)
  - Publicar en: `/terminos` (página nueva en la app)

- [ ] **8. Política de Privacidad (GDPR compliant)**
  - Obligatorio si tienes usuarios en Europa (y los tendrás)
  - Incluir:
    - Qué datos recoges (email, país, progreso)
    - Para qué los usas (funcionalidad de la app, no venta a terceros)
    - Cómo los protege (Supabase con RLS, conexiones HTTPS)
    - Derecho a borrar datos (obligatorio por GDPR)
    - Cookies utilizadas (Supabase auth, Vercel analytics)
  - Publicar en: `/privacidad` (página nueva)

- [ ] **9. Registrar dominio a tu nombre personal**
  - Verificar que soyklar.com está registrado a nombre de "Juan David Betancur Molina"
  - En Porkbun: Account → verificar que WHOIS muestra tu nombre (o privacidad activada)

---

### 🟢 RECOMENDADO (hacer en los próximos 3 meses)

- [ ] **10. Registrar marca en Alemania/UE (si hay tracción)**
  - EUIPO (Oficina de Propiedad Intelectual de la UE)
  - URL: https://euipo.europa.eu
  - Costo: ~€850 por una clase
  - Te protege en TODA la Unión Europea
  - Hacer cuando tengas ingresos que lo justifiquen

- [ ] **11. Crear entidad legal (SAS o persona natural)**
  - Para facturar legalmente
  - Para que la propiedad sea de una empresa (más protegida)
  - SAS en Colombia: ~COP 500.000 de creación
  - Ventaja: separa tu patrimonio personal del de la empresa

- [ ] **12. Contrato de licencia si alguien colabora**
  - Si algún día contratas a alguien (desarrollador, diseñador, copywriter):
    - Contrato que diga: "todo lo que produces para Klar es propiedad de Klar/Juan David"
    - Cláusula de cesión de derechos patrimoniales
    - Cláusula de confidencialidad (NDA)
  - IMPORTANTE: Kiro (IA) no tiene derechos de autor — todo lo que genero es tuyo

- [ ] **13. Backup del código fuera de GitHub**
  - GitHub es tu repo principal, pero no es backup
  - Descargar ZIP del repo cada mes y guardarlo en un disco externo o Google Drive
  - Si GitHub cierra tu cuenta por cualquier razón, no pierdes nada

- [ ] **14. Documentar el valor del activo**
  - Para efectos fiscales y potencial venta futura:
    - Horas invertidas en desarrollo
    - Costo de oportunidad (lo que ganarías como ABAP senior en ese tiempo)
    - Valor de mercado estimado (usuarios × LTV)
  - Esto importa si algún día vendes Klar o buscas inversión

---

## 📄 Archivo LICENSE (agregar al repo)

```
PROPRIETARY SOFTWARE LICENSE

Copyright (c) 2026 Juan David Betancur Molina. All rights reserved.

This software and associated documentation files (the "Software") are the
exclusive property of Juan David Betancur Molina.

NO PERMISSION is granted to any person or entity to:
- Copy, modify, merge, publish, distribute, sublicense, or sell copies
  of the Software
- Use the Software for any purpose without explicit written authorization
  from the copyright holder
- Reverse engineer, decompile, or disassemble the Software

The Software is provided "as is", without warranty of any kind.

For licensing inquiries: juandavid@soyklar.com

Juan David Betancur Molina
Bogotá, Colombia
2026
```

---

## 🔐 Seguridad Técnica del Código

| Qué proteger | Cómo |
|-------------|------|
| API Keys | Variables de entorno en Vercel (nunca en código) |
| Base de datos | Supabase RLS (cada usuario solo ve su data) |
| Auth tokens | HttpOnly cookies (no accesibles por JavaScript) |
| Repo privado | GitHub private repo (nadie ve el código sin invitación) |
| Dominio | Porkbun con 2FA activado en tu cuenta |
| Stripe | Test mode hasta verificar. Keys rotadas si se comprometen. |
| Supabase | Anon key pública es segura (RLS la protege). Service key NUNCA en frontend. |

---

## 📋 Resumen de Prioridades

| # | Acción | Costo | Tiempo | Protege |
|---|--------|-------|--------|---------|
| 1 | LICENSE en repo | €0 | 5 min | Código |
| 2 | Copyright en footer app | €0 | 5 min | Marca visible |
| 3 | Registro marca SIC | ~€400 | 6-8 meses | Nombre "Klar" |
| 4 | Registro DNDA | ~€25 | 15-30 días | Software completo |
| 5 | Términos y Condiciones | €0 | 1 sesión Kiro | Uso de la app |
| 6 | Política de Privacidad | €0 | 1 sesión Kiro | GDPR compliance |
| 7 | Entidad legal (SAS) | ~€130 | 1-2 semanas | Patrimonio personal |

---

## ⚖️ Lo que ya te protege HOY (sin hacer nada extra):

1. **Git history** — cada commit prueba que TÚ escribiste el código, con fecha
2. **GitHub private repo** — nadie puede ver ni copiar tu código
3. **Vercel deploy** — solo tú controlas qué se publica
4. **Supabase** — solo tú tienes acceso admin a la base de datos
5. **Porkbun** — el dominio está a tu nombre
6. **Stripe** — la cuenta está a tu nombre

**Pero sin registro formal (marca + DNDA), cualquiera podría copiar la IDEA (no el código) y hacer algo similar.** El registro te da la exclusividad legal del nombre y el software.

---

*Documento creado por Kiro para Juan David Betancur Molina*
*7 de julio de 2026*
