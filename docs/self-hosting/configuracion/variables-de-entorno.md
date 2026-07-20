---
sidebar_position: 1
---

# Variables de entorno

:::caution En construcción
Esta sección todavía no está escrita. Este es un esqueleto de lo que va a cubrir.
:::

Cada repo trae un `.env.template` con las variables que necesita. Lo que va a incluir esta guía:

- Backend (`chatbot-creator`): base de datos (`DB_URL`, `MONGO_DB_URL`), `JWT_KEY`, `GEMINI_API_KEY`, MinIO, Valkey, Mercado Pago (`MP_ACCESS_TOKEN`), Google OAuth (`CLIENT_ID`/`CLIENT_SECRET`), `FRONTEND_URL` (CORS).
- Frontend (`chatbot-creator-frontend`): `VITE_API_URL`, `VITE_WIDGET_URL`, `VITE_MERCADO_PAGO_PUBLIC_KEY`.
- Servicio LLM (`chatbot-creator-llm`): `GEMINI_API_KEY`, `OLLAMA_API_KEY`, `QDRANT_URL`.
- Widget (`chatbot-creator-widget`): `VITE_CHAT_BOT_API`.
- Infra (`chatbot-creator-infra`): credenciales de Postgres/Mongo/MinIO, URLs públicas de cada servicio, ubicación de los volúmenes.
- Qué variables son secretas y no deberían commitearse.
