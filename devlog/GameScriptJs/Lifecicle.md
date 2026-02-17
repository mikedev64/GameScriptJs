### 🔰 Inicio del Motor

1. **Inicializar Core**
    - Validar configuración del motor
    - Registrar sistemas habilitados (Audio, Network, Input, etc.)
2. **Crear Ventana**
    - Inicializar contexto gráfico (Canvas / WebGL)
    - Configurar resolución y escalado
3. **Inicializar Sistemas**
    - InputSystem
    - RenderSystem
    - AudioSystem (Mixer)
    - Logger
    - NetworkManager _(opcional según configuración)_
4. **Cargar Recursos**
    - Imágenes (`jpg`, `jpeg`, `png`, `webp`)
    - Video (`mp4`)
    - Audio (según soporte del navegador) > Recursos incompatibles serán omitidos silenciosamente o reportados vía Logger.
5. **Iniciar Bucles**
    - Iniciar **Bucle Lógico**
    - Iniciar **Bucle de Renderizado**

### 🛑 Detención del Motor

1. **Detener Bucles**
    - Detener Bucle de Renderizado
    - Detener Bucle Lógico
2. **Liberar Recursos**
    - Descargar imágenes
    - Descargar video
    - Liberar buffers de audio
3. **Cerrar Ventana**
    - Destruir contexto gráfico
    - Limpiar referencias internas
4. **Finalizar Core**
    - Flush del Logger
    - Cierre de conexiones de red (si aplica)

## Bucles del Motor
---
### Bucle Lógico (Logic Loop)
Responsabilidades:
- Ejecutar scripts del desarrollador
- Procesar componentes activos (`GameEntity.active === true`)
- Agrupar componentes por tipo para reducir overhead
- Ejecutar sistemas en orden determinístico

Orden típico:
1. InputSystem
2. Lógica de componentes
3. Audio (actualización de estados)
4. Network (si está activo)

> Este bucle **no renderiza**, solo calcula estado.
### Bucle de Renderizado (Render Loop)
Responsabilidades:
- Limpiar canvas
- Ordenar entidades por `layer`
- Renderizar solo entidades visibles
- Dibujar sprites y elementos gráficos

> El render loop **no ejecuta lógica de juego**.