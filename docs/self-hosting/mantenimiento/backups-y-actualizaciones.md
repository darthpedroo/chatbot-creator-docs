---
sidebar_position: 1
---

# Backups y actualizaciones

:::caution En construcción
Esta sección todavía no está escrita. Este es un esqueleto de lo que va a cubrir.
:::

Lo que va a incluir esta guía:

- Backup de PostgreSQL: `make backup-postgres instance_name=postgres_database` (genera un dump con fecha).
- Restaurar un backup: `make restore-postgres dump=<archivo>` (mata conexiones, dropea y recrea la base antes de restaurar).
- Cómo versiona cada servicio sus releases (tags de GitHub por repo `chatbot-creator`, `-frontend`, `-llm`, `-widget`) y cómo se dispara el build de una nueva imagen Docker al taggear.
- Cómo actualizar tu instancia a una versión nueva sin perder datos.
- Qué backupear además de Postgres (archivos de MongoDB, volumen de MinIO, Qdrant).
