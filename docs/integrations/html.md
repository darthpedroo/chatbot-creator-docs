---
sidebar_position: 1
---

# Integrar el widget en HTML

Para integrar el widget en una web HTML, seguimos los siguientes pasos.

## 1) Copiar el código del Widget desde la WEB

Para integrar el widget en una página HTML, hacemos lo siguiente.

Hacemos click en el botón de "SOURCE" y nos va a devolver el siguiente código.

Nos dirigimos a la url: https://chatbotcreator.net/my-chatbots

```html
<script 
src="http://localhost:80/widget/widget.iife.js" 
data-agent-id="ac679a23-f316-4546-a616-3e12a0ea209" 
defer
></script>
```

![Get Source](images/get_source.png)

## 2) Agregar el widget a nuestro código fuente.

Usaremos este html de ejemplo:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mi Sitio Web con Chatbot</title>
    <style>
        body { font-family: sans-serif; padding: 40px; line-height: 1.6; }
        .container { max-width: 800px; margin: auto; }
    </style>
</head>
<body>

    <div class="container">
        <h1>¡Hello World!</h1>
        <p>Este es un ejemplo de cómo se verá tu sitio una vez que integres el widget de Chatbot.</p>
        <p>El chat aparecerá automáticamente en la esquina inferior derecha después de que pegues el código.</p>
    </div>

    <script 
        src="http://localhost:80/widget/widget.iife.js" 
        data-agent-id="ac679a23-f316-4546-a616-3e12a0ea209" 
        defer>
    </script>
    </body>
</html>
```

:::caution NOTA IMPORTANTE
Es importante que agregues el dominio de tu página a la lista de Allowed Sites en la página del bot. De lo contrario, el bot no va a responder por razones de seguridad
:::

![Agregar origenes](images/allowed_origins.png)

Y listo, ya tenes integrado el Chatbot listo para responder preguntas!

![Final Web View](images/final.png)