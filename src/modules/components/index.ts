import { DEFAULT_COMPONENT_MODULE_METADATA } from "./contants/default";
import type { IComponentModule, IComponentModule_Data, IComponentModule_Metadata } from "./types";

export default class ComponentModule implements IComponentModule {
        #id: IComponentModule_Metadata["id"] = "";
        #object: IComponentModule_Metadata["object"] = DEFAULT_COMPONENT_MODULE_METADATA.object;
        #visibility: IComponentModule_Metadata["visibility"] = DEFAULT_COMPONENT_MODULE_METADATA.visibility;
        #position: IComponentModule_Metadata["position"] = DEFAULT_COMPONENT_MODULE_METADATA.position;
        #scale: IComponentModule_Metadata["scale"] = DEFAULT_COMPONENT_MODULE_METADATA.scale;
        #z_index: IComponentModule_Metadata["z_index"] = DEFAULT_COMPONENT_MODULE_METADATA.z_index;
        #properties: IComponentModule_Metadata["properties"] = DEFAULT_COMPONENT_MODULE_METADATA.properties;

        constructor() { this.#id = `${crypto.randomUUID()}_${crypto.randomUUID()}`; }

        getID(): string { return this.#id; }

        getName(): string { return this.#object; }
        setName(new_name: string): void {
                if (typeof new_name !== "string") throw new Error("Name must be a string");
                this.#object = new_name;
        }

        getVisibility(): boolean { return this.#visibility; }
        setVisibility(new_visibility: boolean): void {
                if (typeof new_visibility !== "boolean") throw new Error("Visibility must be a boolean");
                this.#visibility = new_visibility;
        }

        getAxisPosition(): [number, number] { return this.#position; }
        setAxisPosition(x: number, y: number): void {
                if (typeof x !== "number" || typeof y !== "number") throw new Error("Position must be two numbers");
                this.#position = [x, y];
        }

        getScale(): [number, number] { return this.#scale; }
        setScale(x: number, y: number): void {
                if (typeof x !== "number" || typeof y !== "number") throw new Error("Scale must be two numbers");
                this.#scale = [x, y];
        }

        getZIndex(): number { return this.#z_index; }
        setZIndex(new_z_index: number): void {
                if (typeof new_z_index !== "number") throw new Error("Z-Index must be a number");
                this.#z_index = new_z_index;
        }

        getMetadata(): IComponentModule_Metadata {
                return {
                        id: this.#id,
                        object: this.#object,
                        visibility: this.#visibility,
                        position: this.#position,
                        scale: this.#scale,
                        z_index: this.#z_index,
                        properties: this.#properties,
                }
        }

        getPropertie<T>(name: string): T | null {
                const propertie = this.#properties[name]

                if (!propertie) return null;
                return propertie as T;
        }
        setPropertie(name: string, value: IComponentModule_Data): void {
                if (typeof name !== "string") throw new Error("Propertie name must be a string");

                this.#properties[name] = value
        }

        draw(_data: IComponentModule_Metadata, _context: CanvasRenderingContext2D, _metadata: HTMLCanvasElement): void {
                throw new Error(`Method ${this.draw.name} in ${this.#object} not implemented.`);
        }
        exec(_data: IComponentModule_Metadata, _deltaTime: number): void {
                throw new Error(`Method ${this.exec.name} in ${this.#object} not implemented.`);
        }
}