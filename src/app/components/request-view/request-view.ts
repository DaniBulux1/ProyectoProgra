import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiResponse } from '../../interfaces/request';

@Component({
  selector: 'app-response-view',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="response-view" *ngIf="response()">
      <div class="response-header">
        <div class="status-info">
          <span 
            class="status-badge" 
            [class]="getStatusClass(response()!.status)"
          >
            {{ response()!.status }} {{ response()!.statusText }}
          </span>
          <span class="time-info">
            ⏱ {{ response()!.responseTime }} ms
          </span>
        </div>
      </div>

      <div class="response-body">
        <h3>Respuesta:</h3>
        <pre class="json-view">{{ formatJson(response()!.body) }}</pre>
      </div>
    </div>

    <div *ngIf="!response()" class="empty-state">
      <p> Cuando ejecutamso el programa se verán las respuestas acá</p>
    </div>
  `,
  styleUrls: ['./request-view.css']
})
export class ResponseViewComponent {
  response = input<ApiResponse | null>();

  formatJson(obj: any): string {
    if (!obj) return 'No hay contenido';
    try {
      return JSON.stringify(obj, null, 2);
    } catch {
      return String(obj);
    }
  }

  getStatusClass(status: number): string {
    if (status >= 200 && status < 300) return 'status-success';
    if (status >= 300 && status < 400) return 'status-warning';
    if (status >= 400) return 'status-error';
    return 'status-info';
  }
}
