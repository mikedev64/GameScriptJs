export interface INetworkModule {
        httpRequest<T>(url: string, option?: RequestInit): Promise<T | null>
}