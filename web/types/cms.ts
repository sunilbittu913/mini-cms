export interface Tenant {
  id: string;
  slug: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  role: 'ADMIN' | 'EDITOR' | 'VIEWER';
  tenantId: string;
}

export interface ContentType {
  id: string;
  apiKey: string;
  name: string;
  schema: Record<string, any>;
  tenantId: string;
  createdAt: string;
  updatedAt: string;
  _count?: {
    entries: number;
  };
}

export interface Entry {
  id: string;
  contentTypeId: string;
  rev: number;
  data: Record<string, any>;
  published: boolean;
  tenantId: string;
  createdAt: string;
  updatedAt: string;
  contentType?: {
    apiKey: string;
    name: string;
  };
}

export interface Asset {
  id: string;
  filename: string;
  mime: string;
  size: number;
  url: string;
  tenantId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface ApiError {
  statusCode: number;
  message: string;
  error?: string;
}
