# Singleton
maneja las teclas presionadas

---
```ts
interface IKey {
	code: string;
	key: string;
	type: "special" | "letter" | "numbers"
}

interface InputManager {
	// Private Properties
	#keys: IKey[]
	// Methods
	getKeyDown(code: string): IKey;
}
```