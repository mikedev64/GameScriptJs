import type AudioMixer from '../../../../../../../audiomixer';
import type IComponentAudio from './type';

export default class ComponentAudio implements IComponentAudio {
        source: string;
        output: string;
        loop: boolean = false;
        volume: number = 1;

        private AudioInstance: AudioBufferSourceNode;
        private AudioMixerInstance: AudioMixer;

        constructor(source: string, output: string, loop: boolean, volume: number, AudioMixerInstance: AudioMixer) {
                this.source = source;
                this.output = output;
                this.loop = loop ?? false;
                this.volume = volume ?? 1;

                this.AudioMixerInstance = AudioMixerInstance;
        }
        
        Play(): void {
                throw new Error('Method not implemented.');
        }
        Pause(): void {
                throw new Error('Method not implemented.');
        }
        Loop(): void {
                throw new Error('Method not implemented.');
        }

        setVolume(volume: number): void {
                this.volume = volume;
        }
}
