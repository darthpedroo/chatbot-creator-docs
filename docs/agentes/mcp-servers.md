---
sidebar_position: 3
---

# Conectar MCP Servers

Un **MCP server** es un servicio externo que le da a tu agente herramientas adicionales (tools), por ejemplo consultar un sistema propio, disparar una acción o traer datos en tiempo real que no están en el prompt ni en los archivos que subiste. MCP (Model Context Protocol) es un estándar abierto para conectar este tipo de herramientas a un agente de IA. Tu agente decide por sí solo cuándo usarlas según la pregunta del usuario.

Conectar un MCP server tiene dos pasos:

1. Agregar el server a tu cuenta, una sola vez.
2. En cada agente, elegir qué servers usa y qué tools de cada uno tiene habilitadas.

## Agregar un MCP server a tu cuenta

Los servers se administran desde **MCP Servers** en la barra de navegación. Para agregar uno, entrá a **Add MCP Server** y completá:

- **Name**: un nombre para reconocerlo, por ejemplo "CRM". No puede repetirse entre tus servers.
- **Server URL**: la dirección del server, por ejemplo `https://my-mcp-server.com/mcp`.
- **Auth Token (optional)**: si el server pide autenticación, el token. Se guarda cifrado y se envía como `Authorization: Bearer <token>` en cada conexión. Dejalo vacío si el server no lo necesita.

Un mismo server puede usarse en todos tus agentes, sin cargarlo de nuevo en cada uno.

## Administrar tus servers

En la página **MCP Servers** cada server tiene:

- **Test**: se conecta al server y muestra las tools que ofrece, o el error si no pudo conectarse. **Test All** prueba todos a la vez.
- **Editar** (ícono del lápiz): cambiar el nombre, la URL o el token. Si dejás el campo del token vacío, se mantiene el que estaba. Para sacarlo, marcá **Remove authentication**.
- **Delete**: solo aparece si ningún agente usa el server. Si está en uso, en su lugar aparece **Linked**, con la lista de agentes que lo usan: quitalo de esos agentes y vas a poder borrarlo.

El token nunca vuelve a mostrarse después de guardarlo. La página solo indica con el ícono de candado que el server tiene uno.

## Usar un server en un agente

En la edición del agente, en la tarjeta **MCP Server Tools**:

1. Hacé click en los servers que querés que use el agente.
2. Debajo, en **Enabled tools**, aparecen las tools de cada server elegido. Marcá las que el agente puede usar.
3. Guardá con **Update Agent**.

**Un server recién elegido empieza sin tools habilitadas**: hasta que marques alguna, el agente no lo usa (ni siquiera se conecta a él). Esto te permite:

- **Restringir al agente**: si el server tiene tools para borrar o modificar datos, podés darle al agente solo las de consulta.
- **Ahorrar créditos**: la descripción de cada tool habilitada se envía al modelo en cada mensaje y consume tokens de entrada. Habilitá solo las que el agente necesita.

### Cuando una tool deja de existir

Si una tool que habilitaste fue renombrada o eliminada en el server, aparece resaltada con un ícono de advertencia. El agente sigue funcionando con sus otras tools, solo que no puede usar esa. Desmarcala para quitarla y, si fue renombrada, habilitá la nueva.

Si el server no responde mientras editás el agente, vas a ver **Couldn't verify the tools of this server** con un botón **Retry**. Las tools que ya tenías habilitadas se mantienen.

## Requisitos del server

- Tiene que usar el transporte **Streamable HTTP** de MCP.
- La autenticación soportada es un token Bearer. No hay campos para otros headers ni para OAuth.
- La URL tiene que ser pública (`http` o `https`): por seguridad no se aceptan direcciones de redes internas como `localhost` o `192.168.x.x`.
