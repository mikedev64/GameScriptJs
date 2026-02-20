import type { IAudioGroupContructorOptions } from './modules/audiogroup/type';
import type IAudioGroup from './modules/audiogroup/type';

export default interface IAudioMixer {
        /**
         * El contexto de mezclador de audio, se encarga de gestionar los canales y la salida de audio
         */
        readonly context: AudioContext;
        /**
         * Los canales de audio, cada canal es un grupo de audio que puede contener otros grupos de audio, permitiendo una jerarquia de canales para gestionar el audio de manera mas eficiente
         */
        readonly channels: Map<string, IAudioGroup>;
        /**
         * Crea un nuevo canal de audio, el canal se conecta al contexto del mezclador de audio, permitiendo gestionar el volumen y la salida
         * @param audioGroupOptions Las opciones de configuracion del canal de audio, incluyendo el nombre del canal, las opciones de ganancia y el contexto al que se conectara el canal
         */
        createChannel(audioGroupOptions: IAudioGroupContructorOptions): void;
}
