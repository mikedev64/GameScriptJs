import TraceConsole from "../modules/traceconsole";

declare global {
        var TraceConsole: TraceConsole
}

globalThis.TraceConsole = TraceConsole.getInstance();