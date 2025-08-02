import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  template: `
    <div class="settings-container">
      <h1>Settings</h1>
      <mat-card>
        <mat-card-content>
          <p>Settings functionality will be implemented here.</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .settings-container {
      padding: 20px;
    }
  `]
})
export class SettingsComponent { } 