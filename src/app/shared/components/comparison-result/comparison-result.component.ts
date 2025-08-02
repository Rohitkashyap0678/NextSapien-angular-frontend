import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-comparison-result',
  template: `
    <mat-card class="comparison-result">
      <mat-card-header>
        <mat-card-title>Comparison Result</mat-card-title>
        <mat-card-subtitle>Similarity Score: {{ result.score }}%</mat-card-subtitle>
      </mat-card-header>
      
      <mat-card-content>
        <div class="score-display">
          <div class="score-circle" [class.high]="result.score >= 80" 
               [class.medium]="result.score >= 50 && result.score < 80"
               [class.low]="result.score < 50">
            <span class="score-text">{{ result.score }}%</span>
          </div>
        </div>
        
        <div class="metrics" *ngIf="result.metrics">
          <div class="metric-item">
            <span class="metric-label">Text Similarity:</span>
            <span class="metric-value">{{ result.metrics.textSimilarity }}%</span>
          </div>
          <div class="metric-item">
            <span class="metric-label">Face Similarity:</span>
            <span class="metric-value">{{ result.metrics.faceSimilarity }}%</span>
          </div>
        </div>
        
        <div class="description" *ngIf="result.description">
          <p>{{ result.description }}</p>
        </div>
      </mat-card-content>
      
      <mat-card-actions>
        <button mat-button color="primary" (click)="onViewDetails()">
          <mat-icon>info</mat-icon>
          View Details
        </button>
        <button mat-button color="accent" (click)="onSave()">
          <mat-icon>save</mat-icon>
          Save Result
        </button>
      </mat-card-actions>
    </mat-card>
  `,
  styles: [`
    .comparison-result {
      max-width: 400px;
    }
    
    .score-display {
      display: flex;
      justify-content: center;
      margin: 20px 0;
    }
    
    .score-circle {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      font-weight: bold;
      color: white;
    }
    
    .score-circle.high {
      background: linear-gradient(45deg, #4caf50, #8bc34a);
    }
    
    .score-circle.medium {
      background: linear-gradient(45deg, #ff9800, #ffc107);
    }
    
    .score-circle.low {
      background: linear-gradient(45deg, #f44336, #e91e63);
    }
    
    .metrics {
      margin: 16px 0;
    }
    
    .metric-item {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
      padding: 8px;
      background: #f5f5f5;
      border-radius: 4px;
    }
    
    .metric-label {
      font-weight: 500;
    }
    
    .description {
      margin-top: 16px;
      padding: 12px;
      background: #f9f9f9;
      border-radius: 4px;
    }
    
    .description p {
      margin: 0;
      color: #666;
    }
  `]
})
export class ComparisonResultComponent {
  @Input() result: any = {
    score: 0,
    metrics: null,
    description: ''
  };
  
  onViewDetails() {
    // Override in parent component
  }
  
  onSave() {
    // Override in parent component
  }
} 