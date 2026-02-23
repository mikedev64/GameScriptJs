import type IEntityManager from "./submodules/entitymanager/type";

export default interface ISceneManager {
        readonly sceneList: {
                id: number;
                name: string;
                entities: IEntityManager;
        }[]
        activeScene: number;

        createScene(sceneName: string): void;
        switchScene(id: number): void;
}