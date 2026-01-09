import { ZodSchema } from 'zod';

type RequestConfig = RequestInit & {
    params?: Record<string, string | number | boolean | undefined>;
};

export class ApiError extends Error {
    constructor(public status: number, public message: string, public data?: any) {
        super(message);
        this.name = 'ApiError';
    }
}

class ApiClient {
    private baseUrl: string;
    private defaultHeaders: HeadersInit;

    constructor(baseUrl: string = '', defaultHeaders: HeadersInit = {}) {
        // Remove trailing slash from baseUrl if present to ensure consistency
        this.baseUrl = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
        this.defaultHeaders = {
            'Content-Type': 'application/json',
            ...defaultHeaders,
        };
    }

    private async request<T>(endpoint: string, config: RequestConfig = {}, schema?: ZodSchema<T>): Promise<T> {
        const { params, headers, ...rest } = config;

        // Ensure endpoint starts with / if baseUrl is not empty, for concatenation
        const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
        const urlString = `${this.baseUrl}${cleanEndpoint}`;

        // Use window.location.origin for client-side absolute URLs if needed, or fallback
        const url = new URL(urlString, typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000');

        if (params) {
            Object.entries(params).forEach(([key, value]) => {
                if (value !== undefined) {
                    url.searchParams.append(key, String(value));
                }
            });
        }

        const mergedHeaders = {
            ...this.defaultHeaders,
            ...headers,
        };

        const response = await fetch(url.toString(), {
            headers: mergedHeaders,
            ...rest,
        });

        if (!response.ok) {
            let errorMessage = response.statusText;
            let errorData = null;
            try {
                errorData = await response.json();
                errorMessage = errorData.message || JSON.stringify(errorData) || errorMessage;
            } catch {
                try {
                    const text = await response.text();
                    if (text) errorMessage = text;
                } catch { /* ignore */ }
            }

            throw new ApiError(response.status, errorMessage, errorData);
        }

        // Handle 204 No Content
        if (response.status === 204) {
            return null as T;
        }

        let data: any;
        try {
            data = await response.json();
        } catch {
            // Return null if JSON parsing fails but status is OK
            return null as T;
        }

        // Validate with Zod schema if provided
        if (schema) {
            try {
                return schema.parse(data);
            } catch (error) {
                console.error('Zod Validation Error:', error);
                throw error; // Or rethrow a custom ValidationError
            }
        }

        return data as T;
    }

    get<T>(endpoint: string, config?: RequestConfig, schema?: ZodSchema<T>) {
        return this.request<T>(endpoint, { ...config, method: 'GET' }, schema);
    }

    post<T>(endpoint: string, body?: any, config?: RequestConfig, schema?: ZodSchema<T>) {
        return this.request<T>(endpoint, { ...config, method: 'POST', body: JSON.stringify(body) }, schema);
    }

    put<T>(endpoint: string, body?: any, config?: RequestConfig, schema?: ZodSchema<T>) {
        return this.request<T>(endpoint, { ...config, method: 'PUT', body: JSON.stringify(body) }, schema);
    }

    patch<T>(endpoint: string, body?: any, config?: RequestConfig, schema?: ZodSchema<T>) {
        return this.request<T>(endpoint, { ...config, method: 'PATCH', body: JSON.stringify(body) }, schema);
    }

    delete<T>(endpoint: string, config?: RequestConfig, schema?: ZodSchema<T>) {
        return this.request<T>(endpoint, { ...config, method: 'DELETE' }, schema);
    }
}

// Create a default instance
export const client = new ApiClient(process.env.NEXT_PUBLIC_API_URL || '/api');
