export interface ApiRequest {
  url: string;
  method: HttpMethod;
  headers: Header[];
  body: string;
}

export interface ApiResponse {
  status: number;
  statusText: string;
  headers: any;
  body: any;
  responseTime: number;
}

export interface Header {
  key: string;
  value: string;
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';