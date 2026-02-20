import type IGameEntity from "./components/gameentity/type";

export default interface IEntityManager {
    [entityName: string]: IGameEntity | ((name: string) => void);
    createEntity(name: string): void;
    deleteEntity(name: string): void;
}