import { Component } from '@angular/core';

@Component({
  selector: 'app-error',
  template: `
    <div class="error-container">
      <mat-card class="error-card">
        <mat-card-content>
          <h1>404 - Page Not Found</h1>
          <p>The page you are looking for doesn't exist.</p>
          <button mat-raised-button color="primary" routerLink="/dashboard">
            Go to Dashboard
          </button>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .error-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
    }
    
    .error-card {
      text-align: center;
      max-width: 400px;
    }
  `]
})
export class ErrorComponent { } 