---
sidebar_position: 8
---

# Tags

Las **tags** son etiquetas con color que le ponés a tus agentes para agruparlos, por ejemplo por cliente (`ACME`, `Panadería Pérez`) o por tipo (`ventas`, `soporte`). Sirven para encontrar rápido los agentes de un grupo en **My Chatbots**. No cambian en nada cómo responde un agente.

Un agente puede tener varias tags, y una tag puede estar en muchos agentes.

## Ponerle tags a un agente

En la edición del agente, en la tarjeta **Identity & Behavior**, está el campo **Tags**:

1. Empezá a escribir: aparecen tus tags que coinciden, con la cantidad de agentes que tiene cada una.
2. Elegí una de la lista, o presioná **Enter**.
3. Si la tag no existe, aparece **Create "…"** para crearla en el momento, con el color gris. El color lo podés cambiar después desde la sección Tags.
4. Guardá con **Update Agent**.

Para sacar una tag, usá la **x** del chip. Un agente puede tener hasta 20 tags.

### Desde My Chatbots

También podés cambiar las tags sin entrar a editar el agente. En la tarjeta del agente, en **My Chatbots**, hacé click en **Add tags**, o en el lápiz al lado de sus tags si ya tiene alguna. Se abre el mismo selector: elegí o creá las tags y hacé click en **Save**. Si cerrás sin guardar, no se cambia nada.

Las mayúsculas no cuentan para distinguir tags: si ya tenés `ACME` y escribís `acme`, se usa la que ya existe en vez de crear otra. Así se evitan duplicados por un error de tipeo.

## Filtrar en My Chatbots

Arriba del listado de **My Chatbots** aparecen tus tags. Hacé click en una o más para ver solo los agentes que las tienen:

- **Match all**: muestra los agentes que tienen **todas** las tags elegidas. Por ejemplo, `ACME` + `ventas` muestra los agentes de ventas de ACME.
- **Match any**: muestra los agentes que tienen **al menos una** de las tags elegidas. Por ejemplo, `ACME` + `Panadería Pérez` muestra los agentes de los dos clientes.
- **Untagged**: muestra los agentes que no tienen ninguna tag, para encontrar los que te falta clasificar.
- **Clear**: quita el filtro.

Con una sola tag elegida, las dos opciones muestran lo mismo, así que el selector aparece recién cuando elegís dos o más.

El filtro queda guardado en la dirección de la página: se mantiene si recargás, si volvés después de editar un agente, o si compartís el link.

## La sección Tags

Desde **Tags**, en la barra de navegación, administrás todas tus tags:

- **Crear** una tag con nombre y color, sin tener que estar editando un agente.
- **Editar** (ícono del lápiz): cambiar el nombre o el color. El cambio se ve en todos los agentes que la tienen, así que es la forma de corregir un error de tipeo de una sola vez.
- **Borrar** (ícono del tacho): se puede borrar aunque esté en uso. Antes de borrar, te avisa en cuántos agentes está: se les saca la tag, pero los agentes no cambian en nada más.
- La cantidad de agentes de cada tag es un link a **My Chatbots** filtrado por esa tag.

## Colores

Hay 10 colores: gris, rojo, naranja, ámbar, verde, verde azulado, azul, índigo, violeta y rosa. Están pensados para leerse bien en el tema claro y en el oscuro.

## Límites

- Hasta **100 tags** por cuenta.
- Hasta **20 tags** por agente.
- Nombres de hasta **40 caracteres**, únicos sin importar mayúsculas.

## Exportar e importar

Al exportar la configuración de un agente (**Export Config**), las tags se guardan por nombre. Al importarla, se usan las tags de tu cuenta con ese nombre y se crean las que no existan, así que también funciona al importar en otra cuenta.
