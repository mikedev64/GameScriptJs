import type IComponentSprite from './type';

export default class ComponentSprite implements IComponentSprite {
        source: string;
        flip: { x: boolean; y: boolean } = {
                x: false,
                y: false,
        };

        constructor(source: string) {
                this.source = source;
        }
}
