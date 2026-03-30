// api-config.ts
export enum ApiTarget {
    PRIMARY = 'PRIMARY',
    AUTH = 'AUTH',
    STORAGE = 'STORAGE'
}

export const API_MAP: Record<ApiTarget, string> = {
    [ApiTarget.PRIMARY]: 'https://api.main.com/v1',
    [ApiTarget.AUTH]: 'https://auth.service.io',
    [ApiTarget.STORAGE]: 'https://assets.cloud.com'
};