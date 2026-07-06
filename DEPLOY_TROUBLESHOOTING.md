# Klar — Troubleshooting de Deploy (Lecciones Aprendidas)

## Railway (Backend)

### Error 1: "pip: command not found"
**Causa:** `railway.toml` con `builder = "nixpacks"` no es un valor válido en Railway. Causaba que usara un entorno roto donde pip no estaba en PATH.
**Solución:** Eliminar `railway.toml` y `nixpacks.toml`. Dejar que Railway detecte Python automáticamente con solo `requirements.txt` + `Procfile`.
**Estado:** Pendiente — necesita configurar Build Command en Settings del servicio.

### Error 2: "requirements-prod.txt not found"
**Causa:** Renombramos `requirements.txt` a `requirements-full.txt` y el build seguía referenciando `requirements-prod.txt` del config viejo.
**Solución:** Tener UN solo `requirements.txt` con las dependencias de producción. No usar nombres custom.

### Error 3: Deploys fallan pero servicio sigue online
**Explicación:** Railway mantiene el último deploy exitoso activo aunque los nuevos fallen. El servicio no se cae — solo no se actualiza.
**Cómo resolverlo:** Arreglar el build y hacer un deploy exitoso. El servicio se actualiza cuando el nuevo build pasa.

### Configuración correcta para Railway (Python + FastAPI):
```
backend/
├── requirements.txt      ← dependencias de producción (ligeras)
├── Procfile              ← web: uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}
├── runtime.txt           ← python-3.11.9
└── app/                  ← código de la app
```
NO usar: `nixpacks.toml`, `railway.toml`, `railway.json`, nombres custom de requirements.

### Railway Variables configuradas (verificado 2026-07-06):
Las siguientes variables ya están en Railway (pestaña Variables del servicio klar-app):
- `ALLOWED_ORIGINS` ✅
- `ENVIRONMENT` ✅
- `MISE_PYTHON_GITHUB_ATTESTATIONS` ✅
- `OPENAI_API_KEY` ✅
- + 8 variables agregadas por Railway automáticamente

**NO repetir:** las variables ya están ahí. Si el validador de diploma no funciona, el problema NO es la falta de variables en Railway.

### Posibles causas si el validador sigue fallando:
1. El Dockerfile no expone el puerto correcto (debe usar `$PORT`)
2. El deploy de Railway sigue usando un build viejo (verificar en Deployments si dice "Active" con commit reciente)
3. La variable `NEXT_PUBLIC_API_URL` en Vercel no apunta a Railway (`https://klar-app-production-f43c.up.railway.app`)
4. CORS: verificar que `ALLOWED_ORIGINS` en Railway incluya `https://klar-app-tawny.vercel.app`

---

## Vercel (Frontend)

### Error 1: "Import declaration conflicts with local declaration"
**Archivo:** `citas/page.tsx`
**Causa:** Se importó `type CitaReport` del servicio Y se declaró una interfaz local con el mismo nombre.
**Solución:** Eliminar la interfaz local duplicada. Usar solo la importada.

### Error 2: "Cannot find name 'useState'"
**Archivo:** `pricing/page.tsx`
**Causa:** La página tiene `'use client'` pero no importa `useState` de React.
**Solución:** Agregar `import { useState } from 'react'`.

### Error 3: "Deployment was blocked — could not associate committer"
**Causa:** Los commits hechos por Kiro tenían email `juandavid@klar.co` que no está asociado a la cuenta de GitHub `fatjuand`.
**Solución:** `git config user.email "judabemo3@hotmail.com"` (el email de la cuenta de GitHub).

### Error 4: Deploys "Blocked" (avatar azul/rojo)
**Causa:** Commits de un colaborador no verificado en plan Hobby.
**Solución:** Todos los commits deben tener el email del owner de la cuenta de GitHub.

### Prevención:
- Siempre verificar con `get_diagnostics` en TODAS las páginas antes de pushear
- El build local puede no detectar errores que el lint de Vercel sí detecta
- ESLint de Next.js rechaza `<img>` tags (usar `next/image` o disable con comentario)

---

## Supabase (Auth + DB)

### Error: "Invalid login credentials"
**Causa:** Usuario creado con confirmación de email activa → email no confirmado → no puede loguearse.
**Solución:** Desactivar "Confirm email" en Supabase → Authentication → Providers → Email. O borrar usuario y crear nuevo.

### Error: "Unsupported provider: provider is not enabled"
**Causa:** Google OAuth no está habilitado en Supabase.
**Solución:** Habilitar en Authentication → Providers → Google (requiere credenciales de Google Cloud Console).

---

## Checklist antes de cada deploy:

1. [ ] `get_diagnostics` en TODOS los archivos modificados
2. [ ] Verificar que `git config user.email` sea `judabemo3@hotmail.com`
3. [ ] No commitear API keys ni secrets
4. [ ] Si toca Railway, verificar que `requirements.txt` sea el ligero (sin psycopg2)
5. [ ] Si hay archivos nuevos con `useState`/`useEffect`, verificar el import
