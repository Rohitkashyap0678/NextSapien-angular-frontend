import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// Angular Material modules
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';

// Third party modules
import { NgxSpinnerModule } from 'ngx-spinner';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';

// Shared components
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';
import { ProfileCardComponent } from './components/profile-card/profile-card.component';
import { ComparisonResultComponent } from './components/comparison-result/comparison-result.component';
import { EmptyStateComponent } from './components/empty-state/empty-state.component';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';

// Shared pipes
import { SafeHtmlPipe } from './pipes/safe-html.pipe';
import { TruncatePipe } from './pipes/truncate.pipe';
import { TimeSincePipe } from './pipes/time-since.pipe';
import { CapitalizePipe } from './pipes/capitalize.pipe';
import { FileSizePipe } from './pipes/file-size.pipe';

// Shared directives
import { ClickOutsideDirective } from './directives/click-outside.directive';
import { LazyLoadDirective } from './directives/lazy-load.directive';
import { ScrollToTopDirective } from './directives/scroll-to-top.directive';

const ANGULAR_MATERIAL_MODULES = [
  MatButtonModule,
  MatIconModule,
  MatCardModule,
  MatInputModule,
  MatFormFieldModule,
  MatProgressSpinnerModule,
  MatProgressBarModule,
  MatChipsModule,
  MatBadgeModule,
  MatTooltipModule,
  MatMenuModule,
  MatDividerModule,
  MatListModule,
  MatDialogModule,
  MatSnackBarModule
];

const THIRD_PARTY_MODULES = [
  NgxSpinnerModule,
  NgxSkeletonLoaderModule,
  InfiniteScrollModule
];

const SHARED_COMPONENTS = [
  LoadingSpinnerComponent,
  ProfileCardComponent,
  ComparisonResultComponent,
  EmptyStateComponent,
  ConfirmDialogComponent
];

const SHARED_PIPES = [
  SafeHtmlPipe,
  TruncatePipe,
  TimeSincePipe,
  CapitalizePipe,
  FileSizePipe
];

const SHARED_DIRECTIVES = [
  ClickOutsideDirective,
  LazyLoadDirective,
  ScrollToTopDirective
];

@NgModule({
  declarations: [
    ...SHARED_COMPONENTS,
    ...SHARED_PIPES,
    ...SHARED_DIRECTIVES
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    ...ANGULAR_MATERIAL_MODULES,
    ...THIRD_PARTY_MODULES
  ],
  exports: [
    // Angular modules
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    
    // Angular Material modules
    ...ANGULAR_MATERIAL_MODULES,
    
    // Third party modules
    ...THIRD_PARTY_MODULES,
    
    // Shared components
    ...SHARED_COMPONENTS,
    
    // Shared pipes
    ...SHARED_PIPES,
    
    // Shared directives
    ...SHARED_DIRECTIVES
  ]
})
export class SharedModule { } 