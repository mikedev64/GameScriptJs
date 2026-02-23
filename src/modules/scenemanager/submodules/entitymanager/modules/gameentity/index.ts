import type IComponentAudio from "./components/audio/type";
import type IComponentSprite from "./components/sprite/type";
import type IComponentText from "./components/text/type";
import ComponentTransform from "./components/transform";
import type IComponentTransform from "./components/transform/type";
import type IGameEntity from "./type";

export default class GameEntity implements IGameEntity{
        active: boolean = true;
        name: string;
        layer: number;

        Transform: IComponentTransform = new ComponentTransform();
        Sprite?: IComponentSprite | undefined;
        Audio?: IComponentAudio | undefined;
        Text?: IComponentText | undefined;

        constructor(name: string, layer: number, Sprite?: IComponentSprite, Audio?: IComponentAudio, Text?: IComponentText) {
                this.name = name;
                this.layer = layer;
                this.Sprite = Sprite;
                this.Audio = Audio;
                this.Text = Text;
        }
}