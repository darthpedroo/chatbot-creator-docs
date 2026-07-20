---
sidebar_position: 1
---

# Instalación

:::caution En construcción
Esta sección todavía no está escrita. Este es un esqueleto de lo que va a cubrir.
:::

Chatbot Creator está dividido en varios repos que se levantan juntos con Docker Compose: `chatbot-creator` (backend Go), `chatbot-creator-frontend`, `chatbot-creator-llm` (servicio de IA/RAG), `chatbot-creator-widget` y `chatbot-creator-infra` (orquestación, base de datos, reverse proxy).

Lo que va a incluir esta guía:

- Requisitos: Docker, Make, un dominio propio (para SSL).
- Clonar los 5 repos.
- Crear la red externa compartida: `make create-network` (crea la red `chatbot-network`).
- Levantar el stack de infraestructura: `docker compose up` desde `chatbot-creator-infra` levanta PostgreSQL, MongoDB, MinIO, Valkey, Qdrant y nginx.
- Levantar cada servicio de aplicación (backend, frontend, llm, widget) y conectarlo a la misma red.
- Cómo verificar que todo levantó bien.
