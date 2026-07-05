# Klar — Guía de Deploy a Producción

## Arquitectura de producción

```
Usuario → Vercel (frontend Next.js) → Render (backend FastAPI)
                                         ↓
                                    JSON data files (MVP)
                                    (PostgreSQL en v2.0)
```

---

## 1. Backend — Render (Free Tier)

### Pasos:
1. Ir a [render.com](https://render.com) → Sign up con GitHub
2. New → Web Service → Connect tu repo `ExpatFinanceApp`
3. Configurar:
   - **Name:** `klar-api`
   - **Root Directory:** `backend`
   - **Runtime:** Python 3
   - **Build Command:** `pip install -r requirements-prod.txt`
   - **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - **Plan:** Free
   - **Region:** Frankfurt (eu-central)
4. Environment Variables:
   - `ENVIRONMENT` = `production`
   - `DEBUG` = `false`
   - `ALLOWED_ORIGINS` = `https://klar-app.vercel.app` (actualizar con tu dominio real)
5. Deploy → esperar ~2 min
6. Verificar: `https://klar-api.onrender.com/health`

### Notas del Free Tier:
- Se duerme después de 15 min sin tráfico (cold start ~30s)
- 750 horas/mes gratis (suficiente para MVP)
- Para dominio custom: configurar en Settings → Custom Domains

---

## 2. Frontend — Vercel (Free Tier)

### Pasos:
1. Ir a [vercel.com](https://vercel.com) → Sign up con GitHub
2. New Project → Import `ExpatFinanceApp`
3. Configurar:
   - **Framework:** Next.js (auto-detected)
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build` (auto)
   - **Install Command:** `npm install` (auto)
4. Environment Variables:
   - `NEXT_PUBLIC_API_URL` = `https://klar-api.onrender.com` (la URL de tu backend en Render)
5. Deploy → esperar ~1 min
6. Verificar: `https://klar-app.vercel.app`

### Dominio custom (klar.co):
1. En Vercel → Project Settings → Domains → Add `klar.co`
2. Configurar DNS en tu registrador:
   - `A` record → `76.76.21.21`
   - `CNAME` record `www` → `cname.vercel-dns.com`
3. SSL se genera automáticamente

---

## 3. Post-deploy checklist

- [ ] Backend responde en `/health`
- [ ] Frontend carga landing page
- [ ] Visa selector funciona (con fallback local si backend duerme)
- [ ] Roadmap carga los 12 pasos
- [ ] PWA es instalable (verificar en Chrome DevTools → Application)
- [ ] Favicon visible en la pestaña

---

## Variables de entorno resumen

### Backend (Render)
| Variable | Valor |
|----------|-------|
| ENVIRONMENT | production |
| DEBUG | false |
| ALLOWED_ORIGINS | https://klar-app.vercel.app,https://klar.co |

### Frontend (Vercel)
| Variable | Valor |
|----------|-------|
| NEXT_PUBLIC_API_URL | https://klar-api.onrender.com |

---

## Upgrade path (post-validación)

Cuando tengas usuarios reales y necesites persistencia:
1. Agregar PostgreSQL en Render ($7/mes) o Supabase (free tier)
2. Agregar Redis en Render o Upstash (free tier)
3. Upgrade Render a Starter ($7/mes) para eliminar cold starts
4. Agregar Supabase Auth para login
