# Singleton
Este sistema maneja el bucle de actualizacion para ejecucion de scripts/classes/funciones de juego, con una frecuencia de actualizacion de 60 veces por segundos configurable
```ts
interface LogicSystem {
	// Private Properties
	#tickCounter: number;
	#timeoutId: number;
}
```