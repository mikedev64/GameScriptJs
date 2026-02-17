```ts
interface IFiledataStructure {
	type: "image" | "video" | "audio";
	size: number;
	name: string;
	content: object;
}

interface Filedata {
	// Methods
	createFiledata(name: string, content: Blob | object | Record<unknown, unknown> | string | number | boolean): IFiledataStructure;
}
```
### Metodos
- **createFiledata():** devuelve una estructura de tipo `IFiledataStructure` dependiendo el contenido