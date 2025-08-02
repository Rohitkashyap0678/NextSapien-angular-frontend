import { Component } from '@angular/core';

@Component({
  selector: 'app-analytics',
  template: `
    <div class="analytics-container">
      <h1>Analytics</h1>
      <mat-card>
        <mat-card-content>
          <p>Analytics functionality will be implemented here.</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .analytics-container {
      padding: 20px;
    }
  `]
})
export class AnalyticsComponent { } 