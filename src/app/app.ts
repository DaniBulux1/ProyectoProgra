import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RequestFormComponent } from './components/request-form/request-form';
import { ResponseViewComponent } from './components/request-view/request-view';
import { ApiService } from './services/api';
import { ApiRequest, ApiResponse } from './interfaces/request';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RequestFormComponent, ResponseViewComponent],
  template: `
    <div class="app-container">
      <header class="app-header">
        <h1> Proyecto Final: API Testing Tool </h1>
        <p>Proyecto Final de - Programación Web 2</p>
      </header>

      <main class="app-main">
        <app-request-form (requestExecuted)="onRequestExecuted($event)" />
        <app-response-view [response]="currentResponse" />
      </main>
    </div>
  `,
  styleUrls: ['./app.css']
})
export class App{
  currentResponse: ApiResponse | null = null;

  constructor(private apiService: ApiService) {}

  onRequestExecuted(request: ApiRequest): void {
    const startTime = performance.now();
    
    this.apiService.makeRequest(request).subscribe({
      next: (httpResponse) => {
        const responseTime = performance.now() - startTime;
        
        this.currentResponse = {
          status: httpResponse.status,
          statusText: httpResponse.statusText,
          headers: httpResponse.headers,
          body: httpResponse.body,
          responseTime: Math.round(responseTime)
        };
      },
      error: (error) => {
        const responseTime = performance.now() - startTime;
        
        this.currentResponse = {
          status: error.status || 0,
          statusText: error.statusText || 'Error',
          headers: error.headers || {},
          body: error.error || error.message,
          responseTime: Math.round(responseTime)
        };
      }
    });
  }
}
