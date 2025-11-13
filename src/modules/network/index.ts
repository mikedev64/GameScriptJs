import type { INetworkModule } from "./types";

export default class NetworkModule implements INetworkModule {
        static instace: NetworkModule;

        private constructor() { return }

        static getInstance(): NetworkModule {
                if (!NetworkModule.instace) NetworkModule.instace = new NetworkModule();
                return NetworkModule.instace
        }

        async httpRequest<T>(url: string, option: RequestInit = {}): Promise<T | null> {
                const petition = await fetch(url, option)

                if (petition.ok) return null;

                return petition.json() as T
        }
}