export default interface IComponentAudio {
        source: string;
        output: string;
        loop: boolean;
        volume: number;

        Play(): void;
        Pause(): void;
        Loop(): void;
        setVolume(volume: number): void;        
}