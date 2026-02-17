# Singleton
maneja el bucle de juego, controlando los accesos al bucle de renderizado y ejecucion logico y creando sus respectivas instancias unicas
#### Contiene:
- [RenderSystem](RenderSystem.md)
- [LogicSystem](LogicSystem.md)
---
```ts
interface GameLoop {
	// Private Properties
	#render: RenderSystem;
	#logic: LogicSystem;
	// Properties
	GetRenderInstance(): RenderSystem;
	getLogicSystem(): getLogicSystem;
}
```