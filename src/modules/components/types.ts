export interface IComponentModule_Metadata {
        id: string;
        object: string;
        visibility: boolean;
        position: [number, number]; // [axisX, axisY]
        scale: [number, number]; // [width, height]
        z_index: number;
        properties: { [name: string]: IComponentModule_Data }
}

export interface IComponentModule_Data {
        type: "number" | "string" | "boolean" | "char";
        value: number | string | boolean
}

export interface IComponentModule {
        getID(): string;
        getName(): IComponentModule_Metadata["object"];
        setName(new_name: string): void;
        getVisibility(): IComponentModule_Metadata["visibility"];
        setVisibility(new_value: boolean): void;
        getAxisPosition(): IComponentModule_Metadata["position"];
        setAxisPosition(x: number, y: number): void;
        getScale(): IComponentModule_Metadata["scale"];
        setScale(width: number, height: number): void;
        getZIndex(): IComponentModule_Metadata["z_index"];
        setZIndex(new_z_index: number): void;
        getMetadata(): IComponentModule_Metadata;
        getPropertie<T>(name: string): T | null;
        setPropertie(name: string, value: IComponentModule_Data): void;

        draw(data: IComponentModule_Metadata, context: CanvasRenderingContext2D, metadata: HTMLCanvasElement): void
        exec(data: IComponentModule_Metadata, deltaTime: number): void
}

//////////////////////////////////////////////////////////////////
