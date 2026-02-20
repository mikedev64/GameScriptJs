export interface IAudioGroupContructorOptions {
        name: string;
        channels: Map<string, IAudioGroup>;
        context: AudioContext | AudioNode;
        option?: GainOptions;
}

export default interface IAudioGroup {
        readonly context: GainNode;
        readonly name: string;
        readonly channels: Map<string, IAudioGroup>;
        setVolume(value: number): void;
        getVolume(): number;
        mute(): void;
        unmute(): void;
}
