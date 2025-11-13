import type { IRenderModule_Config, IRenderModule_Runtime } from "../types";

export const DEFAULT_RENDER_CONFIG: IRenderModule_Config = {
        tickrate: 60,
};

export const DEFAULT_RENDER_RUNTIME: IRenderModule_Runtime = {
        now: performance.now(),
        previous: performance.now(),
        delta: 0,
        tick_interval: 0,
};
