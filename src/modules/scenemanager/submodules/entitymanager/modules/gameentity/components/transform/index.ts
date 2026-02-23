import type IComponentTransform from './type';

export default class ComponentTransform implements IComponentTransform {
        position: { x: number; y: number } = { x: 0, y: 0 };
        rotation: number = 0;
        scale: { x: number; y: number } = { x: 1, y: 1 };
}
