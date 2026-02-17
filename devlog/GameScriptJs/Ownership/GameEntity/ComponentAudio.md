```ts
interface ComponentAudio {
	// Properties
	source: string;
	output: string;
	loop: boolean;
	volume: number;
	// Methods
	Play(): void;
	Pause(): void;
}
```
### Propiedades
- **source:** Contiene la ubicación de la fuente de sonido que se reproducirá
- **output:** Contiene el nombre de la pista/grupo/salida de audio por donde se reproducirá el audio
- **loop:** Contiene el indicador de repetición de la fuente de audio
- **volume:** indica el volumen de al fuente de audio, independientemente del volumen de la salida de audio
### Metodos
- **Play():** Reproduce la fuente de audio actual
- **Pause():** Detiene la fuente de audio actual