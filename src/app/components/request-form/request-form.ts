import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiRequest, Header, HttpMethod } from '../../interfaces/request';

@Component({
  selector: 'app-request-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="request-form">
      <div class="form-group">
        <label for="method">Método HTTP</label>
        <select id="method" [(ngModel)]="request.method" class="method-select">
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="PATCH">PATCH</option>
          <option value="DELETE">DELETE</option>
        </select>
        
        <label for="url">URL</label>
        <input 
          type="text" 
          id="url" 
          [(ngModel)]="request.url" 
          placeholder="https://api.ejemplo.com/data"
          class="url-input"
        >
        
        <button (click)="onExecute()" class="execute-btn">
            Ejecutar
        </button>
      </div>

      <!-- Headers -->
      <div class="headers-section">
        <h3>Headers</h3>
        <div *ngFor="let header of request.headers; let i = index" class="header-row">
          <input 
            type="text" 
            [(ngModel)]="header.key" 
            placeholder="Clave"
            class="header-input"
          >
          <input 
            type="text" 
            [(ngModel)]="header.value" 
            placeholder="Valor"
            class="header-input"
          >
          <button (click)="removeHeader(i)" class="remove-btn">✕</button>
        </div>
        <button (click)="addHeader()" class="add-btn">+ Agregar Header</button>
      </div>

      <!-- Body (solo para métodos que lo requieren) -->
      <div *ngIf="showBodySection" class="body-section">
        <h3>Body (JSON)</h3>
        <textarea 
          [(ngModel)]="request.body" 
          placeholder='{"clave": "valor"}'
          class="body-textarea"
          rows="8"
        ></textarea>
      </div>
    </div>
  `,
  styleUrls: ['./request-form.css']
})
export class RequestFormComponent {
  requestExecuted = output<ApiRequest>();

  request: ApiRequest = {
    url: '',
    method: 'GET',
    headers: [{ key: 'Content-Type', value: 'application/json' }],
    body: ''
  };

  get showBodySection(): boolean {
    return ['POST', 'PUT', 'PATCH'].includes(this.request.method);
  }

  addHeader(): void {
    this.request.headers.push({ key: '', value: '' });
  }

  removeHeader(index: number): void {
    this.request.headers.splice(index, 1);
  }

  onExecute(): void {
    this.requestExecuted.emit({ ...this.request });
  }
}