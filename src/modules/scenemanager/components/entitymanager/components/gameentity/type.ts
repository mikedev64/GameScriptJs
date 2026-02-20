import type IComponentTransform from "./components/transform/type";

export default interface IGameEntity {
        active: boolean;
        name: string;
        layer: number;

        Transform: IComponentTransform;
        /* Sprite?: IComponentSprite;
        Audio?: IComponentAudio;
        Text?: IComponentText; */
}