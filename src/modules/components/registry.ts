import ComponentModule from ".";

export default class RegistryComponentModule {
        static instance: RegistryComponentModule;
        #components: Map<string, typeof ComponentModule> = new Map();

        private constructor() { return }

        static getInstance(): RegistryComponentModule {
                if (!RegistryComponentModule.instance) RegistryComponentModule.instance = new RegistryComponentModule();
                return RegistryComponentModule.instance;
        }

        getComponents(): Map<string, typeof ComponentModule> { return this.#components }

        setComponent(name: string, component: typeof ComponentModule): void {
                if (component === undefined || component === null) return console.error(`Cannot set component "${name}": component is ${component}`);
                if (!(component.prototype instanceof ComponentModule)) return console.error(`Cannot set component "${name}": component is not an instance of ComponentModule`);
                if (this.#components.has(name)) console.warn(`Component with name "${name}" is already defined. It will be overwritten.`);
                
                this.#components.set(name, component);
        }

        deleteComponent(name: string): void {
                this.#components.delete(name);
        }
}