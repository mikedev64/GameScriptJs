import type ComponentModule from "../modules/components";
import type RegistryComponentModule from "../modules/components/registry";
import type NetworkModule from "../modules/network";
import type RenderModule from "../modules/render";
import type TimeModule from "../modules/time";
import type TraceConsoleModule from "../modules/trace";

declare global {
        /**
         * Se encarga de ejecutar el bucle de renderizado y actualizaciones de datos
         */
        var Render: RenderModule;
        /**
         * Maneja todo sobre el timepo, desde fechas hasta contadores
         */
        var Time: TimeModule;
        /**
         * Maneja el sistema de red que usara el motor par acomunicarse con APIs y WebSockets
         */
        var Network: NetworkModule;
        /**
         * Registro de todos los componentes de juego disponibles en el motor
         */
        var Registry: RegistryComponentModule;
        /**
         * Consola de trazas para debugueo y seguimiento de eventos
         */
        var TraceConsole: TraceConsoleModule;
        /**
         * Define un nuevo componente de juego que puede ser utilizado en el motor
         */
        var defineGameComponent: (name: string, component: typeof ComponentModule) => void;
}