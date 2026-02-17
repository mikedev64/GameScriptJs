Maneja las entidades del proyecto actual
#### Requiere:
- [GameEntity](GameEntity.md)
```ts
interface EntityManager {
	// Properties
	[entityName: string]: GameEntity
	// Methods
	createEntity(nameEntity: string): void;
	delete(nameEntity: string): void;
}
```