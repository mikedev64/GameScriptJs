import type { ITrace, ITraceFiltered, TCallback } from './types';
import type ITraceConsole from './types';

export default class TraceConsole implements ITraceConsole {
        static instance: TraceConsole;

        private system_date: Date = new Date();
        private callbacks: TCallback[] = [];

        registry: ITrace[] = [];

        private constructor() {}

        static getInstance(): TraceConsole {
                if (!TraceConsole.instance) TraceConsole.instance = new TraceConsole();
                return TraceConsole.instance;
        }

        attachEvent(callback: (data: ITraceFiltered) => void): void {
                this.callbacks.push(callback);
        }

        CallAttachedEvents(data: ITraceFiltered): void {
                this.callbacks.forEach(event => event(data));
        }

        Log({ message, caller, source = 'user' }: ITraceFiltered): void {
                const date_assigned = `${this.system_date.getDay()}-${this.system_date.getMonth()}-${this.system_date.getFullYear()} / ${this.system_date.getHours()}:${this.system_date.getMinutes()}:${this.system_date.getSeconds()}`;

                this.registry.push({
                        date: date_assigned,
                        caller,
                        message,
                        source,
                        type: 'log'
                });
        }

        Warn(data: ITraceFiltered): void {}

        Error(data: ITraceFiltered): void {}
}
