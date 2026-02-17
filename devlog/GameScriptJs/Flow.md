### 🎮 Entrada de Usuario
1. Usuario interactúa (mouse / teclado)
2. InputSystem detecta cambios
3. Componentes que usan InputSystem leen el estado
4. Se ejecuta la lógica del componente
5. Se actualiza el estado interno
6. RenderSystem refleja los cambios visuales
---
### 🔊 Audio
1. Componente de Audio genera evento de reproducción
2. AudioComponent envía la señal al **Mixer**
3. Mixer enruta al canal correspondiente
4. Canal principal o secundario procesa volumen / ganancia
5. AudioContext emite el sonido

> El **Mixer es independiente** de los componentes y actúa como puente central.
---
### 🌐 Red (Opcional)
1. NetworkManager recibe o envía datos
2. Emite eventos internos
3. Componentes suscritos procesan la información
4. Se actualiza el estado del juego