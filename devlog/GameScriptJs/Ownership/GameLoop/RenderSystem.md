# Singleton
Este sistema maneja el bucle de renderizado de imagen, con un limite de actualizacion personalizable

----
```ts
interface RenderSystem {
	// Properties
	tickCounter: number;
	#timeoutId: number;
	// Methods
}
```