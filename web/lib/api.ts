import { Entry, ContentType, Asset, AuthResponse } from '../types/cms';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

class ApiClient {
  private token: string | null = null;

  setToken(token: string) {
    this.token = token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: 'An error occurred',
      }));
      throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  // Auth
  async login(email: string, password: string): Promise<AuthResponse> {
    return this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(
    email: string,
    password: string,
    tenantId: string
  ): Promise<AuthResponse> {
    return this.request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, tenantId }),
    });
  }

  // Entries
  async getEntries(contentTypeKey?: string): Promise<Entry[]> {
    const params = contentTypeKey ? `?contentTypeKey=${contentTypeKey}` : '';
    return this.request<Entry[]>(`/entries${params}`);
  }

  async getEntry(id: string): Promise<Entry> {
    return this.request<Entry>(`/entries/${id}`);
  }

  async createEntry(
    contentTypeKey: string,
    data: Record<string, any>,
    published = false
  ): Promise<Entry> {
    return this.request<Entry>('/entries', {
      method: 'POST',
      body: JSON.stringify({ contentTypeKey, data, published }),
    });
  }

  async updateEntry(
    id: string,
    data: Record<string, any>,
    published?: boolean
  ): Promise<Entry> {
    return this.request<Entry>(`/entries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ data, published }),
    });
  }

  async deleteEntry(id: string): Promise<void> {
    return this.request(`/entries/${id}`, { method: 'DELETE' });
  }

  // Content Types
  async getContentTypes(): Promise<ContentType[]> {
    return this.request<ContentType[]>('/content-types');
  }

  async getContentType(id: string): Promise<ContentType> {
    return this.request<ContentType>(`/content-types/${id}`);
  }

  // Assets
  async getAssets(): Promise<Asset[]> {
    return this.request<Asset[]>('/assets');
  }

  async getAsset(id: string): Promise<Asset> {
    return this.request<Asset>(`/assets/${id}`);
  }

  async getUploadUrl(
    filename: string,
    mime: string
  ): Promise<{ url: string; key: string; fields: Record<string, string> }> {
    return this.request(
      `/assets/upload-url?filename=${encodeURIComponent(filename)}&mime=${encodeURIComponent(mime)}`,
      { method: 'POST' }
    );
  }

  async confirmUpload(
    filename: string,
    mime: string,
    size: number,
    url: string
  ): Promise<Asset> {
    return this.request<Asset>('/assets/confirm', {
      method: 'POST',
      body: JSON.stringify({ filename, mime, size, url }),
    });
  }
}

export const api = new ApiClient();
export default api;
