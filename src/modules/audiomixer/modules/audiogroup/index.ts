import type { IAudioGroupContructorOptions } from './type';
import type IAudioGroup from './type';

export default class AudioGroup implements IAudioGroup {
        readonly context: GainNode;
        readonly name: string;
        readonly channels: Map<string, IAudioGroup>;

        private volume: number = 0.5;

        constructor({ name, context, channels, option }: IAudioGroupContructorOptions) {
                this.name = name;
                this.channels = channels;

                const audioContext = context instanceof AudioContext ? context : context.context;
                this.context = new GainNode(audioContext, option ?? {});
                this.context.gain.value = this.volume;

                this.connectToParent(context);
        }

        private connectToParent(parent: AudioContext | AudioNode): void {
                if (parent instanceof AudioContext) {
                        this.context.connect(parent.destination);
                } else {
                        this.context.connect(parent);
                }
        }

        setVolume(value: number): void {
                const { minValue, maxValue } = this.context.gain;

                if (value > maxValue || value < minValue)
                        return TraceConsole.Error({
                                message: `Illegal volumen value '${value}' - It must be between ${minValue} and ${maxValue}`,
                                caller: this.setVolume.name,
                                source: 'system',
                        });

                this.volume = value
                this.context.gain.value = value;
        }
        getVolume(): number {
                return this.context.gain.value;
        }

        mute(): void {
                this.context.gain.value = 0;
        }
        unmute(): void {
                this.context.gain.value = this.volume;
        }
}
