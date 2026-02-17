Esta interfaz refleja la estructura de una entidad en el espacio de juego
#### Requiere:
- [ComponentTransform](ComponentTransform.md)
#### Opcional:
- [ComponentSprite](ComponentSprite.md)
- [ComponentAudio](ComponentAudio.md)
- [ComponentText](./ComponentText.md)
```ts
interface GameEntity {
	// Properties
	active: boolean;
	name: string;
	layer: number;
	// Classes
	Transform: ComponentTransform;
	Sprite?: ComponentSprite;
	Audio?: ComponentAudio;
}
```
- **active:** Indica si el componente esta activo, afectando a su comportamiento, tanto al renderizado (si aplica) como a la ejecución de scripts
- **name:** Indica el nombre del componente _(único)_
- **layer:** Indica la capa de renderizado donde estará el objeto/componente, afectando el orden de muestreo de los mismos
- **Transform:** Contiene información y métodos sobre la transformación del componente
- **(Opcional) "imágenes" Sprite:** Contiene información y métodos sobre lo que se mostrara en pantalla (Debe ser importado e instanciado)
- **(Opcional) "Sonido" Audio:** Contiene informacion y metodos para la reproduccion y salidas de audio (Debe ser importado e instanciado)