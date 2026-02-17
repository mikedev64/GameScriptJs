## Singleton
expone el estado del entorno del motor, permitiendo visualizar el estado y datos de diagnostico al momento de ejecutar el proyecto
```ts
interface EngineState {
	// Private Properties
	frametime: number;
	running: boolean;
}
```
### Propiedades Privadas
- **global:** Contiene las variables que determinan estados y referencias del motor en uso
### Metodos
- **GetVariable:** Retorna el resultado y el tipo de la variable gestionada por el motor