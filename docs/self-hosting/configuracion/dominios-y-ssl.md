---
sidebar_position: 2
---

# Dominios y SSL

:::caution En construcción
Esta sección todavía no está escrita. Este es un esqueleto de lo que va a cubrir.
:::

El reverse proxy de `chatbot-creator-infra` usa nginx con dos configuraciones intercambiables vía la variable `NGINX_FILE`. Lo que va a incluir esta guía:

- Diferencia entre `nginx.dev.conf.template` (desarrollo, sin SSL) y `nginx.prod.conf.template` (producción, con SSL).
- Generar certificados con Let's Encrypt/certbot: primero un dry-run (`make dry-run-letsencrypt`), después la emisión real (`make generate-certificate-letsencrypt`).
- Cambiar `NGINX_FILE` a `nginx.prod.conf.template` una vez que los certificados están generados.
- Cómo apuntar tus propios dominios (backend, frontend, widget, archivos de MinIO) a cada servicio.
