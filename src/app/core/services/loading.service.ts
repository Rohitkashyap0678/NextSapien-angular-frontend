import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { NgxSpinnerService } from 'ngx-spinner';

export interface LoadingState {
  key: string;
  message?: string;
  isLoading: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private loadingSubject = new BehaviorSubject<LoadingState[]>([]);
  private loadingStates: Map<string, LoadingState> = new Map();

  public loading$ = this.loadingSubject.asObservable();

  constructor(private spinnerService: NgxSpinnerService) {}

  /**
   * Start loading with a specific key
   */
  startLoading(key: string, message?: string): void {
    const loadingState: LoadingState = {
      key,
      message: message || 'Loading...',
      isLoading: true
    };

    this.loadingStates.set(key, loadingState);
    this.updateLoadingSubject();
    
    // Show global spinner if this is the first loading state
    if (this.loadingStates.size === 1) {
      this.spinnerService.show();
    }
  }

  /**
   * Stop loading for a specific key
   */
  stopLoading(key: string): void {
    this.loadingStates.delete(key);
    this.updateLoadingSubject();
    
    // Hide global spinner if no more loading states
    if (this.loadingStates.size === 0) {
      this.spinnerService.hide();
    }
  }

  /**
   * Check if a specific key is loading
   */
  isLoading(key: string): boolean {
    return this.loadingStates.has(key);
  }

  /**
   * Check if any loading is active
   */
  isAnyLoading(): boolean {
    return this.loadingStates.size > 0;
  }

  /**
   * Get loading state for a specific key
   */
  getLoadingState(key: string): LoadingState | undefined {
    return this.loadingStates.get(key);
  }

  /**
   * Get all loading states
   */
  getAllLoadingStates(): LoadingState[] {
    return Array.from(this.loadingStates.values());
  }

  /**
   * Clear all loading states
   */
  clearAll(): void {
    this.loadingStates.clear();
    this.updateLoadingSubject();
    this.spinnerService.hide();
  }

  /**
   * Set loading with promise
   */
  withLoading<T>(key: string, promise: Promise<T>, message?: string): Promise<T> {
    this.startLoading(key, message);
    
    return promise
      .finally(() => {
        this.stopLoading(key);
      });
  }

  /**
   * Set loading with observable
   */
  withLoadingObservable<T>(key: string, observable: Observable<T>, message?: string): Observable<T> {
    this.startLoading(key, message);
    
    return new Observable(observer => {
      const subscription = observable.subscribe({
        next: value => observer.next(value),
        error: error => {
          this.stopLoading(key);
          observer.error(error);
        },
        complete: () => {
          this.stopLoading(key);
          observer.complete();
        }
      });

      return () => subscription.unsubscribe();
    });
  }

  private updateLoadingSubject(): void {
    this.loadingSubject.next(this.getAllLoadingStates());
  }
} 