import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-profile-card',
  template: `
    <mat-card class="profile-card">
      <mat-card-header>
        <div mat-card-avatar class="profile-avatar">
          <img [src]="profile.avatar" [alt]="profile.name" 
               (error)="onImageError($event)" />
        </div>
        <mat-card-title>{{ profile.name }}</mat-card-title>
        <mat-card-subtitle>{{ profile.email }}</mat-card-subtitle>
      </mat-card-header>
      
      <mat-card-content>
        <div class="profile-details">
          <div class="detail-item" *ngIf="profile.age">
            <span class="label">Age:</span>
            <span class="value">{{ profile.age }}</span>
          </div>
          <div class="detail-item" *ngIf="profile.location">
            <span class="label">Location:</span>
            <span class="value">{{ profile.location }}</span>
          </div>
          <div class="detail-item" *ngIf="profile.bio">
            <span class="label">Bio:</span>
            <span class="value">{{ profile.bio | truncate:100 }}</span>
          </div>
        </div>
      </mat-card-content>
      
      <mat-card-actions>
        <button mat-button color="primary" (click)="onView()">
          <mat-icon>visibility</mat-icon>
          View
        </button>
        <button mat-button color="accent" (click)="onCompare()">
          <mat-icon>compare_arrows</mat-icon>
          Compare
        </button>
      </mat-card-actions>
    </mat-card>
  `,
  styles: [`
    .profile-card {
      max-width: 350px;
      margin: 16px;
    }
    
    .profile-avatar img {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      object-fit: cover;
    }
    
    .profile-details {
      margin-top: 16px;
    }
    
    .detail-item {
      display: flex;
      margin-bottom: 8px;
    }
    
    .label {
      font-weight: 500;
      min-width: 80px;
      color: #666;
    }
    
    .value {
      flex: 1;
    }
  `]
})
export class ProfileCardComponent {
  @Input() profile: any = {
    name: '',
    email: '',
    avatar: '',
    age: null,
    location: '',
    bio: ''
  };
  
  onImageError(event: any) {
    event.target.src = 'assets/images/default-avatar.png';
  }
  
  onView() {
    // Override in parent component
  }
  
  onCompare() {
    // Override in parent component
  }
} 