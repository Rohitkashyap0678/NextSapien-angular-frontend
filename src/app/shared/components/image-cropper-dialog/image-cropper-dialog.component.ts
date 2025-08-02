import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

export interface ImageCropperDialogData {
  imageFile: File;
  aspectRatio?: number;
  quality?: number;
}

@Component({
  selector: 'app-image-cropper-dialog',
  template: `
    <div class="image-cropper-dialog">
      <h2 mat-dialog-title>
        <mat-icon>crop</mat-icon>
        Crop Image
      </h2>
      
      <mat-dialog-content>
        <div class="cropper-container">
          <!-- Image cropper will be implemented here -->
          <div class="placeholder-cropper">
            <mat-icon>image</mat-icon>
            <p>Image cropper will be implemented here</p>
            <p class="file-info">File: {{ data.imageFile.name }}</p>
          </div>
        </div>
      </mat-dialog-content>
      
      <mat-dialog-actions align="end">
        <button mat-button (click)="onCancel()">
          Cancel
        </button>
        <button mat-raised-button color="primary" (click)="onCrop()">
          <mat-icon>done</mat-icon>
          Crop & Save
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .image-cropper-dialog {
      min-width: 500px;
      max-width: 80vw;
    }
    
    h2[mat-dialog-title] {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .cropper-container {
      height: 400px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .placeholder-cropper {
      text-align: center;
      color: #666;
    }
    
    .placeholder-cropper mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      margin-bottom: 16px;
    }
    
    .file-info {
      font-size: 12px;
      color: #999;
      margin-top: 8px;
    }
    
    mat-dialog-actions {
      gap: 8px;
    }
  `]
})
export class ImageCropperDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ImageCropperDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ImageCropperDialogData
  ) {}
  
  onCancel(): void {
    this.dialogRef.close(null);
  }
  
  onCrop(): void {
    // TODO: Implement actual image cropping
    // For now, return the original file
    this.dialogRef.close(this.data.imageFile);
  }
} 