import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiRequest, ApiResponse } from '../interfaces/request';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  makeRequest(request: ApiRequest): Observable<any> {
    const startTime = performance.now();
    
    // Convertir headers a formato HttpHeaders
    let headers = new HttpHeaders();
    request.headers.forEach(header => {
      if (header.key && header.value) {
        headers = headers.set(header.key, header.value);
      }
    });

    // Configurar opciones de la petición
    const options = {
      headers: headers,
      observe: 'response' as const
    };

    // Realizar la petición según el método
    let httpCall: Observable<any>;
    
    switch (request.method) {
      case 'GET':
        httpCall = this.http.get(request.url, options);
        break;
      case 'POST':
        httpCall = this.http.post(request.url, this.parseBody(request.body), options);
        break;
      case 'PUT':
        httpCall = this.http.put(request.url, this.parseBody(request.body), options);
        break;
      case 'PATCH':
        httpCall = this.http.patch(request.url, this.parseBody(request.body), options);
        break;
      case 'DELETE':
        httpCall = this.http.delete(request.url, options);
        break;
      default:
        throw new Error(`Método HTTP no soportado: ${request.method}`);
    }

    return httpCall;
  }

  private parseBody(body: string): any {
    if (!body) return null;
    try {
      return JSON.parse(body);
    } catch {
      return body;
    }
  }

  calculateResponseTime(startTime: number): number {
    return performance.now() - startTime;
  }
}
