import type IComponentAudio from "./components/audio/type";
import type IComponentSprite from "./components/sprite/type";
import type IComponentText from "./components/text/type";
import type IComponentTransform from "./components/transform/type";

export default interface IGameEntity {
        active: boolean;
        name: string;
        layer: number;

        readonly Transform: IComponentTransform;
        readonly Sprite?: IComponentSprite;
        readonly Audio?: IComponentAudio;
        readonly Text?: IComponentText;
}