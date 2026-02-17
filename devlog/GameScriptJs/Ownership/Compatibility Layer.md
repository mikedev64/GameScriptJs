# Singleton
Una capa/interfaz que permitirá la comunicación del motor a una accion en concreto, dependiendo en que plataforma se encuentre la ejecución del juego
En caso de:
- **Standalone:** El juego esta en una ventana de ElectronJs que se ejecuta aparte
- **Embed:** El juego esta en una pagina web o se ejecuta en el navegador
### Requiere:
- [FileData](./FileData.md)
---
```ts
interface CompatibilityLayer {
	// Properties
	readonly platform: "browser" | "electron";
	// Private Methods
	#getPlatform(): void;
	// Methods
	openResource(resource_name: string): Prmoise<IFiledataStructure>;
	createResource(resource_name: string, content: IFiledataStructure): Prmoise<IFiledataStructure>;
	deleteResource(resource_name: string): Prmoise<IFiledataStructure>;
}
```
### Propiedades Privadas
- **_(solo lectura)_ platform:** contiene informacion sobre en que plataforma se esta ejecutando el proyecto
### Metodos Privados
- **getPlatform():** asigna el valor de `#platform` dependiendo la plataforma sobre la que este en ejecucion el programa
### Metodos
- **openResource:()** devuelve el contenido de un recurso, ay sea una imagen, archivo, etc. devolvera un objeto por defecto en caso de un error o que el recurso no este disponible
- **createResource():** crea un recurso en la plataforma actual con nombre y contenido