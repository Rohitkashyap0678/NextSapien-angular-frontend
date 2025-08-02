import { Component } from '@angular/core';

@Component({
  selector: 'app-help',
  template: `
    <div class="help-container">
      <h1>Help</h1>
      <mat-card>
        <mat-card-content>
          <p>Help and documentation will be available here.</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .help-container {
      padding: 20px;
    }
  `]
})
export class HelpComponent { } 