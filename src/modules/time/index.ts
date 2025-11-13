import type { ITimeModule } from "./types";

export default class TimeModule implements ITimeModule {
        static instance: TimeModule;

        private delta_time: number = 0;

        private constructor() { return }

        static getInstance(): TimeModule {
                if (!TimeModule.instance) TimeModule.instance = new TimeModule();
                return TimeModule.instance
        }

        getDeltaTime(): number {
                return this.delta_time
        }

        setDeltaTime(new_time: number): void {
                this.delta_time = new_time;
        }
}