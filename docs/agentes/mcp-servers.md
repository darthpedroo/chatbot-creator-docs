---
sidebar_position: 3
---

# Conectar MCP Servers

Un **MCP server** es un servicio externo que le da a tu agente herramientas adicionales, por ejemplo, consultar un sistema propio, disparar una acción, o traer datos en tiempo real que no están en el prompt ni en los archivos que subiste. MCP (Model Context Protocol) es un estándar abierto para conectar este tipo de herramientas a un agente de IA; tu agente decide por sí solo cuándo usarlas según la pregunta del usuario.

## Cómo agregar un MCP Server

En la sección **"MCP Server Tools"** del editor de tu agente:

1. Hacé click en "Add Server".
2. Pegá la URL del servidor MCP (por ejemplo `https://my-mcp-server.com`).
3. Guardá los cambios del agente.

Podés agregar más de un servidor, y quitar cualquiera con el ícono de la X al lado.
![sección "MCP Server Tools" del editor de agente con una URL de ejemplo cargada](mcp_server.png)

## Alcance actual

Hoy la configuración de un MCP server es solo la URL, no hay un campo para autenticación (API keys, tokens, headers) ni para elegir el tipo de transporte. Esto significa que, por ahora, solo podés conectar servidores MCP que sean accesibles sin credenciales.
