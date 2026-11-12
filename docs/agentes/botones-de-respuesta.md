---
sidebar_position: 6
---

# Botones de respuesta

Tu chatbot puede mostrar botones debajo de sus respuestas, para que el visitante elija una opción con un click en vez de escribirla. Al hacer click, el texto del botón se envía al chat tal cual, como si el visitante lo hubiera escrito.

## Activarlos

En la edición del agente, en la tarjeta **Prompt & Greeting**:

- **Enable reply buttons**: activa los botones para este agente. Apagado, el chatbot no muestra ningún botón, tampoco los del mensaje de bienvenida.
- **Max buttons per reply**: cuántos botones puede mostrar el chatbot como máximo en cada respuesta, de 1 a 20. Por defecto son 5.

Guardá con **Update Agent** para aplicar los cambios.

## Quién elige los botones

Vos no elegís qué botones salen en cada respuesta: lo decide el chatbot según la conversación. Puede mostrar botones en una respuesta y en la siguiente no.

Lo podés orientar desde el **System Prompt**. Por ejemplo:

- "Cuando el cliente no dice qué necesita, ofrecé botones con los temas que atendés."
- "Después de explicar un trámite, ofrecé un botón para ver los requisitos."
- "No ofrezcas botones cuando des datos de contacto."

Cada botón tiene hasta 40 caracteres. Si el chatbot propone más botones que el máximo, se muestran solo los primeros.

## Botones en el mensaje de bienvenida

Los botones del mensaje de bienvenida sí los escribís vos. Agregá al final del **Welcome Message** una línea con este formato:

```
[botones: Opción A | Opción B]
```

Por ejemplo:

```
¡Hola! Soy el asistente de Mueblería Roble. ¿En qué te ayudo?
[botones: Ver productos | Envíos | Cambios y garantías]
```

Reglas:

- Hasta 20 botones, de hasta 40 caracteres cada uno. Si no se cumple, el agente no se guarda y se muestra el error.
- Un botón no puede contener `|` ni `]`.
- La línea tiene que cerrar con `]`.
- Escribí cada opción como la escribiría el cliente, porque eso es lo que se envía al tocarla.

Si **Enable reply buttons** está apagado, el visitante ve el mensaje sin los botones y sin la línea `[botones: ...]`. La pantalla de edición te avisa cuando pasa eso.

## Cómo se ven en el chat

- Solo se ven los botones del último mensaje del chatbot. Cuando el visitante envía algo, con un botón o escribiendo, los botones desaparecen.
- Mientras el chatbot está respondiendo, los botones no se pueden tocar.
- En el **Historial** del agente, cada respuesta muestra los botones que se ofrecieron.

## Botones y preguntas frecuentes

Las **Frequently Asked Questions** siguen funcionando igual: al tocar una, la pregunta se copia en el campo de texto para que el visitante la revise antes de enviarla. Un botón de respuesta, en cambio, se envía directo.

## Consumo de créditos

Con los botones activos, cada consulta al agente lleva instrucciones extra para el chatbot. Eso suma algunos tokens de entrada a cada consulta, así que consume un poco más de créditos.
