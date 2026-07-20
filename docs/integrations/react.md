---
sidebar_position: 2
---

# Integrar el widget en React

El widget de Chatbot Creator se distribuye como un bundle IIFE (`widget.iife.js` + `widget.css`) el mismo que se usa en la [integración HTML](/docs/integrations/html) no hay un paquete de npm para instalar. En una app React hay que inyectar ese script manualmente, ya que no podés simplemente pegar un `<script>` en el JSX.

## 1) Copiar tu Agent ID

Igual que en la integración HTML, hacé click en el botón "Source" de tu agente en `https://chatbotcreator.net/my-chatbots` para obtener el snippet con tu `data-agent-id` (ver el paso a paso completo en [Integrar el widget en HTML](/docs/integrations/html#1-copiar-el-código-del-widget-desde-la-web)).

## 2) Crear un componente que monte el widget

Con el `agent-id` copiado, creá un componente que agregue el script en un `useEffect` y lo remueva al desmontarse (para evitar que se duplique con hot-reload o si el componente se vuelve a montar):

```jsx
import { useEffect } from 'react';

const AGENT_ID = 'ac679a23-f316-4546-a616-3e12a0ea209'; // tu Agent ID
const WIDGET_SRC = 'http://localhost:80/widget/widget.iife.js'; // URL del widget

export function ChatbotWidget() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = WIDGET_SRC;
    script.setAttribute('data-agent-id', AGENT_ID);
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return null;
}
```

Renderizalo una sola vez, en algún componente que viva durante toda la sesión (por ejemplo tu layout raíz):

```jsx
function App() {
  return (
    <>
      {/* resto de tu app */}
      <ChatbotWidget />
    </>
  );
}
```

## 3) Agregar tu dominio a Allowed Origins

Igual que con cualquier otra integración, tenés que agregar el dominio donde corre tu app React (por ejemplo `http://localhost:5173` en desarrollo, o tu dominio de producción) a **Allowed Origins (CORS)** en la configuración del agente si no, el bot no va a responder. Ver [Personalizar tu chatbot](/docs/agentes/personalizar-agente#allowed-origins-cors--obligatorio).

Y listo, ya tenés el chatbot funcionando dentro de tu app React.

