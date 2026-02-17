```ts
interface ComponentTransform {
	position: {
		x: number;
		y: number;
	};
	rotation: number;
	scale: {
		width: number;
		height: number;
	};
}
```
### Propiedades
- **position:** Contiene la información sobre la posición del objeto/componente en el espacio de juego
- **"grados" rotation:** Contiene la información sobre la rotación del objeto/componente en el espacio de juego (0 - 360)
- **scale:** Contiene la informacion sobre el tamaño vertical y horizontal del objeto/componente