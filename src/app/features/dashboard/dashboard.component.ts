import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="dashboard-container">
      <h1>Dashboard</h1>
      <p>Welcome to your dashboard!</p>
      
      <div class="dashboard-cards">
        <mat-card class="dashboard-card">
          <mat-card-header>
            <mat-card-title>Profile Comparisons</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <p>View and manage your profile comparisons</p>
          </mat-card-content>
          <mat-card-actions>
            <button mat-raised-button color="primary" routerLink="/comparison">
              <mat-icon>compare_arrows</mat-icon>
              Start Comparison
            </button>
          </mat-card-actions>
        </mat-card>
        
        <mat-card class="dashboard-card">
          <mat-card-header>
            <mat-card-title>Analytics</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <p>View comparison analytics and insights</p>
          </mat-card-content>
          <mat-card-actions>
            <button mat-raised-button color="accent" routerLink="/analytics">
              <mat-icon>analytics</mat-icon>
              View Analytics
            </button>
          </mat-card-actions>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 20px;
    }
    
    .dashboard-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }
    
    .dashboard-card {
      height: 200px;
    }
  `]
})
export class DashboardComponent { } 