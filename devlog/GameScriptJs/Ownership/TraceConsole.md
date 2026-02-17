## Singleton
```ts
interface ITrace {
	type: "log" | "warn" | "error";
	source: "system" | "user";
	message: string; 
	caller: string;
}

interface ITraceFiltered {
	message: string;
	caller: string;
}

type TCallback = (data: ITraceFiltered) =>void;

interface TraceConsole {
	// Privates
	#callbacks: TCallback[];
	// Properties
	registry: ITrace[];
	// Private Methods
	#CallEvents(): void;
	// Methods
	Log(data: ITraceFiltered): void;
	Warn(data: ITraceFiltered): void;
	Error(data: ITraceFiltered): void;
}
```
### _Propiedades Privadas_
- **#callback:** Contiene un arreglo de todas las funciones registradas que se ejecutaran al detectar cambios en el historial de registros
### Propiedades
- **registry:** Contiene un arreglo que provee los mensajes, tipos y nombres de funciones, que generaron un registro
### _Metodos Privados_
- **#CallEvents:** llama a los eventos registrados, para notificar sobre una nueva entrada del registro
### Metodos
- **Log():** Guarda un registro de tipo 'log'
- **Warn():** Guarda un registro de tipo 'warn'
- **Error():** Guarda un registro de tipo 'error'