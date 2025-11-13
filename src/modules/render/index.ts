import type { IRenderModule, IRenderModule_Config, IRenderModule_Runtime } from './types';

// Constants
import { DEFAULT_RENDER_CONFIG, DEFAULT_RENDER_RUNTIME } from './constant/default';

export default class RenderModule implements IRenderModule {
        static instance: RenderModule;
        #render_loop_id: number = 0;
        #render_config: IRenderModule_Config = DEFAULT_RENDER_CONFIG;
        #runtime: IRenderModule_Runtime = DEFAULT_RENDER_RUNTIME;

        private constructor(config?: IRenderModule_Config) {
                if (config) this.#render_config = config;
                else this.#render_config = DEFAULT_RENDER_CONFIG;
        }

        static getInstance(config?: IRenderModule_Config): RenderModule {
                if (!RenderModule.instance) RenderModule.instance = new RenderModule(config);
                return RenderModule.instance;
        }

        private renderLoop(): void {
                this.#runtime.now = performance.now();
                this.#runtime.delta = this.#runtime.now - this.#runtime.previous;

                if (this.#runtime.delta >= this.#runtime.tick_interval) {
                        this.#runtime.previous = this.#runtime.now;
                        this.update(this.#runtime.tick_interval / 1000);
                }
        }

        private update(_dt: number): void {
                // Lógica pura
        }

        getRenderConfig(): IRenderModule_Config {
                return this.#render_config;
        }

        setRenderConfig(config: Partial<IRenderModule_Config>): void {
                this.#render_config = { ...this.#render_config, ...config };
        }

        startRenderLoop(): void {
                this.#runtime.tick_interval = 1000 / this.#render_config.tickrate;
                this.#render_loop_id = setInterval(this.renderLoop, this.#runtime.tick_interval);
        }

        stopRenderLoop(): void {
                clearInterval(this.#render_loop_id)
                this.#render_loop_id = 0;
        }
}