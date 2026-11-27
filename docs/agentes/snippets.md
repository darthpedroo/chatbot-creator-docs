---
sidebar_position: 7
---

# Snippets

Un **snippet** es un bloque de texto que guardás una vez en tu cuenta y usás en el System Prompt de varios agentes. Sirve para las partes que se repiten entre bots, como el tono de la marca, la política de envíos o qué hacer con preguntas fuera de tema: cuando cambiás el snippet, cambia en todos los agentes que lo usan, sin editar uno por uno.

Se administran desde **Snippets** en la barra de navegación, que tiene dos pestañas: **My Snippets** y **Community**.

## Crear un snippet

En **My Snippets**, hacé click en **New Snippet** y completá:

- **Title**: el nombre con el que lo vas a usar en los prompts. No puede repetirse entre tus snippets, no puede empezar ni terminar con espacios y no puede tener los caracteres `{` ni `}`. Hasta 100 caracteres.
- **Description (optional)**: para acordarte para qué sirve. Hasta 500 caracteres.
- **Text**: el texto que se va a insertar en el prompt. Hasta 20.000 caracteres. No puede contener otro snippet.

## Usarlo en un agente

En la edición del agente, junto al **System Prompt**:

1. Poné el cursor donde querés que vaya el texto.
2. Hacé click en **Insert snippet** y elegí el snippet.

Se inserta una referencia como esta:

```
{{snippet:Tono de marca}}
```

Al responder, el agente recibe el prompt con cada referencia reemplazada por el texto del snippet, en el lugar donde la pusiste. Podés usar varios snippets en un mismo prompt, y el mismo más de una vez. También podés escribir la referencia a mano: el título tiene que coincidir exactamente.

Al guardar el agente se verifica que cada referencia corresponda a uno de tus snippets. Si alguna no existe, el agente no se guarda y el error indica cuál falta.

### Límites

- Un prompt puede usar hasta **20 snippets distintos**.
- El prompt completo, con los snippets reemplazados, puede tener hasta **100.000 caracteres**.

El texto de los snippets se envía al modelo en cada mensaje, igual que el resto del prompt, así que también consume tokens de entrada.

## Ver el prompt completo

El botón **Full prompt**, junto al System Prompt, muestra el prompt tal como lo va a recibir el agente, con cada snippet reemplazado y resaltado. Muestra lo que tenés escrito en el formulario, aunque todavía no lo hayas guardado.

- Las referencias que no corresponden a ningún snippet aparecen en rojo.
- Si tenés activados los [botones de respuesta](/docs/agentes/botones-de-respuesta), al final aparece, resaltada en otro color, la instrucción que se le agrega al agente para que sepa cómo ofrecerlos.
- Si el agente tiene archivos, en cada pregunta se le agregan al final los fragmentos relevantes. Como dependen de la pregunta, no se muestran en esta vista.
- **Copy full prompt** copia el prompt completo, por ejemplo para usarlo en otro lado o revisarlo.

## Editar un snippet

Desde **My Snippets**, con **Edit**. Tené en cuenta que:

- **Cambiar el texto** cambia en el momento el prompt de todos los agentes que usan el snippet.
- **Cambiar el título** rompe las referencias de los agentes que lo usan, porque siguen apuntando al título viejo. Antes de guardar vas a ver una advertencia con la lista de esos agentes. Hasta que actualices sus prompts con el título nuevo, esos agentes responden sin el texto del snippet.

## Borrar un snippet

Un snippet solo se puede borrar si ningún agente lo usa. Si está en uso, en lugar de **Delete** aparece **Linked**, con la lista de agentes: sacá la referencia del prompt de esos agentes, guardalos, y vas a poder borrarlo.

## Community snippets

La pestaña **Community** tiene snippets públicos, listos para usar. Con el botón **+** se agrega una copia a **My Snippets**:

- La copia es tuya: podés editarla y adaptarla a tu negocio.
- Los cambios que se hagan después al snippet de la comunidad no afectan tu copia ni tus agentes.
- Si ya tenés un snippet con el mismo título, se te pide otro título para la copia.
- Los que ya agregaste aparecen como **Added**.
