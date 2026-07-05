# Klar

**Cada paso, bien hecho.**

Plataforma de guía migratoria paso a paso. Clara, verificada, sin sorpresas.

---

## ¿Qué es Klar?

Klar guía a personas que quieren migrar a Alemania a través de cada paso del proceso — desde elegir la visa correcta hasta completar los trámites al llegar. Con checklists verificadas, alertas de timing, y planificación financiera.

## Stack

- **Backend:** Python + FastAPI
- **Frontend:** React Native + Expo (web + móvil)
- **Base de datos:** PostgreSQL
- **Cache:** Redis

## Setup (Backend)

```bash
cd backend
python -m venv venv
venv\Scripts\activate       # Windows
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

API disponible en: http://localhost:8000
Docs interactivos: http://localhost:8000/docs

## Tests

```bash
cd backend
pytest
```

## Estructura

```
klar/
├── backend/          # Python + FastAPI
│   ├── app/
│   │   ├── main.py       # Entry point
│   │   ├── config.py     # Settings
│   │   ├── models/       # Database models
│   │   ├── schemas/      # Request/Response validation
│   │   ├── routers/      # API endpoints
│   │   ├── services/     # Business logic
│   │   └── data/         # Static content (per country)
│   └── tests/            # Unit tests
├── frontend/         # React Native + Expo (coming soon)
└── docs/             # Project documentation
```

## Versión

v0.1.0 — Setup inicial + Visa Selector engine
