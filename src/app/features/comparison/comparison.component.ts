import { Component } from '@angular/core';

@Component({
  selector: 'app-comparison',
  template: `
    <div class="comparison-container">
      <h1>Profile Comparison</h1>
      <p>Compare user profiles using text similarity and face detection</p>
      
      <mat-card>
        <mat-card-content>
          <p>Comparison functionality will be implemented here.</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .comparison-container {
      padding: 20px;
    }
  `]
})
export class ComparisonComponent { } 