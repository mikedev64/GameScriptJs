Maneja las escenas del proyecto actual, junto a su respectiva lista de entidades
#### Requiere:
- [EntityManager](EntityManager.md)
```ts
interface SceneManager {
	// Properties
	sceneList: {
		id: number;
		name: string;
		entities: EntityManager;
	}[];
	activeScene: number;
	
	// Methods
	createScene(sceneName: string): void;
	activeScene(idNumber: number): void;
}
```