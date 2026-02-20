import AudioGroup from './modules/audiogroup';
import type { IAudioGroupContructorOptions } from './modules/audiogroup/type';
import type IAudioGroup from './modules/audiogroup/type';
import type IAudioMixer from './type';

export default class AudioMixer implements IAudioMixer {
        static instance: AudioMixer;
        readonly context: AudioContext;

        readonly channels: Map<string, IAudioGroup>;

        private constructor(defaultOptions: Omit<IAudioGroupContructorOptions, 'context'>, contextOptions: AudioContextOptions) {
                this.context = new AudioContext(contextOptions ?? {});
                
                this.channels = new Map()
                this.startChannels(defaultOptions);
        }

        /**
         * Inicia la configuracion por defecto de los canales
         * @param defaultOptions 
         */
        private startChannels(defaultOptions: Omit<IAudioGroupContructorOptions, 'context'>): void {
                this.createChannel({
                        ...defaultOptions,
                        context: this.context
                })
        }
        
        static getInstance(defaultOptions: Omit<IAudioGroupContructorOptions, 'context'>, contextOptions: AudioContextOptions): AudioMixer {
                if (AudioMixer.instance) AudioMixer.instance = new AudioMixer(defaultOptions, contextOptions);
                return AudioMixer.instance;
        }
        
        createChannel(audioGroupOptions: IAudioGroupContructorOptions): void {
                this.channels.set(audioGroupOptions.name, new AudioGroup(audioGroupOptions))
        }
}
