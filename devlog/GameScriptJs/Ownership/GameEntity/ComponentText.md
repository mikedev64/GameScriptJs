```ts
type TAlignmentPosition1 = "Top" | "Center" | "Bottom"
type TAlingmentPosition2 = "Left" | "Center" | "Right"

interface ComponentText {
	// Properties
	font: string;
	size: number;
	widthBox: number;
	heightBox: number;
	alignment: {´${TAlingmentPosition1}-${TAlingmentPosition2}´}
}
```
### Propiedades
- **font:** nombre de la fuente del texto
- **size:** tamaño de la fuente del texto
- **widthBox:** tamaño horizontal de la caja de texto
- **heightBox:** tamaño vertical de la caja de texto
- **alignment:** Posicion del texto a base de la caja de texto