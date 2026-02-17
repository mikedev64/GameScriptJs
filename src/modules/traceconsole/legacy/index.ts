import type { ITraceConsoleModule, ITraceModule_PropertieMetadata, ITraceModule_PropertieMetadataContent, ITraceModule_Properties } from "./types";

export default class TraceConsoleModule implements ITraceConsoleModule {
        static instance: TraceConsoleModule;
        #history: ITraceModule_Properties["history"] = {};
        #date_system: Date = new Date();
        #eventCallbacks: ((data: ITraceModule_PropertieMetadataContent) => void)[] = [];

        private constructor() { return }

        static getInstance(): TraceConsoleModule {
                if (!TraceConsoleModule.instance) TraceConsoleModule.instance = new TraceConsoleModule();
                return TraceConsoleModule.instance;
        }

        viewHistory(): ITraceModule_Properties["history"] { return this.#history }

        clearHistory(): void { this.#history = {} }

        attachEvent(callback: (data: ITraceModule_PropertieMetadataContent) => void): void {
                this.#eventCallbacks.push(callback);
        }

        log(data: ITraceModule_PropertieMetadataContent): void {
                const date_assigned = `${this.#date_system.getDay()}-${this.#date_system.getMonth()}-${this.#date_system.getFullYear()}`;
                if (!this.#history[date_assigned] || !Array.isArray(this.#history[date_assigned])) this.#history[date_assigned] = [];

                const time: ITraceModule_PropertieMetadata["time"] = `${this.#date_system.getHours()}:${this.#date_system.getMinutes()}:${this.#date_system.getSeconds()}`;
                const type: ITraceModule_PropertieMetadata["type"] = "log";

                this.#history[date_assigned].push({ type, time, data });
                this.#eventCallbacks.forEach(callback => callback(data));
        }

        warn(data: ITraceModule_PropertieMetadataContent): void {
                const date_assigned = `${this.#date_system.getDay()}-${this.#date_system.getMonth()}-${this.#date_system.getFullYear()}`;
                if (!this.#history[date_assigned] || !Array.isArray(this.#history[date_assigned])) this.#history[date_assigned] = [];

                const time: ITraceModule_PropertieMetadata["time"] = `${this.#date_system.getHours()}:${this.#date_system.getMinutes()}:${this.#date_system.getSeconds()}`;
                const type: ITraceModule_PropertieMetadata["type"] = "warn";

                this.#history[date_assigned].push({ type, time, data });
                this.#eventCallbacks.forEach(callback => callback(data));
        }

        error(data: ITraceModule_PropertieMetadataContent): void {
                const date_assigned = `${this.#date_system.getDay()}-${this.#date_system.getMonth()}-${this.#date_system.getFullYear()}`;
                if (!this.#history[date_assigned] || !Array.isArray(this.#history[date_assigned])) this.#history[date_assigned] = [];

                const time: ITraceModule_PropertieMetadata["time"] = `${this.#date_system.getHours()}:${this.#date_system.getMinutes()}:${this.#date_system.getSeconds()}`;
                const type: ITraceModule_PropertieMetadata["type"] = "error";

                this.#history[date_assigned].push({ type, time, data });
                this.#eventCallbacks.forEach(callback => callback(data));
        }
}