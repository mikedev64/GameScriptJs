import type IComponentText from './type';

export default class ComponentText implements IComponentText {
        font: string;
        size: number;
        widthBox: number;
        heigthBox: number;
        alignment:
                | 'Top-Center'
                | 'Top-Left'
                | 'Top-Right'
                | 'Center-Center'
                | 'Center-Left'
                | 'Center-Right'
                | 'Bottom-Center'
                | 'Bottom-Left'
                | 'Bottom-Right';

        constructor(
                font: string,
                size: number,
                widthBox: number,
                heigthBox: number,
                alignment:
                        | 'Top-Center'
                        | 'Top-Left'
                        | 'Top-Right'
                        | 'Center-Center'
                        | 'Center-Left'
                        | 'Center-Right'
                        | 'Bottom-Center'
                        | 'Bottom-Left'
                        | 'Bottom-Right'
        ) {
                this.font = font;
                this.size = size;
                this.widthBox = widthBox;
                this.heigthBox = heigthBox;
                this.alignment = alignment;
        }
}
