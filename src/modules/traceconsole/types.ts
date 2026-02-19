export interface ITrace {
        date: string;
        type: 'log' | 'warn' | 'error';
        source: 'system' | 'user';
        message: string;
        caller: string;
}

export interface ITraceFiltered {
        message: string;
        caller: string;
        source?: ITrace['source'];
}

export type TCallback = (data: ITraceFiltered) => void;

export default interface ITraceConsole {
        // Privates
        readonly callbacks: TCallback[];
        // Properties
        readonly registry: ITrace[];
        // Private Methods
        CallAttachedEvents(data: ITraceFiltered): void;
        // Methods
        Log(data: ITraceFiltered): void;
        Log(data: Omit<ITraceFiltered, 'source'>): void;
        Warn(data: ITraceFiltered): void;
        Error(data: ITraceFiltered): void;
}
