export interface IRenderModule_Config {
        tickrate: number;
}

export interface IRenderModule_Runtime {
        now: number;
        previous: number;
        delta: number;
        tick_interval: number;
}

export interface IRenderModule {
        getRenderConfig(): IRenderModule_Config;
        setRenderConfig(config: Partial<IRenderModule_Config>): void;
        startRenderLoop(): void;
        stopRenderLoop(): void;
}
