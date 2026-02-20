import TraceToNavigatorConsole from './components/callbacks/console';
import type { ITrace, ITraceFiltered, TCallback } from './types';
import type ITraceConsole from './types';

export default class TraceConsole implements ITraceConsole {
        static instance: TraceConsole;

        private system_date: Date = new Date();
        readonly callbacks: TCallback[] = [TraceToNavigatorConsole];

        readonly registry: ITrace[] = [];

        private constructor() { /* empty */ }

        static getInstance(): TraceConsole {
                if (!TraceConsole.instance) TraceConsole.instance = new TraceConsole();
                return TraceConsole.instance;
        }

        attachEvent(callback: (data: ITrace) => void): void {
                this.callbacks.push(callback);
        }

        CallAttachedEvents(data: ITrace): void {
                this.callbacks.forEach(event => event(data));
        }

        private getTime(): string {
                return `${this.system_date.getDay()}-${this.system_date.getMonth()}-${this.system_date.getFullYear()} / ${this.system_date.getHours()}:${this.system_date.getMinutes()}:${this.system_date.getSeconds()}`;
        }

        private createLogData({ message, caller, source }: Required<ITraceFiltered>): Omit<ITrace, 'type'> {
                return {
                        date: this.getTime(),
                        caller,
                        message,
                        source,
                };
        }

        Log({ message, caller, source = 'user' }: ITraceFiltered): void {
                const registryEntry = {
                        ...this.createLogData({ message, caller, source }),
                        type: 'log',
                } satisfies ITrace;

                this.registry.push(registryEntry);

                this.CallAttachedEvents(registryEntry);
        }

        Warn({ message, caller, source = 'user' }: ITraceFiltered): void {
                const registryEntry = {
                        ...this.createLogData({ message, caller, source }),
                        type: 'warn',
                } satisfies ITrace;

                this.registry.push(registryEntry);

                this.CallAttachedEvents(registryEntry);
        }

        Error({ message, caller, source = 'user' }: ITraceFiltered): void {
                const registryEntry = {
                        ...this.createLogData({ message, caller, source }),
                        type: 'error',
                } satisfies ITrace;

                this.registry.push(registryEntry);

                this.CallAttachedEvents(registryEntry);
        }
}
