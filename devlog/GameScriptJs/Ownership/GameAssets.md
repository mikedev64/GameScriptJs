## Singleton
Este maneja los recursos multimedia disponibles en la carpeta `/public/` del proyecto, permitiendo tener un control de los mismos, advirtiendo sobre la disponibilidad, existencia y contenido para debugging y gestion de los mismos

---
```ts
interface FileMetadata {
	name: string;
	size: number;
	blob: BrowserBlob;
	type: "jpg" | "jpeg" | "png" | "mp4" | "webm" | "webp" | "json" | "xml";
}

interface GameAssets {
	// Private Properties
	#files: Record<string, FileMetadata>;
	// Methods
	searchFile(name: string): FileMetadata;
}
```
### Propiedades Privadas
- **#files:** Contiene la lista de archivos disponibles/existentes en la carpeta `/public/`
### Metodos
- **searchFile():** Busca el archivo basado en su nombre (devuelve un FileMetadata con datos de placeholder, en caso de generar un error o no encontrar el archivo especificado)