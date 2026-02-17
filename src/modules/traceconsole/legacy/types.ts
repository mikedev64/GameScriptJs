export interface ITraceModule_PropertieMetadataContent { message: string, trace?: string }

export interface ITraceModule_PropertieMetadata {
        time: string; // `{hour}:{minute}:{second}`
        type: "log" | "warn" | "error";
        data: ITraceModule_PropertieMetadataContent;
}

export interface ITraceModule_Properties {
        history: { [date: string]: ITraceModule_PropertieMetadata[] }; // date => `{hour}-{minute}`
}

export interface ITraceConsoleModule {
        log(data: ITraceModule_PropertieMetadataContent): void;
        warn(data: ITraceModule_PropertieMetadataContent): void;
        error(data: ITraceModule_PropertieMetadataContent): void;
        viewHistory(): ITraceModule_Properties["history"];
        clearHistory(): void;
        attachEvent(callback: (data: ITraceModule_PropertieMetadataContent) => void): void;
}