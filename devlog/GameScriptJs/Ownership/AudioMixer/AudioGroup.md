```ts
interface AudioGroup {
	// Privates
	#context: GainNode;
	// Properties
	name: string;
	channels: Record<string, AudioGroup>;
	// Methods
	setVolume(value: number): void;
	getVolume(): number;
	mute(): void;
	unmute(): void;
}
```
### Propiedades Privadas
- **#context:** Contiene el contexto del nodo de ganancia de la Web Audio API
### Propiedades
- **name:** Contiene el nombre del grupo de audio
- **channels:** Contiene una lista de nodos de ganancia, para subgrupos de este mismo nodo
### Metodos
- **setVolume():** Asigna el volumen al grupo de audio
- **getVolume():** Obtiene el volumen actual del grupo de audio
- **mute():** Silencia la salida del grupo de audio
- **unmute():** Remueve el silencio la salida del grupo de audio