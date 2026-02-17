## Singleton
Maneja los canales de salida de audio, siendo un manejador especifico de estos
#### Requiere:
- [AudioGroup](./AudioGroup.md)
```ts
interface AudioMixer {
	//Privates
	#context: AudioContext;
	// Properties
	channels: Record<string, AudioGroup>;
	// Methods
	getAudioGroup(channel_name: string): AudioGroup;
}
```
### Propiedades Privadas
- **#context:** Contiene el contexto general de la Web Audio API
### Propiedades
- **channels:** Contiene los distintos nodos de ganancia, simulando un sistema de canales de audio independientes, que permiten subgrupos consecutivamente, incluido el master
### Metodos
- **getAudioGroup():** Obtiene el grupo de audio basado en su nombre identificatorio