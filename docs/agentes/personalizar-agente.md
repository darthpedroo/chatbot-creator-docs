---
sidebar_position: 2
---

# Personalizar tu chatbot

Desde la pantalla de edición de tu agente podés ajustar todo lo que no se configura al crearlo.

## Apariencia y comportamiento

- **Tags**: etiquetas para agrupar tus agentes (por ejemplo, por cliente) y filtrarlos en My Chatbots. No cambian cómo responde el agente. Ver [Tags](/docs/agentes/tags).
- **Chatbot Theme**: el estilo visual del widget flotante. Hay varios temas para elegir: `light`, `dark`, `emerald`, `midnight`, `sunset`, `ocean`, `cyberpunk`, `corporate`, `rose` y `high_contrast`.
- **Welcome Message**: el mensaje que ve el usuario apenas abre el chat. Puede llevar botones; ver [Botones de respuesta](/docs/agentes/botones-de-respuesta).
- **Enable reply buttons** y **Max buttons per reply**: permiten que el chatbot muestre botones debajo de sus respuestas. Ver [Botones de respuesta](/docs/agentes/botones-de-respuesta).
- **Frequently Asked Questions**: una lista de preguntas sugeridas que se muestran como accesos rápidos dentro del chat.
- **System Prompt**: las instrucciones del agente (lo mismo que el Prompt de la creación, editable en cualquier momento). Puede incluir textos guardados en tu cuenta que se reutilizan entre agentes; ver [Snippets](/docs/agentes/snippets).
- **MCP Server Tools**: los MCP servers que usa el agente y qué tools de cada uno tiene habilitadas. Ver [Conectar MCP Servers](/docs/agentes/mcp-servers).

![edit agent component](edit_agent.png)

## Allowed Origins (CORS) obligatorio

Este es el campo más importante para que tu chatbot funcione: la lista de dominios desde donde se permite que el widget hable con tu agente.

- Si el campo queda **vacío, el chatbot no va a responder en ningún sitio**, por seguridad.
- Agregá el o los dominios de tu web en formato `https://tu-sitio.com`.
- Hay un botón "Add Current Origin" que agrega automáticamente el dominio desde el que estás viendo la página (útil si estás probando en `localhost` o en un dominio de staging).

Este mismo campo es el que tenés que completar antes de [integrar el widget en tu web](/docs/integrations/html).

## Probar tu agente antes de publicarlo

Cada agente tiene una página de **Playground** donde podés chatear con él tal como lo haría un usuario real, usando el mismo widget que después vas a embeber en tu sitio. Es la forma más rápida de validar el prompt, el tema visual y las respuestas antes de compartir el chatbot.

![pantalla de Playground con una conversación de prueba](playground.png)

## Ver el historial de conversaciones

En la página de **Historial** del agente podés revisar las conversaciones que tuvieron los usuarios con tu bot útil para ver qué preguntan y ajustar el prompt o la base de conocimiento en consecuencia.

![Pantalla con todas las conversaciones de un chatbot.](conversation_logs.png)
![Detalle de una conversación.](conversation_detalle.png)